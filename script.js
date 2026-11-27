
const menu=document.querySelector('.menu'),nav=document.querySelector('nav'),theme=document.querySelector('.theme');
if(menu) menu.addEventListener('click',()=>nav.classList.toggle('open'));
if(theme) theme.addEventListener('click',()=>{document.body.classList.toggle('light');theme.textContent=document.body.classList.contains('light')?'☾':'☼';});
const current=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active')});
