# DSA Lab

[Start the 30-chapter Hinglish course](https://avinashg0y4l.github.io/dsa-lab/) · [Practice exercises](https://avinashg0y4l.github.io/dsa-lab/practice.html)

Study one chapter at a time. Search for a technique, step through the example, then answer the self-check before revealing the explanation. Saved chapters and completion marks stay in this browser.

The course text lives in lessons.js in chapter order. The tested examples below are linked from each lesson.

Serve this directory over HTTP with Python 3 using `python -m http.server 8000` and visit http://localhost:8000. Opening index.html directly cannot load the worker.

For GitHub Pages, push the contents to main and choose Settings → Pages → Deploy from a branch → main → / (root). No backend or external CDN is needed.

The first run loads about 58 MiB. Code, custom input and progress stay in this browser's local storage. Practice includes 10 exercises with three public output checks each, plus a six-phase roadmap. Checks compare text after trimming outer whitespace. They cannot verify algorithm choice. Download important work before clearing site data.

The compiler targets WebAssembly, with a limited C++17 library and ASCII-oriented I/O. Use standard headers. The bits/stdc++.h shortcut covers only common headers. Use trusted source files only. Stop terminates the worker. Runs have a 120-second cutoff including downloads.

## Dependencies
- vendor/shared.js, clang, lld, sysroot.tar and memfs from https://github.com/binji/wasm-clang at 648c4a89997a351eef75cdaec3ef5b89d4937dec. See vendor/LICENSE and vendor/LICENSE.llvm.
- CodeMirror 5, C-like mode and Material Darker theme from https://codemirror.net/5/ under vendor/LICENSE.codemirror.

## [C++ handbook](https://avinashg0y4l.github.io/dsa-lab/manual.html)

Search 30 introductory chapters across six phases. Each includes a trace, complexity, an exercise and a runnable C++17 example. Use Edit & run to work on a separate saved copy. Reset restores the original example.

## Build locally

Install Git, a C++17 compiler, CMake 3.20 or newer, Make or Ninja, and Python 3.8 or newer. No recursive clone is required.

```sh
git clone https://github.com/avinashg0y4l/dsa-lab.git
cd dsa-lab
cmake -S . -B build
cmake --build build --parallel 2
ctest --test-dir build --output-on-failure
cmake --build build --target site
python3 -m http.server 8000 --directory build/site
```

Open http://localhost:8000/manual.html. The staged site can be served locally without an internet connection. The [compiler guide](compiler/README.md) explains the optional native LLVM source build and browser toolchain limitations.

## Editing a chapter

Use the same numbered file stem in docs/*.md, examples/*.cpp and tests/*.txt. Keep the Markdown sections in their existing order. Run `cmake --build build --target docs` or `python3 scripts/docs.py` and commit docs/book.js with the changes. GitHub Pages publishes from the main branch root. The checks workflow runs separately from publishing.

## Chapters

1. [C++ basics — Pass by reference](docs/01-pass-by-reference.md)
2. [Time and space complexity — Count repeated halvings](docs/02-count-repeated-halvings.md)
3. [Mathematics for DSA — Greatest common divisor](docs/03-greatest-common-divisor.md)
4. [C++ STL — Keep unique values](docs/04-keep-unique-values.md)
5. [Arrays — Prefix sums](docs/05-prefix-sums.md)
6. [Strings — Reverse a word](docs/06-reverse-a-word.md)
7. [Searching — First matching position](docs/07-first-matching-position.md)
8. [Sorting — Insertion sort](docs/08-insertion-sort.md)
9. [Hashing — Frequency table](docs/09-frequency-table.md)
10. [Two pointers — Pair sum](docs/10-pair-sum.md)
11. [Sliding window — Largest adjacent sum](docs/11-largest-adjacent-sum.md)
12. [Recursion — Factorial](docs/12-factorial.md)
13. [Backtracking — Generate binary strings](docs/13-generate-binary-strings.md)
14. [Linked lists — Reverse links](docs/14-reverse-links.md)
15. [Stacks — Last in, first out](docs/15-last-in-first-out.md)
16. [Queues — First in, first out](docs/16-first-in-first-out.md)
17. [Bit manipulation — Count set bits](docs/17-count-set-bits.md)
18. [Binary trees — Inorder traversal](docs/18-inorder-traversal.md)
19. [Binary search trees — Search by key](docs/19-search-by-key.md)
20. [Heaps and priority queues — Extract the maximum](docs/20-extract-the-maximum.md)
21. [Tries — Follow a prefix](docs/21-follow-a-prefix.md)
22. [Greedy algorithms — Choose compatible meetings](docs/22-choose-compatible-meetings.md)
23. [Graphs — Breadth-first search](docs/23-breadth-first-search.md)
24. [Dynamic programming — Count stair climbs](docs/24-count-stair-climbs.md)
25. [Advanced string algorithms — KMP prefix table](docs/25-kmp-prefix-table.md)
26. [Advanced data structures — Fenwick prefix query](docs/26-fenwick-prefix-query.md)
27. [Advanced graph algorithms — Zero-one BFS](docs/27-zero-one-bfs.md)
28. [Computational geometry — Orientation of points](docs/28-orientation-of-points.md)
29. [Advanced algorithmic techniques — Coordinate compression](docs/29-coordinate-compression.md)
30. [Data structure design — Minimum stack](docs/30-minimum-stack.md)
