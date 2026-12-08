// Site-wide sound volume (0–1), shared by every "Sound on" control on the page. It starts at half on every visit.
// slider() makes a small range input that appears beside a Sound button while sound is on.
window.SCVolume=window.SCVolume||(()=>{let v=.5;const fns=new Set(),inputs=new Set();
function set(x,from){v=x;inputs.forEach(i=>{if(i!==from)i.value=Math.round(x*100);});fns.forEach(f=>f(v));}
function slider(){const i=document.createElement('input');i.type='range';i.min='0';i.max='100';i.step='1';i.value=String(Math.round(v*100));i.className='sc-vol';
i.setAttribute('aria-label','Volume');i.hidden=true;i.addEventListener('input',()=>set(i.value/100,i));inputs.add(i);return i;}
return{get:()=>v,set,slider,onChange:f=>fns.add(f)};})();
