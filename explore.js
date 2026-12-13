const cards=[
[18,'Yama','YAMA','Explore the Rockies','Travel','Easy','One destination page and one image swap. New languages require a change order.','Can we also get this in French for the Montréal campaign?',1,650,'A second language is explicitly outside the agreement. Quote translation and page setup separately.'],
[4,'Maison Lune','Fleur\nDorée','Discover the scent','Commerce','Medium','Two rounds of packaging color changes. One round has been used.','Can we try the label in ivory for round two?',0,0,'This uses the second included color round. Log it so the next review starts with the right allowance.'],
['fold','Offgrid','OFF\nGRID','Festival program','Events','Hard','A static schedule with links to an existing ticket provider.','Can people get tickets right from the schedule?',2,0,'A link is included. Embedded checkout is a different request. Ask which experience the client means.'],
[8,'Forma Studio','Rooms for\nliving.','Selected work','Design','Medium','A five-project portfolio. Extra case studies cost $400 each. All five are live.','Could you squeeze in two new projects before Friday?',1,800,'Two additional case studies cost $800. Confirm the timing separately.'],
[3,'Pace Supply','FAST\nFORWARD','Run collection','Commerce','Easy','One product page with a size selector. Size guides are included as supplied PDFs.','Can you link our new PDF size chart below the sizes?',0,0,'A supplied PDF is covered. A custom size calculator would need a separate review.'],
[15,'Night Shift','AFTER\nHOURS','Enter the lineup','Events','Medium','One lineup page with artist names. Artist profile pages cost $150 per artist.','Could each of the six DJs have a separate bio page?',1,900,'The client is requesting six separate pages at $150 per page.'],
[10,'Terra Wild','Leave it\nbetter.','Our mission','Travel','Hard','A journal template and one launch article. The team can post future stories itself.','Can you help us get the next three stories out?',2,0,'Find out whether the team needs a walkthrough, editing, or publishing. Each involves different work.'],
[6,'Early Club','Early.','Coffee subscription','Commerce','Medium','A menu and a link to an existing subscription service. Native recurring checkout is an $1,100 add-on.','Can we take recurring payments on our own site instead?',1,1100,'Native billing goes beyond linking to the existing service. Confirm the new fee before connecting checkout.'],
[12,'Cast Studio','CAST','Lookbook 01','Design','Hard','One campaign concept and two revision rounds. Direction changes require a new estimate.','Can we take the next round in a more editorial direction?',2,0,'Ask for a reference and what should change. A type adjustment and a new art direction are different jobs.'],
[7,'Stillwater','Stillwater','Reserve a cabin','Travel','Easy','Each cabin page includes a link to the booking system.','Can you make the Reserve button open our booking link?',0,0,'The booking link is already in scope. Check that the destination is correct.'],
[5,'Moss Goods','Everyday.','The water bottle','Commerce','Hard','The first six product variants are included. Further variants cost $75 each. Four are live.','Can we add the four new colors this week?',1,150,'Two slots remain. Quote only the two extra variants, for $150 total.'],
[13,'Fieldwork','Growth\nby design.','Studio archive','Design','Medium','A brand kit with light and dark marks, including SVG exports.','Could we get the dark mark as an SVG too?',0,0,'The dark SVG is an agreed deliverable. Include it in the handoff.']
]
const $=s=>document.querySelector(s), grid=$('#grid'),d=$('dialog'),body=$('#body'),cash=n=>'$'+n.toLocaleString('en-US'),levels=['Easy','Medium','Hard'],choices=['Included','Quote extra','Clarify first'],link='https://turnup2ez.github.io/brief-check/'
let saved=[],answers={},mode='Explore',type='All',level='Any',q='',sort='Featured'
try{const v=JSON.parse(localStorage.getItem('brief-game-v1'));if(v&&Array.isArray(v.saved)&&v.answers){saved=v.saved;answers=v.answers}}catch{}
function store(){try{localStorage.setItem('brief-game-v1',JSON.stringify({saved,answers}))}catch{}}
const btn=(act,txt,cls='')=>`<button data-do="${act}" class="${cls}">${txt}</button>`
const pills=(arr,active,kind)=>arr.map(x=>`<button data-do="${kind}" aria-pressed="${x===active}">${x}</button>`).join('')
const metrics=()=>({n:Object.keys(answers).length,c:cards.filter((x,i)=>answers[i]===x[8]).length,m:cards.reduce((a,x,i)=>a+(answers[i]===x[8]?x[9]:0),0)})
function render(){
 $('#categories').innerHTML=pills(['All','Commerce','Design','Travel','Events'],type,'type')
 $('#levels').innerHTML=pills(['Any',...levels],level,'level')
 $('#mode').innerHTML=pills(['Explore','Unplayed','Saved'],mode,'mode')
 const {n,c,m}=metrics()
 $('#score').innerHTML=`<div class="row"><b>Your score</b><b>${c} / 12</b></div><div class="meter"><div style="width:${n/12*100}%"></div></div><small>${n} played · ${cash(m)} in extras spotted</small>${btn('score',n?'Results '+c+'/'+n:'Scorecard')}`
 $('#play').textContent=n===12?'Share results ↗':n?'Keep playing ↗':'Start challenge ↗'
 let ids=cards.map((_,i)=>i).filter(i=>{let x=cards[i];return (type==='All'||type===x[4])&&(level==='Any'||level===x[5])&&(mode==='Explore'||(mode==='Saved'?saved.includes(i):!(i in answers)))&&x.slice(1,7).join(' ').toLowerCase().includes(q)})
 if(sort==='A to Z')ids.sort((a,b)=>cards[a][1].localeCompare(cards[b][1]))
 else if(sort!=='Featured')ids.sort((a,b)=>(levels.indexOf(cards[a][5])-levels.indexOf(cards[b][5]))*(sort==='Easy first'?1:-1))
 grid.innerHTML=ids.map(i=>{
 const [img,name,title,call,cat,lev]=cards[i]
 return `<article class="card"><button data-do="open" data-i="${i}" class="cover" aria-label="Play ${name}"><div class="art a${i}" aria-hidden="true"><img ${i>3?'loading="lazy"':''} src="art/${img}.${i===2?'webp':'jpg'}" alt=""><i>${name}</i><em>About &nbsp; Journal &nbsp; Contact</em><strong>${title}</strong><u>${call} ↗</u></div><div class="caption"><div><b>${name}</b><small>${cat} &nbsp; · &nbsp; ${lev}${i in answers?' &nbsp; · &nbsp; Played':''}</small></div><span class="go">↗</span></div></button>
 <button class="heart" aria-label="Save ${name}" aria-pressed="${saved.includes(i)}" data-do="save" data-i="${i}"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21S2 15 2 8.5C2 3 9 1 12 6C15 1 22 3 22 8.5C22 15 12 21 12 21Z"/></svg></button></article>`
 }).join('')||`<div class="empty"><h2>${mode==='Saved'&&!saved.length?'Tap a heart to save a project.':'No matching projects.'}</h2><br>${btn('clear','Show all projects')}</div>`
}
function modal(html){body.innerHTML=html;if(!d.open)d.showModal();d.scrollTop=0}

function play(i){
 const [,name,,,cat,lev,terms,ask,right,amount,why]=cards[i],a=answers[i],done=i in answers
 modal(`<div class="label">${cat} · ${lev} · ${i+1}/12</div><h2>${name}</h2><b>Agreed scope</b><p>${terms}</p><blockquote>“${ask}”</blockquote>`+
 (done?`<p class="muted">Your call · ${choices[a]}</p><div class="answer ${a===right?'':'no'}"><b>${a===right?'Correct':'Best call'} · ${choices[right]} ${amount?cash(amount):''}</b><p>${why}</p></div><div class="buttons">${btn('play',metrics().n===12?'See results':'Next project →','dark')}${btn('score','Scorecard')}</div>`:`<b>How would you handle it?</b><div class="buttons">${choices.map((c,j)=>btn('pick',c)).join('')}</div>`)+`<div class="buttons">${btn('copy','Copy challenge link')}<a class="pill" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${encodeURIComponent('Would you bill for this? “'+ask+'” Try this fictional client brief. '+link+'#case-'+(i+1))}">Share on X ↗</a></div><small id="msg"></small>`)
 body.dataset.i=i
}
function score(confirm=false){
 const {n,c,m}=metrics()
 const text=`I got ${c}/${n} right and spotted ${cash(m)} in extra work on the Brief Check scope creep challenge. Can you beat me? ${link}`
 modal(`<div class="label">Your scorecard · ${n} of 12 played</div><h2>${n?c+' of '+n+' correct':'How sharp is your scope radar?'}</h2><p>${n?cash(m)+' in fictional extras spotted.':'Pick the right response to each of 12 client requests. Decide what’s included, what costs extra and when to ask for details.'}</p><div class="meter" style="background:#ddd"><div style="background:#067153;width:${c/12*100}%"></div></div><div class="buttons">${n<12?btn('play','Play next ↗','dark'):''}${n?btn('png','Save score image')+'<a class="pill" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text='+encodeURIComponent(text)+'">Share on X ↗</a>':''}</div><p><a href="product.html">Use Brief Check on real client work ↗</a></p>${n?btn(confirm?'reset':'confirm',confirm?'Confirm reset of all answers':'Reset score'):''}`)
}
function png(){
 const {n,c,m}=metrics(),canvas=document.createElement('canvas');canvas.width=1200;canvas.height=630
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#102e29';ctx.fillRect(0,0,1200,630)
 function draw(s,y,size,color='#fff'){ctx.fillStyle=color;ctx.font='700 '+size+'px DM, sans-serif';ctx.fillText(s,68,y,1064)}
 draw('BRIEF CHECK     /     SCOPE CREEP CHALLENGE',92,27,'#baffd7')
 draw(c+' / '+n+' correct',292,134);draw(cash(m)+' in fictional extras spotted',386,52,'#baffd7')
 draw('Would you bill for this?',516,39);draw('turnup2ez.github.io/brief-check',567,28)
 let a=document.createElement('a');a.href=canvas.toDataURL();a.download='brief-check-score.png';a.click()
}
function next(){const i=cards.findIndex((_,i)=>!(i in answers));i<0?score():play(i)}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-do]');if(!b)return
 const i=Number(b.dataset.i??body.dataset.i),act=b.dataset.do
 if(act==='open')return play(i)
 if(act==='play')return next()
 if(act==='score'||act==='confirm')return score(act==='confirm')
 if(act==='png')return png()
 if(act==='reset'){answers={};store();render();return score()}
 if(act==='copy'){let url=link+'#case-'+(i+1);try{await navigator.clipboard.writeText(url);$('#msg').textContent='Challenge link copied.'}catch{$('#msg').textContent=url}return}
 if(act==='pick'){if(i in answers)return;answers[i]=choices.indexOf(b.textContent);store();render();return play(i)}
 if(act==='type')type=b.textContent
 if(act==='level')level=b.textContent
 if(act==='mode')mode=b.textContent
 if(act==='clear'){type='All';level='Any';mode='Explore';q=$('input').value=''}
 if(act==='save'){saved=saved.includes(i)?saved.filter(n=>n!==i):[...saved,i];store()}
 render()
})
$('#play').onclick=next
$('select').onchange=e=>{sort=e.target.value;render()}
$('input').oninput=e=>{q=e.target.value.trim().toLowerCase();render()}
$('#filterBtn').onclick=e=>e.target.setAttribute('aria-expanded',$('#filters').classList.toggle('open'))
function deep(){let m=location.hash.match(/^#case-([1-9]|1[0-2])$/);if(m)play(Number(m[1])-1);if(['#download','#workflow'].includes(location.hash))location.replace('product.html'+location.hash)}
d.onclose=()=>{if(location.hash.startsWith('#case-'))history.replaceState(null,'',location.pathname)}
window.onhashchange=deep;render();deep()
