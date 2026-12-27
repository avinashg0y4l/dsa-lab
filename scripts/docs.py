import json
from pathlib import Path

chapters = []
for path in sorted(Path('docs').glob('[0-9]*.md')):
    slug = path.stem
    if int(slug[:2]) != len(chapters)+1:
        raise ValueError(slug)
    title, topic, body, _, trace, _, cost, _, exercise, links = path.read_text().strip().split('\n\n')
    code = Path('examples', slug+'.cpp').read_text()
    output = Path('tests', slug+'.txt').read_text().strip()
    chapters.append(dict(slug=slug, title=title[2:], topic=topic[3:], body=body,
                         trace=trace, cost=cost, exercise=exercise, code=code, output=output))
if len(chapters) != 30:
    raise ValueError('Expected 30 chapters')
Path('docs/book.js').write_text('const book = '+json.dumps(chapters, indent=2)+';\n')
