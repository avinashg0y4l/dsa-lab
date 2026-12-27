import hashlib
from pathlib import Path
import shutil
import sys

site = Path(sys.argv[1])
(site / 'vendor').mkdir(parents=True, exist_ok=True)
for line in Path('compiler/manifest.sha256').read_text().splitlines():
    digest, name = line.split()
    if hashlib.sha256(Path(name).read_bytes()).hexdigest() != digest:
        sys.exit(f'Unexpected vendor content in {name}')
    shutil.copyfile(name, site / name)
shutil.copyfile('worker.js', site / 'worker.js')
