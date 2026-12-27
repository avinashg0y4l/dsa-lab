from pathlib import Path
import subprocess
import sys

actual = subprocess.check_output([sys.argv[1]], timeout=5, text=True).strip()
expected = Path(sys.argv[2]).read_text().strip()
if actual != expected:
    sys.exit(f'Expected {expected!r}, received {actual!r}')
