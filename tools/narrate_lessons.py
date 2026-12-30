"""Create French narration and assemble it with the original lesson slides."""
import asyncio
import pathlib
import subprocess
import tempfile
import wave

import edge_tts
import imageio_ffmpeg

from create_lessons import ROOT, LESSONS, OUTPUT, make_slide

VOICE = "fr-FR-DeniseNeural"


async def synthesize(text, path, semaphore):
    async with semaphore:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(text, VOICE, rate="-5%").save(str(path))
                return
            except Exception:
                if attempt == 3:
                    raise
                await asyncio.sleep(2 ** attempt)


def run_encoder(encoder, arguments):
    subprocess.run([encoder, "-hide_banner", "-loglevel", "error", "-y", *arguments], check=True)


async def main():
    encoder = imageio_ffmpeg.get_ffmpeg_exe()
    OUTPUT.mkdir(parents=True, exist_ok=True)
    semaphore = asyncio.Semaphore(4)
    with tempfile.TemporaryDirectory(dir=ROOT / "tools") as temp:
        base = pathlib.Path(temp)
        tasks = []
        for index, (skill, steps) in enumerate(LESSONS.items()):
            folder = base / str(index)
            folder.mkdir()
            for step, (title, body) in enumerate(steps):
                make_slide(skill, step, title, body, folder / f"{step}.png")
                tasks.append(synthesize(f"{title}. {body}", folder / f"{step}.mp3", semaphore))
        await asyncio.gather(*tasks)
        for index, (skill, steps) in enumerate(LESSONS.items()):
            folder = base / str(index)
            frames = bytearray()
            durations = []
            for step in range(len(steps)):
                wav_path = folder / f"{step}.wav"
                run_encoder(encoder, ["-i", str(folder / f"{step}.mp3"), "-ar", "24000", "-ac", "1", str(wav_path)])
                with wave.open(str(wav_path), "rb") as wav:
                    rate = wav.getframerate()
                    audio = wav.readframes(wav.getnframes())
                segment = bytes(int(rate * .35) * 2) + audio + bytes(int(rate * .8) * 2)
                frames.extend(segment)
                durations.append(len(segment) / (rate * 2))
            with wave.open(str(folder / "narration.wav"), "wb") as wav:
                wav.setparams((1, 2, 24000, 0, "NONE", "not compressed"))
                wav.writeframes(frames)
            manifest = folder / "slides.txt"
            manifest.write_text("".join(f"file '{i}.png'\nduration {duration:.6f}\n"
                                        for i, duration in enumerate(durations)) +
                                "file '2.png'\n", encoding="utf-8")
            result = folder / "lesson.mp4"
            run_encoder(encoder, ["-f", "concat", "-safe", "0", "-i", str(manifest),
                                  "-i", str(folder / "narration.wav"), "-t", f"{sum(durations):.6f}",
                                  "-r", "10", "-c:v", "libx264", "-preset", "ultrafast",
                                  "-crf", "25", "-pix_fmt", "yuv420p", "-c:a", "aac",
                                  "-b:a", "96k", "-movflags", "+faststart", str(result)])
            result.replace(OUTPUT / f"{index + 1:02}.mp4")
            print(f"{index + 1:02} — {skill}", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
