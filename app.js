const $=id=>document.getElementById(id), db=localStorage
const editor=CodeMirror.fromTextArea($('src'),{mode:'text/x-c++src',lineNumbers:true,indentUnit:4,extraKeys:{Tab:cm=>cm.execCommand('insertSoftTab')}})
const base=`#include <iostream>
#include <vector>
#include <algorithm>
#include <string>
using namespace std;

int main() {
    // Write your code here

    return 0;
}`
let id,worker,timer
function color(){
 document.body.classList.toggle('light',db.theme==='light')
 editor.setOption('theme',db.theme==='light'?'default':'material-darker')
}
color()
$('theme').onclick=()=>{db.theme=db.theme==='light'?'dark':'light';color()}
const decode=s=>s.replaceAll('/','\n')
const solved=()=>tasks.filter((_,n)=>db['pass'+n]).length
function update(){ $('progress').textContent=solved()+' / 10 solved' }
function stop(msg){
 clearTimeout(timer)
 worker?.terminate()
 worker=null
 $('run').textContent='▶　Run'
 $('check').disabled=false
 $('out').textContent=msg
}
function openTask(n){
 stop('Run your code to see the output.')
 id=n
 $("edit").querySelector("strong").textContent=example?.slug===n?"Example "+n.slice(0,2):"main.cpp"
 const q=tasks[n]
 $('left').hidden=$('check').hidden=!q
 $('practice').classList.toggle('active',!!q)
 $('play').classList.toggle('active',!q)
 if(q){
 db.last=n
 const format=({3:'One lowercase English word of length 1 to 100.',7:'N (2 to 100,000), then N − 1 distinct integers from 1 to N.'})[n]||'Line 1 contains N (1 to 100,000). Line 2 contains N space-separated integers.'+(n===6?' Line 3 contains the target.':'')
 $('question').innerHTML=`<small>${String(n+1).padStart(2,'0')}　/　${q[0]}　 ·　Easy</small><h2>${q[1]}</h2><p>${q[2]}</p><h4>Input format</h4><p>${format}</p><h4>Sample input</h4><pre>${decode(q[5])}</pre><h4>Expected output</h4><pre>${decode(q[6])}</pre><p>${q[3]}</p><details><summary>Show hint</summary>${q[4]}</details>`
 $('left').scrollTop=0
 }
 editor.setValue(db['source'+n]??(example?.slug===n?example.code:q?base:base.replace('// Write your code here','cout << "Hello, DSA Lab!" << endl;')))
 editor.clearHistory()
 $('stdin').value=db['input'+n]??(q?decode(q[5]):'')
 editor.refresh()
 update()
}
editor.on('change',()=>db['source'+id]=editor.getValue())
$('stdin').oninput=e=>db['input'+id]=e.target.value
function modal(html){
 $('content').innerHTML=html
 document.querySelector('dialog').showModal()
}
$('closeBtn').onclick=()=>document.querySelector('dialog').close()
$('plan').onclick=()=>modal('<h2>DSA roadmap</h2>'+phases.map((p,i)=>'<h4>Phase '+(i+1)+'</h4>'+p.split('|').join(' · ')).join(''))
$('list').onclick=$('progress').onclick=()=>{
 modal('<h2>Practice problems</h2>'+tasks.map((q,n)=>'<button>'+(db['pass'+n]?'✓ ':'')+(n+1)+'. '+q[1]+'</button>').join(''))
 document.querySelectorAll('#content button').forEach((b,n)=>b.onclick=()=>{$('closeBtn').click();openTask(n)})
}
$('play').onclick=()=>openTask(-1)
$('practice').onclick=()=>openTask(Number(db.last)||0)
$('prev').onclick=()=>openTask((id+9)%10)
$('next').onclick=()=>openTask((id+1)%10)
$('full').onclick=()=>{$('edit').classList.toggle('big');editor.refresh()}
$('reset').onclick=()=>{if(confirm('Replace this code with the starter template?'))editor.setValue(example?.slug===id?example.code:base)}
$('upload').onclick=()=>$('file').click()
$('file').onchange=async e=>{
 const f=e.target.files[0]
 if(f&&confirm('Replace current editor contents with '+f.name+'?'))editor.setValue(await f.text())
 e.target.value=''
}
$('download').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([editor.getValue()]))
 a.download='main.cpp';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function execute(test){
 if(worker)return stop('Stopped.')
 const q=tasks[id], inputs=test?[5,7,9].map(i=>decode(q[i])):[$('stdin').value]
 $('out').textContent='Compiling locally… First run downloads about 58 MB.'
 $('run').textContent='■ Stop'
 $('check').disabled=true
 worker=new Worker('worker.js')
 timer=setTimeout(()=>stop('Time limit reached. Check your loops or retry after loading.'),120000)
 worker.onerror=e=>stop(e.message)
 worker.onmessage=({data:{error,results,diagnostics}})=>{
 const clean=s=>s.replace(/\x1b\[[0-9;]*m/g,'').trim()
 if(error)return stop(clean(error))
 if(!test)return stop([clean(diagnostics),results[0]||'Finished without output.'].filter(Boolean).join('\n'))
 const failed=results.findIndex((v,i)=>v.trim()!==decode(q[6+i*2]))
 if(failed<0){db['pass'+id]=1;update();stop('✓ All 3 tests passed.')}
 else stop('Test '+(failed+1)+' failed\nInput\n'+inputs[failed]+'\nExpected\n'+decode(q[6+failed*2])+'\nReceived\n'+results[failed])
 }
 worker.postMessage({code:editor.getValue(),inputs})
}
$('run').onclick=()=>execute(false)
$('check').onclick=()=>execute(true)
const params=new URLSearchParams(location.search)
const example=book.find(c=>c.slug===params.get("example"))
if(example){
 $("manual").href+="#"+example.slug
 $("manual").textContent="← Handbook"
 $("edit").querySelector("strong").textContent="Example "+example.slug.slice(0,2)
}
openTask(example?.slug??(params.has("compiler")?-1:Number(db.last)||0))
