cmake_minimum_required(VERSION 3.18)
project(DSALab LANGUAGES CXX)
find_package(Python3 3.8 REQUIRED COMPONENTS Interpreter)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
enable_testing()
file(GLOB examples CONFIGURE_DEPENDS examples/*.cpp)
foreach(src IN LISTS examples)
  get_filename_component(name "${src}" NAME_WE)
  add_executable(${name} "${src}")
  add_test(NAME ${name} COMMAND "${Python3_EXECUTABLE}" "${PROJECT_SOURCE_DIR}/tests/check.py"
    "$<TARGET_FILE:${name}>" "${PROJECT_SOURCE_DIR}/tests/${name}.txt")
endforeach()
add_custom_target(docs COMMAND "${Python3_EXECUTABLE}" scripts/docs.py WORKING_DIRECTORY "${PROJECT_SOURCE_DIR}")
add_custom_target(compiler COMMAND "${Python3_EXECUTABLE}" compiler/package.py "${PROJECT_BINARY_DIR}/site" WORKING_DIRECTORY "${PROJECT_SOURCE_DIR}")
add_custom_target(site COMMAND "${CMAKE_COMMAND}" -E copy_directory docs "${PROJECT_BINARY_DIR}/site/docs"
  COMMAND "${CMAKE_COMMAND}" -E copy_directory examples "${PROJECT_BINARY_DIR}/site/examples"
  COMMAND "${CMAKE_COMMAND}" -E copy_directory tests "${PROJECT_BINARY_DIR}/site/tests"
  DEPENDS docs compiler WORKING_DIRECTORY "${PROJECT_SOURCE_DIR}")
foreach(asset complexity.js foundations.js classroom.js lessons.js practice.html index.html app.js data.js style.css manual.html manual.js manual.css .nojekyll)
 add_custom_command(TARGET site POST_BUILD COMMAND "${CMAKE_COMMAND}" -E copy "${PROJECT_SOURCE_DIR}/${asset}" "${PROJECT_BINARY_DIR}/site/")
endforeach()
option(BUILD_LLVM "Build native Clang and LLD from the pinned fork" OFF)
if(BUILD_LLVM)
 include(ExternalProject)
 ExternalProject_Add(native-llvm GIT_REPOSITORY https://github.com/binji/llvm-project.git
   GIT_TAG 5dc09c94393510bc8d042a9f07382b53e845c0f2
   GIT_SUBMODULES "" UPDATE_COMMAND "" SOURCE_SUBDIR llvm
   LIST_SEPARATOR , CMAKE_ARGS -DLLVM_ENABLE_PROJECTS=clang,lld -DLLVM_TARGETS_TO_BUILD=X86,WebAssembly -DCMAKE_BUILD_TYPE=Release -DLLVM_INCLUDE_TESTS=OFF
   BUILD_COMMAND "${CMAKE_COMMAND}" --build <BINARY_DIR> --target clang lld INSTALL_COMMAND "" EXCLUDE_FROM_ALL TRUE)
endif()
