// Add another object here to publish a project. The first project's stack also appears in Skills.
const projects = [{
 title:'WO · Water Optimization', label:'Featured team project · CS 3081',
 description:'An irrigation planner that uses crop, weather and water supply data to recommend when and how much to water. It flags missing or outdated readings and explains the rules behind each recommendation.',
 tools:['React','TypeScript','Python','FastAPI','PostgreSQL'],
 image:'dashboard.webp',alt:'WO dashboard with water use, crop distribution and irrigation alerts',
 example:'In a worked example, a crop needs 1,893 liters, but only 1,200 are available. WO recommends using the available water and flags the shortfall so the grower can see how far the supply falls below demand.',
 url:'https://github.com/GHaidaa29/Wo_Project'
}]
const $=selector=>document.querySelector(selector)
function tags(p){return p.tools.map(t=>`<span>${t}</span>`).join('')}
$('#stack').innerHTML=tags(projects[0])
$('#work').innerHTML=projects.map(p=>`<article>
<div class="shot"><img loading="lazy" src="${p.image}" alt="${p.alt}"></div>
<div><small>${p.label}</small><h3>${p.title}</h3><p>${p.description}</p>
<div class="tags">${tags(p)}</div>
<details><summary>How it works</summary><p>${p.example}</p></details>
<a href="${p.url}" class="btn primary"><svg class="git"><use href="#git"/></svg>View on GitHub</a></div></article>`).join('')
const menu=$('.menu'),nav=$('nav'),theme=$('.theme')
function toggle(open){menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)}
menu.onclick=()=>{toggle(!nav.classList.contains('open'));if(nav.classList.contains('open'))nav.firstElementChild.focus()}
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggle(false)})
function dark(state){
 document.body.classList.toggle('dark',state)
 theme.setAttribute('aria-pressed',state)
 theme.querySelector('svg').innerHTML=state?'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>':'<path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/>'
}
try{dark(localStorage.mode==='dark')}catch{}
theme.onclick=()=>{dark(!document.body.classList.contains('dark'));try{localStorage.mode=document.body.classList.contains('dark')?'dark':'light'}catch{}}
const links=[...nav.children]
function mark(){
 let active=links.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.34).pop()||links[0]
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)active=links.at(-1)
 for(const a of links)if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
}
addEventListener('scroll',mark,{passive:true});mark()
