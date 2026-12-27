const unitLink=n=>'#'+book[0].slug+'/'+units[n].id
let runner, deadline
function stopClassRun(){
 clearTimeout(deadline)
 runner?.terminate()
 runner=null
}
function runExample(){
 const output=$('output')
 function finish(text){
   stopClassRun()
   $('launch').textContent='▶ Run'
   output.textContent=text
 }
 if(runner)return finish('Stopped.')
 $('launch').textContent='■ Stop'
 output.textContent='Compiling in this browser… First run downloads about 58 MB.'
 runner=new Worker('worker.js')
 deadline=setTimeout(()=>finish('Timed out. Check the loop or try again after the first download.'),120000)
 runner.onerror=()=>finish('Cannot load the compiler. Check your connection and retry.')
 runner.onmessage=({data})=>{
   if(data.error){
     const reason=data.error.replace(/\x1b\[[0-9;]*m/g,'').trim()
     finish((reason.includes("expected ';'")?'Check the end of the previous statement for a missing semicolon.\n':'Check the line number below, or use Reset to restore the example.\n')+reason)
   }else finish(data.results[0]||'Program finished without printing anything.')
 }
 runner.postMessage({code:$('source').value,inputs:[$('input').value]})
}
function classroom(){
 const requested=units.findIndex(v=>v.id===location.hash.split('/')[1])
 const n=units[requested]?requested:0
 const u=units[n], key='introDraft-'+u.storage
 db.lastUnit=u.storage
 document.title=u.title+' · DSA Lab'
 article.innerHTML=`
 <div class="crumb">1.${u.topic+1}　 /　 ${introTopics[u.topic]}<button id="star"></button></div>
 <div class="hero start"><div><small>LESSON ${num(n)}　 /　 ${num(units.length)}</small>
 <h1>${esc(u.title)}</h1></div><div class="terminal" aria-hidden="true"><div>● ● ●</div>&gt;_ <span>C++</span></div></div>
 <div class="rail">${units.map((v,j)=>`<a href="${unitLink(j)}" title="${esc(v.title)}" aria-label="${esc(v.title)}" ${j===n?'aria-current="step"':''}>${db['passedUnit'+v.storage]?'✓':num(j)}</a>`).join('')}</div>
 <details class="contents"><summary>Chapter 1 · 10 topics and ${units.length} lessons</summary>
 ${introTopics.map((t,k)=>`<h3>1.${k+1} · ${esc(t)}</h3>${units.map((v,j)=>v.topic===k?`<a href="${unitLink(j)}">${num(j)}　 ${esc(v.title)}</a>`:'').join('')}`).join('')}</details>
 ${u.topic===0?`<div class="jump typesNav">${['Variables','Data types','Integer limits','Decimal precision'].map((label,j)=>`<a href="${unitLink(j+1)}" ${n===j+1?'aria-current="page"':''}>${label}</a>`).join('')}</div>`:''}
 <section><p class="lead">${esc(u.hook)}</p>
 ${u.id==='types'?`<div class="guide">${typeGuide.map(([name,sample,why,size])=>`<div><strong>${esc(name)}</strong><code>${esc(sample)}</code><span>${esc(why)}</span><span>${esc(size)}</span></div>`).join('')}</div>
 <p class="note">A byte is a unit of storage. Actual sizes depend on the platform. Precision counts meaningful digits, including digits before the decimal point.</p>`:''}
 ${n===0?'<p>A program is a list of instructions. The compiler checks your C++ and turns it into something the browser can run. Press <b>Run</b> below. Read the result under <b>Output</b>. No installation needed.</p>':''}
 <div class="bar">main.cpp<button id="restore">Reset</button><button id="launch">▶ Run</button></div>
 <textarea id="source" aria-label="Editable C++ program" spellcheck="false" rows="${u.code.trimEnd().split('\n').length+1}"></textarea>
 <details class="input" ${u.input?'open':'hidden'}><summary>Input · enter numbers before running</summary><input id="input" value="${u.input||''}" aria-label="Standard input"></details>
 <div class="result"><strong>Output</strong><pre id="output" aria-live="polite">Press Run to start.</pre></div>
 <p class="note">Your edits stay in this browser. Reset restores the original example.</p></section>
 <section><h2>How it works</h2>
 ${n===1?'<div class="demo"><strong>Trace the original sale</strong><pre id="trace"></pre><p id="value" aria-live="polite"></p><button id="advance">Next line →</button></div>':''}${u.body.map(p=>'<p>'+esc(p)+'</p>').join('')}
 <details><summary>Hinglish mein samjho</summary><p>${esc(u.hindi)}</p></details></section>
 <section><small>QUICK CHECK</small><h2>What does the original program print${u.input?' for input '+u.input:''}?</h2>
 <div class="answers">${u.options.map(x=>'<button><code>'+esc(String(x))+'</code></button>').join('')}</div>
 <p id="feedback" aria-live="polite"></p>
 <div class="demo"><strong>Your turn</strong><p>${esc(u.tryIt)}</p><button id="change">Edit the program ↑</button></div></section>
 <section><details><summary>Books &amp; further reading</summary>
 <p><em>C++ Primer</em>, 5th edition, Lippman, Lajoie and Moo. See chapters 1–2 for programs and types, 4–5 for expressions and statements, and 6–7 for functions and classes.</p>
 <p><a href="https://www.learncpp.com/">LearnCpp</a> · <a href="https://en.cppreference.com/w/cpp/language.html">C++ language reference ↗</a></p></details>
 ${n===units.length-1?'<button id="complete" class="primary"></button>':''}</section>
 <footer>${n?'<a href="'+unitLink(n-1)+'">← Previous lesson</a>':'<span></span>'}
 <a href="${units[n+1]?unitLink(n+1):link(1)}">${esc(units[n+1]?.title||book[1].title)} →</a></footer>`
 if(n===1){
   const lines=u.code.split('\n').slice(3,6)
   const notes=['Start with 17 tickets.','Read 17 first. Subtract 5, then replace 17 with 12.','Print 12. Reading tickets leaves its value unchanged.']
   let step=0
   function trace(){
     $('trace').innerHTML=lines.map((line,j)=>j===step?'<mark>'+esc(line.trim())+'</mark>':esc(line.trim())).join('\n')
     $('value').textContent=notes[step]
     $('advance').textContent=step===2?'Restart ↻':'Next line →'
   }
   $('advance').onclick=()=>{step=(step+1)%3;trace()}
   trace()
 }
 const code=$('source')
 code.value=db[key]??u.code
 code.oninput=()=>{db[key]=code.value}
 $('restore').onclick=()=>{
   stopClassRun()
   code.value=u.code
   code.oninput()
   $('input').value=u.input||''
   $('launch').textContent='▶ Run'
   $('output').textContent='Original program restored.'
 }
 $('launch').onclick=runExample
 $('change').onclick=()=>{code.scrollIntoView({block:'center'});code.focus({preventScroll:true})}
 function labels(){
   $('star').textContent=saved(0)?'★ Saved':'☆ Save'
   if($('complete'))$('complete').textContent=done(0)?'✓ Completed · Undo':'Mark chapter complete ✓'
 }
 labels()
 $('star').onclick=()=>{db['star-0']=saved(0)?0:1;labels()}
 if($('complete'))$('complete').onclick=()=>{db['read-0']=done(0)?0:1;labels();stats();sidebar()}
 const options=[...article.querySelectorAll('.answers button')]
 options.forEach((button,j)=>button.onclick=()=>{
   options.forEach(b=>b.removeAttribute('class'))
   const right=j===u.correct
   button.className=right?'right':'wrong'
   $('feedback').textContent=(right?'Correct. ':'Look again. ')+u.why
   if(right){
    db['passedUnit'+u.storage]=1
    article.querySelector('.rail [aria-current]').textContent='✓'
   }
 })
 window.scrollTo(0,0)
}
