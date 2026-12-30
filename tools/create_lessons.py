"""Generate original, silent French demonstration lessons from lessons.json."""
import json
import pathlib
import subprocess
import tempfile

from PIL import Image, ImageDraw, ImageFont
import imageio_ffmpeg

ROOT = pathlib.Path(__file__).resolve().parents[1]
LESSONS = json.loads((ROOT / "frontend/src/data/lessons.json").read_text(encoding="utf-8"))
OUTPUT = ROOT / "frontend/public/lessons"
FONT_DIR = pathlib.Path("C:/Windows/Fonts")


def font(size, bold=False):
    return ImageFont.truetype(str(FONT_DIR / ("segoeuib.ttf" if bold else "segoeui.ttf")), size)


def wrap(draw, text, face, width):
    lines = []
    line = ""
    for word in text.split():
        candidate = (line + " " + word).strip()
        if line and draw.textlength(candidate, font=face) > width:
            lines.append(line)
            line = word
        else:
            line = candidate
    return lines + [line]


def make_slide(skill, step, title, body, destination):
    image = Image.new("RGB", (960, 540), "#101312")
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, 12, 540), fill="#35d49a")
    draw.rounded_rectangle((42, 34, 918, 504), radius=12, fill="#181e1b", outline="#303b34", width=2)
    draw.text((76, 60), "SKILLORA  /  MICRO-LEÇON", font=font(17, True), fill="#35d49a")
    draw.text((76, 105), skill, font=font(30, True), fill="#a5aea8")
    draw.line((76, 159, 884, 159), fill="#303b34", width=2)
    draw.text((76, 189), f"0{step + 1}  /  03", font=font(18, True), fill="#35d49a")
    draw.text((76, 222), title, font=font(42, True), fill="#f4f5f2")
    face = font(28)
    for index, line in enumerate(wrap(draw, body, face, 790)):
        draw.text((76, 295 + index * 39), line, font=face, fill="#e0e7e1")
    for index in range(3):
        x = 76 + index * 272
        draw.rounded_rectangle((x, 458, x + 248, 464), radius=3,
                               fill="#35d49a" if index <= step else "#303b34")
    draw.text((76, 475), "Démonstration pédagogique", font=font(15), fill="#a5aea8")
    image.save(destination)


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    encoder = imageio_ffmpeg.get_ffmpeg_exe()
    with tempfile.TemporaryDirectory(dir=ROOT / "tools") as temp:
        folder = pathlib.Path(temp)
        for index, (skill, steps) in enumerate(LESSONS.items()):
            for step, (title, body) in enumerate(steps):
                make_slide(skill, step, title, body, folder / f"{step}.png")
            manifest = folder / "slides.txt"
            manifest.write_text("".join(f"file '{i}.png'\nduration 4\n" for i in range(3)) +
                                "file '2.png'\n", encoding="utf-8")
            subprocess.run([encoder, "-hide_banner", "-loglevel", "error", "-y",
                            "-f", "concat", "-safe", "0", "-i", str(manifest),
                            "-t", "12", "-r", "5", "-c:v", "libx264", "-preset",
                            "ultrafast", "-crf", "25", "-pix_fmt", "yuv420p",
                            "-movflags", "+faststart", str(OUTPUT / f"{index + 1:02}.mp4")],
                           check=True)
            print(f"{index + 1:02} — {skill}", flush=True)


if __name__ == "__main__":
    main()
