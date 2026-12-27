importScripts('vendor/shared.js')
async function readBuffer(name){
 const r=await fetch('vendor/'+name,{cache:'force-cache'})
 if(!r.ok) throw Error('Cannot load '+name)
 return r.arrayBuffer()
}
onmessage=async ({data:{code,inputs}})=>{
 let out=''
 try{
 const api=new API({readBuffer,compileStreaming:async n=>WebAssembly.compile(await readBuffer(n)),hostWrite:s=>{
 out+=s
 if(out.length>65536)throw Error('Output limit exceeded')
 }})
 api.hostLog=()=>{}
 api.hostLogAsync=(_,p)=>p
 api.clangCommonArgs.push('-std=c++17')
 const headers='iostream vector algorithm string map set queue stack deque cmath numeric unordered_map unordered_set limits climits cstdio cstdlib utility functional array iomanip sstream list tuple bitset'.split(' ').map(s=>'#include <'+s+'>').join('\n')
 await api.compile({input:'main.cpp',obj:'main.o',contents:code.replace(/^\s*#include\s*<bits\/stdc\+\+\.h>/m,headers)})
 await api.link('main.o','main.wasm')
 const mod=await WebAssembly.compile(api.memfs.getFileContents('main.wasm'))
 const diagnostics=out.trim()
 const results=[]
 for(const input of inputs){
 out=''
 api.memfs.setStdinStr(input+'\n')
 await api.run(mod,'main.wasm')
 results.push(out.trimEnd())
 }
 postMessage({results,diagnostics})
 }catch(e){postMessage({error:out+'\n'+String(e)})}
}
