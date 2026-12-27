const get = id => document.getElementById(id)
const nav = document.querySelector('nav')
const phases = ['Fundamentals','Basic algorithms','Linear structures','Trees and heaps','Advanced algorithms','Competitive programming']
function render(){
 const n = book.findIndex(c=>c.slug===location.hash.slice(1))
 const i = Math.max(0,n)
 const entry = book[i]
 document.title = entry.title+' · DSA Lab'
 document.querySelector('h1').textContent = entry.title
 get('chapter').textContent = 'C++ HANDBOOK   /   CHAPTER '+entry.slug.slice(0,2)
 for(const key of ['topic','body','trace','cost','code','output','exercise']) get(key).textContent=entry[key]
 get('source').href='examples/'+entry.slug+'.cpp'
 get('edit').href='./?example='+entry.slug
 for(const [id,k] of [['back',i-1],['forward',i+1]]){
   get(id).hidden=!book[k]
   if(book[k]){
     get(id).href='#'+book[k].slug
     get(id).textContent=id==='back'?'← '+book[k].title:book[k].title+' →'
   }
 }
 function filter(){
   nav.replaceChildren()
   let last=-1
   book.forEach((c,j)=>{
     if(!(c.title+' '+c.topic+' '+c.body).toLowerCase().includes(get('filter').value.trim().toLowerCase()))return
     const phase=[4,11,17,21,24,30].findIndex(end=>j<end)
     if(last!==phase){
       const h=document.createElement('b')
       h.textContent=(phase+1)+'  /  '+phases[phase].toUpperCase()
       nav.append(h)
       last=phase
     }
     const a=document.createElement('a')
     a.href='#'+c.slug
     a.textContent=c.slug.slice(0,2)+'  '+c.title
     if(i===j)a.className='active'
     nav.append(a)
   })
   if(!nav.children.length)nav.textContent='No chapters found'
 }
 get('filter').oninput=filter
 filter()
 nav.querySelector('.active')?.scrollIntoView({block:'nearest'})
 window.scrollTo(0,0)
}
window.onhashchange=render
render()
