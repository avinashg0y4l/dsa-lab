# Toolchain guide

## Browser

The worker loads clang and lld as WebAssembly modules. The in-memory filesystem exposes headers and libraries from sysroot.tar. Each run compiles main.cpp to a WebAssembly object, links it and calls the resulting program with the supplied input. The browser terminates the worker after the run.

The compiler target verifies the checked-in wasm-clang distribution against manifest.sha256 and stages it under build/site. Its provenance and licenses are in the root README. No compiler download is needed after cloning. Serve the site through HTTP even when offline.

## Optional native source build

The optional CMake target clones and pins the upstream author's LLVM fork at 5dc09c94393510bc8d042a9f07382b53e845c0f2, including Clang, LLD and the binji runtime work. This is a historical research toolchain. Use an isolated development machine with substantial disk space and memory. From the repository root on x86-64 Linux with Git, CMake 3.18–3.31, Make, Python 3 and a host C++ compiler, run

```sh
cmake -S . -B build-native -DBUILD_LLVM=ON
cmake --build build-native --target native-llvm --parallel 2
```

The first build downloads the Git history of the fork. Look under build-native/native-llvm-prefix/src/native-llvm-build/bin for clang and lld. This optional build has not been verified on current host toolchains. It produces host executables. Keep these separate from vendor/.

## WebAssembly source port

See the [original cross-compilation notes](https://gist.github.com/binji/b7541f9740c21d7c6dac95cbc9ea6fca). That build used a modified WASI SDK 5 toolchain, native table generators and changes for missing threading and filesystem functions. The notes do not pin every dependency or provide a complete reproducible build. The bundled binaries come from wasm-clang. Their exact LLVM source revision is unconfirmed.
