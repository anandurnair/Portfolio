'use strict';
const $=q=>document.querySelector(q),main=$('main'),viewer=$('#viewer'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let db=JSON.parse(localStorage.getItem('aurel-v1')||'null')||structuredClone(seed),timer,slide=0,paused=reduced.matches,tab='Overview',cat='All',city='All',list=false;
const save=()=>localStorage.setItem('aurel-v1',JSON.stringify(db));
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const img=(id,alt,w=1080,eager=false)=>'<img '+(eager?'fetchpriority="high"':'loading="lazy"')+' alt="'+esc(alt)+'" src="https://images.unsplash.com/photo-'+(photos[id]||photos[1])+'?auto=format&amp;fit=crop&amp;q=82&amp;w='+w+'">';
document.addEventListener('error',e=>{const x=e.target;if(x.tagName==='IMG'&&!x.dataset.retry){x.dataset.retry=1;x.src='https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1100'}},true);
const link=(url,label,style='line')=>'<a class="'+style+'" href="#/'+url+'">'+esc(label)+'</a>';
const btn=(label,action,style='')=>'<button class="'+style+'" data-do="'+esc(action)+'">'+esc(label)+'</button>';
const heading=(tag,title,intro='')=>'<div class="page"><small>'+esc(tag)+'</small><h1>'+esc(title)+'</h1>'+(intro?'<p>'+esc(intro)+'</p>':'')+'</div>';
const live=()=>db.projects.filter(p=>p.published);
function card(p,kind='projects',row=false){
 const photo=img(p.images?.[0]??p.image,p.title);
 return '<a class="'+(row?'list':'card')+'" href="#/'+kind+'/'+p.slug+'">'+(row?photo:'<span class="crop">'+photo+'</span>')+'<h3>'+esc(p.title)+'</h3><small>'+esc([p.category,p.city].filter(Boolean).join(' / '))+'</small></a>'
}
function hero(){
 const items=live().slice(0,4),p=items[slide%items.length]||seed.projects[0];
 $('.hero').className='hero'+(paused?' paused':'');
 $('.hero').innerHTML=img(p.images[0],p.title,1920,true)+'<div class="fade"><small>Architecture &amp; Interior Design</small><h1>Spaces That<br><i>Transcend Time.</i></h1>'+link('projects','Explore projects','btn')+'</div><div class="pair">'+link('projects/'+p.slug,p.title+' · '+p.city,'caption')+'<div class="controls"><span>0'+(slide%items.length+1)+' / 0'+items.length+'</span><div class="track"><b></b></div><button aria-label="Previous slide" data-do="prev">‹</button><button aria-label="Pause or play slides" data-do="play">'+(paused?'▷':'Ⅱ')+'</button><button aria-label="Next slide" data-do="next">›</button></div></div>';
 clearTimeout(timer);if(!paused)timer=setTimeout(()=>{if($('.hero'))advance(1)},9000)
}
function advance(n){slide=(slide+n+Math.min(4,live().length))%Math.min(4,live().length);hero()}
const drawing='<svg class="drawing" viewBox="0 0 500 340" role="img" aria-label="Concept courtyard floor plan"><path d="M15 18H485V315H15ZM25 28H475V305H25ZM145 92H355V245H145ZM157 104H343V233H157ZM145 18V65M355 18V65M15 155H105M15 163H105M392 163H485M392 155H485M145 270V315M355 270V315M237 245V315M264 245V315M44 45H98V112H44ZM401 45H455V112H401ZM44 190H98V258H44ZM401 190H455V258H401Z"/><circle cx="250" cy="165" r="42"/><circle cx="250" cy="165" r="29"/></svg>';
function expertise(){return '<section class="split"><div><h2>Our expertise</h2>'+db.services.map((s,i)=>'<details name="expertise" data-img="'+s.image+'" '+(!i?'open':'')+'><summary>'+esc(s.title)+'</summary><p>'+esc(s.description)+'</p>'+link('services/'+s.slug,'Explore service')+'</details>').join('')+'</div>'+img(0,'Design reference')+'</section>'}
const journal=()=>'<div class="columns">'+db.articles.map(a=>card(a,'journal')).join('')+'</div>';
function home(){return '<section class="hero"></section><section class="intro"><small>Studio / '+esc(db.location)+'</small><div><h2>We design spaces that balance architectural precision with <i>the warmth of everyday life.</i></h2><p>We begin with the quiet routines of a home. Where the morning light falls. How a room fills with friends. Which window catches the evening breeze.</p>'+link('studio','Discover our studio')+'</div></section>'+
'<section class="dark"><div class="pair"><h2>Selected works</h2>'+link('projects','View all projects')+'</div><div tabindex="0" aria-label="Scrollable projects" class="rail">'+live().map(p=>card(p)).join('')+'</div><div class="flex">'+btn('Previous','backrail','line')+btn('Next','rail','line')+'</div></section>'+
expertise()+'<section style="background:#e7e0d4"><small>Interactive study</small><h2>Colour changes a room.</h2><div class="compare" style="--pos:50%">'+img(1,'Original colour study',1600)+'<div>'+img(1,'Monochrome study',1600)+'</div><span></span><input aria-label="Compare monochrome and natural colours" type="range" value="50"></div><div class="pair"><small>Monochrome</small><small>Natural colour</small></div></section>'+
'<section class="split">'+drawing+'<div><h2>From first sketch<br>to <i>final detail.</i></h2>'+['Discover|Walk the site and listen to the people who will use it.','Concept|Test the orientation, circulation and material palette.','Design|Resolve the plans, lighting and joinery in detail.','Execute|Coordinate trades and review finishes on site.','Deliver|Walk through each room together and prepare a care guide.'].map(x=>{let [a,b]=x.split('|');return '<details><summary>'+a+'</summary><p>'+b+'</p></details>'}).join('')+'</div></section>'+
'<section class="dark"><small>Material library</small><h2>A closer look</h2><div class="scene">'+img(1,'Living room material study',1600)+['Timber','Fabric','Light'].map((x,i)=>'<button data-do="spot:'+i+'" style="left:'+[21,51,78][i]+'%;top:'+[36,73,24][i]+'%">'+x+'</button>').join('')+'</div><p id="material" aria-live="polite">Choose a material to explore the design.</p></section><section><h2>Journal</h2>'+journal()+'</section>'}
const options=(values,value)=>values.map(x=>'<option '+(value===x?'selected':'')+'>'+esc(x)+'</option>').join('');
function gallery(){
 const filtered=live().filter(p=>(cat==='All'||cat===p.category)&&(city==='All'||city===p.city));
 return '<div class="filters">'+[...new Set(['All',...live().map(p=>p.category)])].map(x=>btn(x,'filter:'+x,cat===x?'active':'')).join('')+'<select id="city" aria-label="City">'+options([...new Set(['All',...live().map(p=>p.city)])],city)+'</select>'+btn(list?'Grid view':'List view','layout','line')+'</div><div style="margin:50px 0 12vw" class="'+(list?'stack':'grid')+'">'+(filtered.map(p=>card(p,'projects',list)).join('')||'<p>No matches. '+btn('Clear filters','clear','line')+'</p>')+'</div>'
}
function detail(p){
 const next=live()[(live().indexOf(p)+1)%live().length];
 return heading(p.category+' / '+p.city+' / '+p.area+' sq. ft.',p.title,p.brief)+'<div class="wide">'+img(p.images[0],p.title,1800,true)+'</div><section class="intro"><small>Design approach</small><div><h3>'+esc(p.approach)+'</h3><p>Materials — '+esc(p.materials)+'</p></div></section><section class="grid dark">'+p.images.map((x,i)=>'<button class="crop" aria-label="Enlarge image '+(i+1)+'" data-do="zoom:'+i+'">'+img(x,p.title+' reference '+(i+1))+'</button>').join('')+'</section><section class="split">'+drawing+'<div><small>Studio study / illustrative plan</small><h2>Next project</h2>'+link('projects/'+next.slug,next.title)+'</div></section>'
}
function route(){return location.hash.slice(2).split('/')}
function zoom(i){
 const p=live().find(p=>p.slug===route()[1]);i=(i+p.images.length)%p.images.length;
 viewer.innerHTML=img(p.images[i],p.title,1900,true)+'<div class="pair">'+btn('‹','zoom:'+(i-1))+'<span>'+ (i+1)+' / '+p.images.length+'</span>'+btn('›','zoom:'+(i+1))+btn('×','close')+'</div>';if(!viewer.open)viewer.showModal()
}
viewer.onkeydown=e=>{if(e.key==='ArrowRight')viewer.querySelectorAll('button')[1].click();if(e.key==='ArrowLeft')viewer.querySelector('button').click()};
function page(){
 const [r,s]=route();
 if(!r)return home();
 if(r==='studio')return heading('Our studio','A life in balance.','Aurel is a fictional, Bengaluru-based design practice exploring the connection between buildings and their surroundings.')+'<section class="split">'+img(12,'Open studio')+'<div><h2>One table, many disciplines.</h2><p>Architects, interior designers and landscape specialists work through the same questions together. On the first site visit, each maps a different layer of the place, from existing trees to the path of sunlight across a floor.</p>'+link('services','Our expertise')+'</div></section>';
 if(r==='projects'&&!s)return heading('Portfolio','Projects')+'<div id="gallery" style="padding:0 6vw">'+gallery()+'</div>';
 if(r==='projects'&&live().some(p=>p.slug===s))return detail(live().find(p=>p.slug===s));
 if(r==='services'&&!s)return heading('Disciplines','Services')+expertise();
 if(r==='journal'&&!s)return heading('Field notes','Journal')+'<section>'+journal()+'</section>';
 if(r==='journal'||r==='services'){
 const a=db[r==='journal'?'articles':'services'].find(x=>x.slug===s);
 if(a)return heading(a.category||'Service',a.title,a.description)+'<div class="wide">'+img(a.image,a.title,1650,true)+'</div><article>'+(a.body?'<p class="prose">'+esc(a.body)+'</p>':'<h3>What’s included</h3><p>'+esc(a.scope)+'</p><details><summary>Where do we start?</summary><p>Bring a site plan, a few references and a rough budget to the first conversation.</p></details>')+link('consultation','Book a consultation')+'</article><section><h2>Related work</h2><div class="columns">'+live().slice().sort((x,y)=>Number(y.images.includes(a.image))-Number(x.images.includes(a.image))).slice(0,3).map(x=>card(x)).join('')+'</div></section>'
 }
 if(r==='privacy')return heading('Privacy','Your data','This demonstration stores only sample records, project preferences and simulated booking times in this browser. Contact fields are discarded. Reset demo data in the dashboard to clear changes. Photography and fonts load from Unsplash and Google Fonts.');
 if(r==='contact'||r==='consultation')return formPage(r);
 if(r==='admin')return dashboard();
 return heading('404','Page not found')+'<section>'+link('','Return home')+'</section>'
}

const field=(label,key,value='',type='text')=>'<label>'+esc(label)+(type==='textarea'?'<textarea required name="'+key+'">'+esc(value)+'</textarea>':'<input required type="'+type+'" name="'+key+'" value="'+esc(value)+'">')+'</label>';
const select=(label,key,arr,value)=>'<label>'+label+'<select required name="'+key+'">'+options(arr,value)+'</select></label>';
const today=()=>new Date(Date.now()+19800000).toISOString().slice(0,10);
function slots(date){
 const available=db.hours.split(',').map(s=>s.trim()).filter(t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t)&&Date.parse(date+'T'+t+':00+05:30')>Date.now()&&!db.blocked.includes(date)&&!db.bookings.some(b=>b.date===date&&b.time===t));
 return available.length?select('Available times (IST)','time',[...new Set(available)]):'<p>No times available. Choose a different day.</p>'
}
function formPage(r){
 let book=r==='consultation',d=new Date(Date.now()+105000000).toISOString().slice(0,10);
 return heading('Studio demo',book?'Book a consultation':'Start a project','Please use sample details. This demo does not send messages or create real appointments.')+'<section class="form"><form id="request">'+(book?'<label>Day<input required type="date" min="'+today()+'" name="date" value="'+d+'"></label><div id="slots">'+slots(d)+'</div>'+select('Meeting','type',['Video call','Studio visit']):'<div id="brief">'+select('Project type','type',db.services.map(x=>x.title))+field('City','city')+'<label>Area in square feet<input required type="number" min="1" name="area"></label>'+select('Budget','budget',['Undecided','Under ₹10 lakh','₹10–25 lakh','₹25–50 lakh','₹50 lakh–1 crore','Above ₹1 crore'])+'<button class="btn" type="button" data-do="continue">Continue</button></div>')+'<div id="contactFields" '+(book?'':'hidden')+'>'+field('Name','name')+field('Email','email','','email')+field('Phone','phone','','tel')+'<label><input style="width:auto" type="checkbox" required> I understand this is a simulation.</label><div class="flex">'+(book?'':'<button type="button" data-do="back">Back</button>')+'<button class="btn">Confirm demo '+(book?'booking':'enquiry')+'</button></div></div></form><div id="result" role="status"></div></section>'
}
let edit=-1;
const statuses=['New','Contacted','Qualified','Proposal sent','Won','Lost'];
function dashboard(){
 const area=tab.toLowerCase(),data=db[area];
 let content='';
 if(tab==='Overview')content='<div class="columns">'+['Projects','Leads','Bookings'].map(k=>'<div class="admin"><h2>'+db[k.toLowerCase()].length+'</h2>'+k+'</div>').join('')+'</div><h3>Enquiry pipeline</h3>'+statuses.map(s=>'<p>'+s+' &nbsp; '+db.leads.filter(x=>x.status===s).length+'</p><progress style="width:100%" value="'+db.leads.filter(x=>x.status===s).length+'" max="'+(db.leads.length||1)+'"></progress>').join('')+'<p>'+btn('Reset demo data','reset','line')+'</p>';
 else if(tab==='Settings')content='<form id="settings">'+field('Studio location','location',db.location)+field('Daily consultation times (IST, HH:MM separated by commas)','hours',db.hours)+'<label>Blocked dates (YYYY-MM-DD separated by commas)<input name="blocked" value="'+esc(db.blocked)+'"></label><button class="btn">Save settings</button></form>';
 else if(tab==='Media')content='<div class="columns">'+photos.slice(0,16).map((_,i)=>'<figure><div class="crop">'+img(i,'Reference image '+i)+'</div>Photo '+i+'</figure>').join('')+'</div>';
 else if(tab==='Leads'||tab==='Bookings')content=data.map((x,i)=>'<div class="admin">'+esc(x.id+' / '+x.type)+(x.status?select('Stage','stage'+i,statuses,x.status):'<p>'+esc(x.date+' '+x.time+' IST')+'</p>'+btn('Reschedule','reschedule:'+i)+btn('Cancel booking','remove:'+i))+'</div>').join('')||'<p>No bookings yet.</p>'+link('consultation','Try a booking');
 else if(edit===-1)content=btn('Add entry','edit:new','btn')+data.map((x,i)=>'<div class="admin"><h3>'+esc(x.title)+'</h3><p>'+esc(x.slug)+(x.published===false?' · Draft':'')+'</p>'+btn('Edit','edit:'+i)+(area==='projects'?btn(x.published?'Unpublish':'Publish','toggle:'+i):'')+btn('Delete','remove:'+i)+'</div>').join('');
 else{
 const x=data[edit]||seed[area][0];
 content='<form id="editor">'+Object.keys(x).filter(k=>k!=='published').map(k=>k==='image'?select('Photo','image',photos.slice(0,16).map((_,i)=>String(i)),String(x.image)):field(k==='images'?'Photo IDs (0–15, comma separated)':k,k,edit==='new'&&k!=='images'?'':x[k],['body','approach','description'].includes(k)?'textarea':'text')).join('')+'<div class="flex"><button class="btn">Save entry</button><button type="button" data-do="tab:'+tab+'">Cancel</button></div></form>'
 }
 return heading('Local sandbox','Studio dashboard','Sample data only. Changes are saved on this device and never published to other visitors.')+'<section><div class="filters">'+['Overview','Projects','Services','Articles','Leads','Bookings','Media','Settings'].map(t=>btn(t,'tab:'+t,t===tab?'active':'')).join('')+'</div><p role="status" id="status"></p>'+content+'</section>'
}
function refresh(msg=''){save();main.innerHTML=page();if($('#status'))$('#status').textContent=msg}
let rescheduling=null;
main.onsubmit=e=>{
 e.preventDefault();const form=e.target,d=Object.fromEntries(new FormData(form)),area=tab.toLowerCase();
 if(form.id==='request'){
 const id='AU-'+Date.now().toString(36).toUpperCase();
 if(d.date){
 db=JSON.parse(localStorage.getItem('aurel-v1')||'null')||db;
 if(!d.time||!slots(d.date).includes('>'+d.time+'<')){$('#result').textContent='Select another available time.';$('#slots').innerHTML=slots(d.date);return}
 if(rescheduling)db.bookings=db.bookings.filter(b=>b.id!==rescheduling);
 db.bookings.push({id,date:d.date,time:d.time,type:d.type});rescheduling=null
 }else db.leads.push({id,type:d.type,status:'New'});
 save();form.remove();$('#result').innerHTML='<h3>Demo '+(d.date?'booking':'enquiry')+' saved</h3><p>'+id+' · '+esc(d.date?d.date+' at '+d.time+' IST':d.type)+'</p>'+link(d.date?'admin':'consultation',d.date?'Manage in demo dashboard':'Book a consultation');return
 }
 if(form.id==='settings'){if(!d.hours.split(',').every(v=>/^([01]\d|2[0-3]):[0-5]\d$/.test(v.trim())))return alert('Use HH:MM times');Object.assign(db,d)}
 if(form.id==='editor'){
 const data=db[area];
 if(!/^[a-z0-9-]+$/.test(d.slug)||data.some((x,i)=>x.slug===d.slug&&i!==edit))return alert('Use a unique lowercase slug with letters, digits and hyphens.');
 if(d.images){d.images=d.images.split(',').map(Number);if(!d.images.every(i=>Number.isInteger(i)&&i>=0&&i<16))return alert('Choose photo IDs from 0 to 15.');d.published=data[edit]?.published??true}
 if(d.image)d.image=Number(d.image);
 if(edit==='new')data.push(d);else data[edit]=d;edit=-1
 }
 refresh('Saved locally')
};
main.onchange=e=>{
 const t=e.target;
 if(t.id==='city'){city=t.value;$('#gallery').innerHTML=gallery()}
 if(t.name==='date')$('#slots').innerHTML=slots(t.value);
 if(t.name?.startsWith('stage')){db.leads[Number(t.name.slice(5))].status=t.value;save()}
};
main.oninput=e=>{if(e.target.type==='range')e.target.parentElement.style.setProperty('--pos',e.target.value+'%')};
main.addEventListener('toggle',e=>{if(e.target.open&&e.target.dataset.img)e.target.closest('.split').querySelector('img').src='https://images.unsplash.com/photo-'+photos[e.target.dataset.img]+'?w=1100&auto=format'},true);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(!b)return;
 const [a,...args]=b.dataset.do.split(':'),v=args.join(':'),i=Number(v),data=db[tab.toLowerCase()];
 if(a==='next'||a==='prev'||a==='play'){if(a==='play')paused=!paused;advance(a==='prev'?-1:a==='next'?1:0);$('.hero [data-do="'+a+'"]').focus({preventScroll:true})}
 if(a==='rail'||a==='backrail')$('.rail').scrollBy({left:(a==='rail'?1:-1)*$('.rail a').offsetWidth,behavior:reduced?'instant':'smooth'});
 if(a==='spot'){document.querySelectorAll('.scene button').forEach(x=>x.classList.toggle('active',x===b));$('#material').textContent=['Timber brings warmth to the room’s edges and softens wear over time.','Woven upholstery absorbs sound and breaks up the hard surfaces.','Layered light makes the seating area useful from morning to evening.'][i]}
 if(a==='zoom')zoom(i);
 if(a==='close')viewer.close();
 if(['filter','clear','layout'].includes(a)){if(a==='filter')cat=v;if(a==='clear')cat=city='All';if(a==='layout')list=!list;$('#gallery').innerHTML=gallery()}
 if(a==='continue'||a==='back'){
 if(a==='continue'&&[...$('#brief').querySelectorAll('input')].some(x=>!x.reportValidity()))return;
 $('#brief').hidden=a==='continue';$('#contactFields').hidden=a==='back'
 }
 if(a==='tab'){tab=v;edit=-1;refresh()}
 if(a==='edit'){edit=v==='new'?v:i;refresh()}
 if(a==='toggle'){if(data[i].published&&live().length===1)return alert('Keep one published project.');data[i].published=!data[i].published;refresh()}
 if(a==='remove'){if(tab==='Projects'&&data[i].published&&live().length===1)return alert('Keep one published project.');if(tab==='Services'&&data.length===1)return alert('Keep one service.');if(confirm('Remove this demo entry?')){data.splice(i,1);refresh()}}
 if(a==='reschedule'){rescheduling=data[i].id;location.hash='/consultation'}
 if(a==='reset'&&confirm('Reset all local edits and bookings?')){db=structuredClone(seed);refresh()}
});
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.querySelector('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
function render(){
 clearTimeout(timer);menu(false);viewer.close();slide=0;edit=-1;
 if(route()[0]!=='consultation')rescheduling=null;
 document.body.classList.toggle('home',!route()[0]);main.innerHTML=page();
 if($('.hero'))hero();
 document.title='Aurel — '+(route()[0]?$('h1').textContent:'Architecture & Interiors');
 window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});
 const obs=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.add('visible');obs.unobserve(x.target)}}));document.querySelectorAll('.drawing').forEach(x=>obs.observe(x));
}
window.addEventListener('hashchange',render);render();
