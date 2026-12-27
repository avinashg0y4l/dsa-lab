# DSA Lab

[Open DSA Lab](https://avinashg0y4l.github.io/dsa-lab/)

Serve this directory over HTTP with Python 3 using `python -m http.server 8000` and visit http://localhost:8000. Opening index.html directly cannot load the worker.

For GitHub Pages, push the contents to main and choose Settings → Pages → Deploy from a branch → main → / (root). No backend or external CDN is needed.

The first run loads about 58 MiB. Code, custom input and progress stay in this browser's local storage. Practice includes 10 exercises with three public output checks each, plus a six-phase roadmap. Checks compare text after trimming outer whitespace. They cannot verify algorithm choice. Download important work before clearing site data.

The compiler targets WebAssembly, with a limited C++17 library and ASCII-oriented I/O. Use standard headers. The bits/stdc++.h shortcut covers only common headers. Use trusted source files only. Stop terminates the worker. Runs have a 120-second cutoff including downloads.

## Dependencies
- vendor/shared.js, clang, lld, sysroot.tar and memfs from https://github.com/binji/wasm-clang at 648c4a89997a351eef75cdaec3ef5b89d4937dec. See vendor/LICENSE and vendor/LICENSE.llvm.
- CodeMirror 5, C-like mode and Material Darker theme from https://codemirror.net/5/ under vendor/LICENSE.codemirror.
