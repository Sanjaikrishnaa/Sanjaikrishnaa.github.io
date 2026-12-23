'use strict';
const $=id=>document.getElementById(id);
const menu=$('menu'),nav=$('nav');
function toggle(v){menu.setAttribute('aria-expanded',String(v));nav.classList.toggle('open',v)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
$('theme').onclick=()=>{const h=document.documentElement;h.dataset.theme=h.dataset.theme==='dark'?'light':'dark';try{localStorage.appearance=h.dataset.theme}catch{}};
$('copy').onclick=async()=>{let e=document.querySelector('.contacts a');try{await navigator.clipboard.writeText(e.textContent);$('copied').textContent='Email copied'}catch{window.getSelection().selectAllChildren(e);$('copied').textContent='Email selected for copying'}};
if($('show')){
 const slides=Array.from(document.querySelectorAll('.slide'));let n=0;
 function change(k){n=(n+k+slides.length)%slides.length;slides.forEach((s,i)=>s.hidden=i!==n);$('num').textContent='0'+(n+1)+' / 03'}
 $('prev').onclick=()=>change(-1);$('next').onclick=()=>change(1);
 $('show').onkeydown=e=>{if(e.key==='ArrowLeft')change(-1);if(e.key==='ArrowRight')change(1)};
}
if($('tabs')){
 const filters=Array.from($('tabs').children),cards=document.querySelectorAll('.card'),search=$('query');
 let group='All';
 function filter(update){
 let n=0;const query=search.value.toLowerCase().trim();filters.forEach(b=>b.setAttribute('aria-pressed',b.textContent===group));
 cards.forEach(c=>{c.hidden=(group!=='All'&&c.dataset.kind!==group)||!(c.textContent+' '+c.dataset.content).toLowerCase().includes(query);if(!c.hidden)n++});
 $('count').textContent=n?n+' project'+(n===1?'':'s'):'No matching projects. Try another term or show all projects.';$('reset').hidden=!!n;
 if(update){const u=new URL(location.href);const draft=u.searchParams.get('preview');u.search='';if(draft)u.searchParams.set('preview','1');if(group!=='All')u.searchParams.set('group',group);if(query)u.searchParams.set('q',search.value);history.replaceState(null,'',u)}
 }
 function init(){const q=new URLSearchParams(location.search);group=filters.find(b=>b.textContent===q.get('group'))?.textContent||'All';search.value=q.get('q')||'';filter(false)}
 init();window.onpageshow=init;
 filters.forEach(b=>b.onclick=()=>{group=b.textContent;filter(true)});
 search.oninput=()=>filter(true);$('reset').onclick=()=>{group='All';search.value='';filter(true);search.focus()};
}
if($('tests')){
 const runs=[[36,6,$('metric').textContent],[18,0,'The cube moved toward the centerline. Median horizontal error at frame 20 fell from 18.610 mm to 0.423 mm.'],[18,6,'With a one-frame delay, diagonal motion, rotated cubes, swapped trays and new wording, median horizontal error at frame 20 fell from 19.797 mm to 0.702 mm.']];
 const buttons=Array.from($('tests').children);buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(k=>k.setAttribute('aria-pressed',b===k));let [n,s,t]=runs[i];$('track').textContent=n+' / '+n;$('snap').textContent=s+' / '+n;$('amount').style.width=s/n*100+'%';$('metric').textContent=t});
}
