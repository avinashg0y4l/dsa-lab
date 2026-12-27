const $=id=>document.getElementById(id)
const nav=document.querySelector('nav')
const article=document.querySelector('article')
const names=['Programming fundamentals','Basic data structures','Recursion & linear structures','Trees, heaps & tries','Advanced algorithms','Competitive programming']
const phase=i=>[4,11,17,21,24,30].findIndex(end=>i<end)
const num=i=>String(i+1).padStart(2,'0')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const db=localStorage
const done=i=>db['read-'+i]==='1'
const saved=i=>db['star-'+i]==='1'
const link=i=>'#'+book[i].slug
const find=()=>Math.max(0,book.findIndex(c=>c.slug===location.hash.slice(1).split('/')[0]))
const lastUnit=db.lastUnit
const last=Number(db.lastLesson)||0
$('resume').href=courses[last]&&lastUnit?lessonLink(last,Math.max(0,courses[last].units.findIndex(u=>String(u.storage)===lastUnit))):link(book[last]?last:0)
$('resume').hidden=!db.lastLesson
$('resume').textContent='Resume '+num(last)+' →'
function stats(){
 const n=book.filter((_,i)=>done(i)).length
 $('count').textContent=n+' / 30'
 document.querySelector('progress').value=n
}
function sidebar(){
 const q=$('filter').value.trim().toLowerCase()
 nav.replaceChildren()
 names.forEach((name,k)=>{
   const group=document.createElement('details')
   group.open=!!q||phase(find())===k
   group.innerHTML='<summary>'+num(k)+'　'+name+'</summary>'
   book.forEach((c,j)=>{
     if(phase(j)!==k)return
     const course=courses[j]
     const {units,topics:introTopics}=course||{}
     const unitLink=n=>lessonLink(j,n)
     const text=[num(j),name,course?introTopics.join(' ')+(j===0?JSON.stringify(typeGuide):''):'',c.title,c.topic,c.code,course?JSON.stringify(units):JSON.stringify(lessons[j])].join(' ')
     if(!text.toLowerCase().includes(q))return
     const a=document.createElement('a')
     a.href=link(j)
     if(course && q){
       const before=group.children.length
       units.forEach((u,n)=>{
         if(!(introTopics[u.topic]+JSON.stringify(u)+(u.id==="types"?JSON.stringify(typeGuide):"")).toLowerCase().includes(q))return
         const entry=document.createElement('a')
         entry.href=unitLink(n)
         entry.textContent=(j+1)+'.'+(u.topic+1)+'  '+u.title
         group.append(entry)
       })
       if(group.children.length>before)return
     }
     a.innerHTML='<b>'+(done(j)?'✓':num(j))+'</b>'+esc(c.title)
     if(j===find())a.setAttribute('aria-current','page')
     group.append(a)
     if(course && find()===j && !q){
       introTopics.forEach((topic,k)=>{
         const entry=document.createElement('a')
         const start=units.findIndex(v=>v.topic===k)
         entry.href=unitLink(j===0&&k===0?1:start)
         entry.className='topic'
         entry.textContent=(j+1)+'.'+(k+1)+'  '+topic
         const current=units.find(v=>v.id===location.hash.split('/')[1])||units[0]
         if(current.topic===k)entry.classList.add('selected')
         group.append(entry)
       })
     }
   })
   if(group.children.length>1)nav.append(group)
 })
 if(!nav.children.length)nav.textContent='No match. Try “array” or “BFS”.'
}
function menu(open){
 document.body.classList.toggle('open',open)
 $('menu').setAttribute('aria-expanded',open)
}
$('menu').onclick=()=>menu(!document.body.classList.contains('open'))
$('filter').oninput=sidebar
$('saved').onclick=()=>{
 const box=document.querySelector('dialog div')
 box.innerHTML=book.map((c,i)=>saved(i)?'<a href="'+link(i)+'">'+num(i)+'　'+esc(c.title)+'</a>':'').join('')||'Select ☆ Save on a chapter to keep it here.'
 document.querySelector('dialog').showModal()
}
$('close').onclick=()=>document.querySelector('dialog').close()
document.addEventListener('click',e=>{
 if(e.target.closest('a')){
   menu(false)
   $('close').onclick()
 }
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function draw(i){
 const pos=[[146,30],[78,92],[214,92],[38,158],[118,158],[190,158],[270,158]]
 return '<svg viewBox="0 0 310 200" aria-hidden="true">'+pos.map(([x,y],j)=>{
 const [a,b]=pos[Math.max(0,Math.floor((j-1)/2))]
 return '<path d="M'+a+' '+b+' L'+x+' '+y+'" stroke="#91c7b1" stroke-width="2"/>'
 }).join('')+pos.map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="22" stroke="#abdfcc" fill="'+(j===0?'#dcfa83':j===5?'#ffb277':'#23584e')+'"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="'+([0,5].includes(j)?'#142d26':'white')+'">'+[8,4,12,2,6,10,14][j]+'</text>').join('')+'</svg>'
}
function render(){
 stopClassRun()
 const i=find(), c=book[i], l=lessons[i]
 db.lastLesson=i
 document.title=c.title+' · DSA Lab'
 $('filter').value=''
 sidebar()
 stats()
 if(courses[i])return classroom(i)
 article.innerHTML=`
 <div class="crumb">Phase ${phase(i)+1}　 /　 ${names[phase(i)]}<button id="star"></button></div>
 <div class="hero"><div><small>CHAPTER ${num(i)}　 /　 30</small><h1>${esc(c.title)}</h1><div class="subtitle">${esc(c.topic)} · C++17</div></div>${draw(i)}</div>
 <div class="jump">${['Concepts','Dry run','C++ example','Self-check'].map((s,j)=>'<button data-jump="'+j+'">'+s+'</button>').join('')}</div>
 <section><h2>Core idea</h2><p class="lead">${esc(l.intro)}</p>
 ${l.sections.map(([h,p])=>'<h3>'+esc(h)+'</h3><p>'+esc(p)+'</p>').join('')}
 <blockquote><strong>Common mistake</strong>${esc(l.warning)}</blockquote></section>
 <section><small>WORKED EXAMPLE</small><h2>${esc(c.topic)}</h2><p>${esc(c.body)}</p>
 <div class="demo"><div class="stats"><strong>Dry run</strong><span id="position"></span></div><div id="steps"></div>
 <button id="prev">← Back</button> <button class="primary" id="next">Next step →</button></div>
 <p>${esc(c.trace)}</p><strong class="cost">${esc(c.cost)}</strong></section>
 <section><h2>C++ implementation</h2>
 <div class="bar">main.cpp<button id="copy">Copy</button><a href="practice.html?example=${c.slug}">Edit &amp; run ↗</a></div>
 <pre><code>${esc(c.code)}</code></pre><div class="result">Output　<code>${esc(c.output)}</code></div></section>
 <section><small>SELF-CHECK</small><h2>${esc(l.question)}</h2>
 <details><summary>Reveal answer</summary><p>${esc(l.answer)}</p></details>
 <h3>Try it yourself</h3><p>${esc(c.exercise)}</p>
 <button class="primary" id="complete"></button></section>
 <footer>${i?'<a href="'+link(i-1)+'">← '+esc(book[i-1].title)+'</a>':'<span></span>'}
 ${book[i+1]?'<a href="'+link(i+1)+'">'+esc(book[i+1].title)+' →</a>':'<a href="'+link(0)+'">Back to chapter 01</a>'}</footer>`
 function labels(){
 $('star').textContent=saved(i)?'★ Saved':'☆ Save'
 $('complete').textContent=done(i)?'✓ Completed · Undo':'Mark complete ✓'
 }
 labels()
 $('star').onclick=()=>{db['star-'+i]=saved(i)?0:1;labels()}
 $('complete').onclick=()=>{db['read-'+i]=done(i)?0:1;labels();stats();sidebar()}
 document.querySelectorAll('[data-jump]').forEach((b,j)=>b.onclick=()=>article.querySelectorAll('section')[j].scrollIntoView())
 $('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(c.code);$('copy').textContent='Copied'}
 catch{$('copy').textContent='Select code to copy'}
 }
 let step=0
 function show(){
 $('steps').innerHTML=l.steps.slice(0,step+1).map(x=>'<span>'+esc(x)+'</span>').join(' → ')
 $('position').textContent=(step+1)+' / '+l.steps.length
 $('prev').disabled=!step
 $('next').textContent=step===l.steps.length-1?'Restart ↻':'Next step →'
 }
 $('prev').onclick=()=>{step--;show()}
 $('next').onclick=()=>{step=(step+1)%l.steps.length;show()}
 show()
 nav.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'})
 window.scrollTo(0,0)
}
window.onhashchange=render
render()
