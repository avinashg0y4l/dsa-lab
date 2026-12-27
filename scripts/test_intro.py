"""Compile every classroom example and check its answer key."""
import json
import os
import subprocess
import tempfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = (root / "foundations.js").read_text() + "\n" + (root / "complexity.js").read_text() + "\nconsole.log(JSON.stringify(courses.flatMap(c=>c.units)))"
lessons = json.loads(subprocess.check_output(["node", "-e", source]))
with tempfile.TemporaryDirectory() as folder:
    program = Path(folder) / "demo"
    for lesson in lessons:
        subprocess.run([os.getenv("CXX", "c++"), "-std=c++17", "-x", "c++", "-", "-o", program],
                       input=lesson["code"], text=True, check=True)
        result = subprocess.check_output([program], input=lesson.get("input", ""), text=True, timeout=5)
        if result.strip() != lesson["options"][lesson["correct"]]:
            raise ValueError(lesson["title"])
        print("Passed", lesson["title"])
