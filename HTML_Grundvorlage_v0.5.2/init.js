document.title=chapterContent.title;
const header=document.createElement('header');
if(chapterContent.overview){const a=document.createElement('a');a.href=chapterContent.overview;a.textContent='← Kapitelübersicht';header.append(a)}
const h=document.createElement('h1');h.textContent=chapterContent.title;header.append(h,chapterContent.level+' · Militärische Notfallmedizin');
const main=document.createElement('main'),nav=document.createElement('nav');nav.id='nav';main.append(nav);
for(const tab of chapterContent.tabs){const b=document.createElement('button');b.textContent=tab.label;b.dataset.tab=tab.id;b.onclick=()=>openTab(tab.id);nav.append(b);if(!tab.exercises){const s=document.createElement('section');s.className='panel';s.id=tab.id;s.hidden=true;s.innerHTML=tab.modules ? tab.modules.map(id=>medicalModules[id]||'').join('') : (tab.html||'');main.append(s)}}
const work=document.createElement('section');work.id='work';work.className='panel';work.hidden=true;work.innerHTML='<div id="sub"></div><div id="exercise"></div>';main.append(work);document.body.prepend(header,main);
