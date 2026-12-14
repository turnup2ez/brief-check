const $ = id => document.getElementById(id)
const cases = [
[18,'Yama','YAMA','Travel','Could we get a French version for Montréal?','The original quote covers one destination page in English. Each additional language costs $650.',650,'One destination page in English','French version of the Montréal page','Yes, we can add French. The original quote covers English only, so the French version would add $650. Can you confirm that works for you and let me know who will supply the translation?'],
[8,'Forma Studio','Forma','Architecture','Could you squeeze in two more projects before Friday?','All five portfolio pages are live. The agreement prices each new case study at $400.',800,'Five portfolio pages','Two additional case studies','The five pages in our original scope are live. Adding two more would come to $800 at $400 each. Can you approve that fee and send the copy and photos? I’ll check the Friday timing once I’ve seen the material.'],
[15,'Night Shift','NIGHT SHIFT','Music','Could each of the six DJs have a bio page?','The lineup page lists artist names. Separate profiles are $150 per artist.',900,'Lineup with artist names','Six individual DJ profiles','We can give each DJ their own page. The lineup includes names only, and profiles are $150 each. Can you confirm the $900 total for all six before I start?'],
[6,'Early Club','Early.','Coffee','Can we take recurring payments on our own site?','The menu links to an existing subscription service. The quote lists on-site billing as a $1,100 option.',1100,'Link to the subscription service','On-site recurring billing','We planned to link out to your subscription service. Taking recurring payments on the site would add $1,100. Would you like to approve that option or keep the original link?'],
[5,'Moss Goods','Moss','Retail','Can we add the four new colors this week?','Four of six included variants are live. Two new colors fit the quote. The other two cost $75 each.',150,'First two new colors','Two more color variants','We have room for two more colors in the original quote. The other two would be $75 each. Can you confirm the extra $150 for all four? I’ll check timing separately.']
]
let index=0
const modal=document.querySelector('dialog'), form=$('editor')
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0})
function show(i){
 index=(i+cases.length)%cases.length
 const [id,name,poster,category,question,terms,fee]=cases[index]
 $('photo').src='art/'+id+'.jpg'
 $('poster').textContent=poster
 $('poster').dataset.n=index
 $('client').textContent=name
 $('category').textContent=category+' / Sample project'
 $('number').textContent='0'+(index+1)+' — 05'
 $('request').textContent='“'+question+'”'
 $('scope').textContent=terms
 $('price').textContent=money(fee)
 Array.from($('projects').children).forEach((b,n)=>b.setAttribute('aria-current',String(n===index)))
}
cases.forEach(([id,name],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<img alt="" src="art/'+id+'.jpg">'
 b.setAttribute('aria-label',name)
 b.onclick=()=>show(i)
 $('projects').append(b)
})
$('prev').onclick=()=>show(index-1)
$('next').onclick=()=>show(index+1)
function update(){
 const a=$('included').value.trim(), b=$('extra').value.trim(), fee=money($('fee').valueAsNumber)
 const invalid=!form.checkValidity()||!a||!b||a.toLowerCase()===b.toLowerCase()
 $('copy').disabled=invalid
 $('status').textContent=invalid?'Enter two different tasks and a positive fee.':'Review before sending.'
 $('draft').textContent=invalid?'':'Our original quote covers the following work.\n'+a+'\n\nThe following change would add '+fee+' to the project.\n'+b+'\n\nPlease confirm the extra '+fee+' before I start on the change.'
}
function openReply(blank){

 form.hidden=!blank
 $('edit').hidden=blank
 $('title').textContent=blank?'New quote':'Client reply'
 ;['included','extra','fee'].forEach((key,i)=>$(key).value=blank?'':cases[index][[7,8,6][i]])
 update()
 if(!blank)$('draft').textContent=cases[index][9]
 modal.showModal()
 if(blank)$('included').focus()
}
$('new').onclick=()=>openReply(true)
$('preview').onclick=()=>openReply(false)
$('edit').onclick=()=>{form.hidden=false;$('edit').hidden=true;$('included').focus()}
$('close').onclick=()=>modal.close()
form.oninput=update
form.onsubmit=e=>e.preventDefault()
$('copy').onclick=async()=>{
 try{
  await navigator.clipboard.writeText($('draft').textContent)
  $('status').textContent='Copied to clipboard.'
 }catch{
  window.getSelection().selectAllChildren($('draft'))
  $('status').textContent='Use your device’s Copy command.'
 }
}
show(0)

