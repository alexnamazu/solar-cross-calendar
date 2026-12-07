// Site Menu: close the <details> menu on Escape, on a click outside it, or after choosing a link.
(()=>{const m=document.querySelector('.sc-menu');if(!m)return;
document.addEventListener('click',e=>{if(m.open&&!m.contains(e.target))m.open=false;});
m.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{m.open=false;}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;m.querySelector('summary').focus();}});})();
// Part links (#part-2 …) also switch the tab when the page is already open.
addEventListener('hashchange',()=>{const n=(location.hash.match(/part-(\d)/)||[])[1];const b=n&&document.querySelector('.tabs button[data-p="'+n+'"]');if(b)b.click();});
