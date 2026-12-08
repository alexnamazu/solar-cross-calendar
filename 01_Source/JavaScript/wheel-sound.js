// Annual wheel · playback sound (landing page). Off until the visitor presses "Sound on".
// Clips: /assets/sounds/wheel_*.m4a (made by wheel_sounds.py, A4 = 432 Hz, A pentatonic).
// The beat moves up a level as the speed rises, so it stays a rhythm:
//   1–7 days/sec: a pulse each day (A2 108 Hz; A3 216 Hz in gateway weeks), week and month chords
//   14–28: a pulse each week, month chords · 56: a pulse each month, special days only.
// 1 main chord per day, by priority: "Day Out of Time" > equinox/solstice > eclipse > month end > week end.
// Layered on top: the Moon (full/new, up to 14 days/sec), the Sun's zodiac chime, and the Moon's sign chord (up to 14 days/sec).
window.WheelSound=(()=>{
const F={pulseA2:'pulse_A2',pulseA3:'pulse_A3',week1:'week_1_A',week2:'week_2_E',week3:'week_3_Fsharpm7',
month1:'month_1_Dadd9',month2:'month_2_Bm11',month3:'month_3_A69',equinox:'equinox_Asus2',summer:'solstice_summer_Aadd9',
winter:'solstice_winter_Fsharpm11',dot:'dot_E9',moonFull:'moon_full_A',moonNew:'moon_new_Fsharpm',eclSolar:'eclipse_solar',
eclLunar:'eclipse_lunar',mFire:'moon_sign_fire_A',mEarth:'moon_sign_earth_Esus2',mAir:'moon_sign_air_AonCsharp',mWater:'moon_sign_water_Fsharpm',fire:'sign_fire_E5',earth:'sign_earth_B4',air:'sign_air_A5',water:'sign_water_Fsharp5'};
const SIGNS=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'],ELEM=['fire','earth','air','water'];
let ac=null,master=null,buf={},on=false,chords=[];const BASE=.6;   // overall level; the visitor's volume slider scales it
SCVolume.onChange(v=>{if(ac&&on)master.gain.setTargetAtTime(BASE*v,ac.currentTime,.05);});
const stopV=(v,t)=>{try{v.g.gain.cancelScheduledValues(t);v.g.gain.setValueAtTime(v.g.gain.value,t);v.g.gain.linearRampToValueAtTime(0,t+.35);v.s.stop(t+.4);}catch(e){}};
function play(k,vol,o={}){const b=buf[k];if(!on||!b)return;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;g.gain.value=vol;s.connect(g);g.connect(master);s.start(t);
if(o.cut){g.gain.setValueAtTime(vol,t+o.cut);g.gain.linearRampToValueAtTime(0,t+o.cut+.6);s.stop(t+o.cut+.7);}
if(o.chord){chords.forEach(v=>stopV(v,t));const v={s,g};chords=[v];s.onended=()=>{chords=chords.filter(x=>x!==v);};}}
function load(){if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=BASE*SCVolume.get();master.connect(ac.destination);
Object.entries(F).forEach(([k,f])=>fetch('/assets/sounds/wheel_'+f+'.m4a').then(r=>r.arrayBuffer()).then(a=>ac.decodeAudioData(a)).then(d=>{buf[k]=d;}).catch(()=>{}));}
function toggle(){on=!on;if(on){load();ac.resume();master.gain.cancelScheduledValues(ac.currentTime);master.gain.setValueAtTime(BASE*SCVolume.get(),ac.currentTime);}
else if(ac){const t=ac.currentTime;master.gain.setValueAtTime(master.gain.value,t);master.gain.linearRampToValueAtTime(0,t+.3);chords=[];}return on;}
function day(row,prev,rate){if(!on||!row)return;
const out=row.p==='out',gate=!out&&String(row.p).startsWith('13.'),mon=!out&&!gate?Number(row.p):0;
const weekEnd=!out&&row.k===7,monthEnd=mon>0&&row.n===28,gateEnd=gate&&row.n===7;
const seas=row.s&&row.s[0],ecl=row.e&&row.e[0],phase=row.m&&row.m[4]?row.m[0]:null;
// beat
const pulse=()=>{play('pulseA2',.5);if(gate)play('pulseA3',.36);};   // gateway weeks: 108 Hz and 216 Hz together
if(rate<=7){if(!out)pulse();}
else if(rate<=28){if(weekEnd)pulse();}
else if(monthEnd||gateEnd)play('pulseA2',.5);
// main chord
let c=null,v=.55,cut=0;
if(out){c='dot';v=.7;}
else if(seas){c=/^Summer/.test(seas)?'summer':/^Winter/.test(seas)?'winter':'equinox';v=.7;}
else if(ecl){c=/solar/i.test(ecl)?'eclSolar':'eclLunar';v=.7;if(/partial|penumbral/i.test(ecl)){v=.42;cut=2.6;}}
else if(monthEnd&&rate<=28){c='month'+((mon-1)%3+1);v=.62;}
else if(weekEnd&&rate<=7)c=gateEnd?'week1':'week'+Math.ceil(row.n/7);
if(c)play(c,v,{chord:true,cut});
// layers: Moon (not on an eclipse day), zodiac sign change
if(rate<=14&&!ecl&&phase==='Full Moon')play('moonFull',.38);
if(rate<=14&&!ecl&&phase==='New Moon')play('moonNew',.42);
if(prev&&prev.sun&&row.sun&&prev.sun.sign!==row.sun.sign){const i=SIGNS.indexOf(row.sun.sign);if(i>=0)play(ELEM[i%4],.13);}
// the Moon entering a new sign (about every 2½ days): a soft chord holding its element's note, an octave or 2 below the Sun's chime
if(rate<=14&&prev&&prev.m&&row.m&&prev.m[2]!==row.m[2]){const i=SIGNS.indexOf(row.m[2]);if(i>=0)play(['mFire','mEarth','mAir','mWater'][i%4],.2);}}
return{toggle,day,isOn:()=>on};})();
