'use strict';
const initial=[
['Cloud Rinse','Cleanser','Gel',200,890,'Fresh','Glycerin','A light gel that rinses away with water. Massage on damp skin, then rinse.'],
['Soft Current','Cleanser','Milk',120,990,'Cushioned','Squalane','A creamy milk for a softer cleanse. Spread over damp skin, then rinse.'],
['Dew Veil','Serum','Gel',30,1490,'Dewy','Glycerin','A water-light layer with a dewy finish. Press a few drops onto clean skin before your cream.'],
['Pearl Drop','Serum','Milk',30,1590,'Cushioned','Squalane','A satin serum with a milky slip. Apply a thin layer before moisturiser.'],
['Air Cushion','Moisturiser','Gel',50,1290,'Fresh','Glycerin','A clear gel cream with a fresh finish. Smooth a small amount over face and neck.'],
['Velvet Seal','Moisturiser','Cream',50,1690,'Cushioned','Shea butter','A richer final layer. Warm between your fingertips and press into skin.'],
['Quiet Night','Mask','Cream',60,1390,'Dewy','Shea butter','A creamy evening mask. Apply after cleansing and rinse before moisturising.'],
['Petal Balm','Lip care','Cream',12,590,'Cushioned','Shea butter','A pocket-sized balm. Tap a little over the lips.'],
['Dew Veil','Serum','Gel',15,850,'Dewy','Glycerin','The travel size of our lightweight serum. Press a few drops onto clean skin before moisturiser.']
].map(([name,cat,texture,size,price,finish,ingredient,copy],id)=>({id,name,cat,texture,size,price,finish,ingredient,copy,stock:id===6?0:id===8?2:12}));
const $=q=>document.querySelector(q),main=$('main'),panel=$('#panel'),key='lume-demo-v1',fresh=()=>({items:initial.map(p=>({...p})),saved:[],cart:{},orders:[]});
let db=fresh();try{db=JSON.parse(localStorage.getItem(key))||db}catch{}
const get=i=>db.items[i],esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),money=n=>'₹'+n.toLocaleString('en-IN');
const lines=()=>Object.entries(db.cart).map(([id,n])=>({...get(id),n})),sum=arr=>arr.reduce((s,p)=>s+p.price*(p.n||1),0),shipping=n=>n>0&&n<1999?99:0;
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{}count()}
function count(){$('#count').textContent=lines().reduce((a,x)=>a+x.n,0)}
const button=(a,s,c='line',off=false)=>'<button class="'+c+'" data-a="'+esc(a)+'" '+(off?'disabled':'')+'>'+s+'</button>',link=(a,s,c='line')=>'<a class="'+c+'" href="#/'+esc(a)+'">'+s+'</a>';
const total=n=>'<div class="pair total"><strong>Total</strong><strong>'+money(n)+'</strong></div>';
function add(ids){
 if(!ids.length||ids.some(id=>!get(id)||(db.cart[id]||0)>=get(id).stock))return false;
 ids.forEach(id=>db.cart[id]=(db.cart[id]||0)+1);save();return true
}
function recommend([steps,texture,finish,time,budget]){
 const candidates=cat=>db.items.filter(x=>x.stock&&x.cat===cat);
 const score=arr=>arr.reduce((s,p)=>s+(p.texture===texture?3:0)+(p.finish===finish?2:0),0);
 let sets=[];
 for(let a of candidates('Cleanser'))for(let b of candidates('Moisturiser'))for(let c of [null,...(steps==='Three'?candidates('Serum'):[])]){
 let group=c?[a,c,b]:[a,b];if(sum(group)<=budget)sets.push(group)
 }
 return (sets.sort((a,b)=>b.length-a.length||score(b)-score(a)||sum(a)-sum(b))[0]||[]).map(x=>x.id)
}

const colors=['#953848','#ad6b54','#ae0a26','#95425a','#88263f','#562347','#54385e','#b04e4b','#ae0a26'];
let uid=0;
function art(p,shelf=false){
 const i='p'+uid++,ser=p.cat==='Serum',jar=p.id>=4&&!ser,w=jar?170:106,x=120-w/2,y=jar?180:ser?119:80,h=274-y;
 return `<svg viewBox="${shelf?'18 0 204 282':'0 0 240 300'}" role="img" aria-label="${p.name} ${p.size} ml"><defs>
 <linearGradient id="${i}"><stop stop-color="#18050b"/><stop offset=".06" stop-color="${colors[p.id]}"/><stop offset=".1" stop-color="#ffe0dc"/><stop offset=".13" stop-color="${colors[p.id]}"/><stop offset=".29" stop-color="#410613"/><stop offset=".63" stop-color="${colors[p.id]}"/><stop offset=".86" stop-color="#330611"/><stop offset=".96" stop-color="${colors[p.id]}"/><stop offset="1" stop-color="#150509"/></linearGradient>
 <linearGradient id="${i}c"><stop stop-color="#1b161b"/><stop offset=".12" stop-color="#ffe6df"/><stop offset=".27" stop-color="#75585b"/><stop offset=".34" stop-color="#fce0d7"/><stop offset=".39" stop-color="#34252b"/><stop offset=".65" stop-color="#060303"/><stop offset=".85" stop-color="#f5c7bd"/><stop offset="1" stop-color="#4a3835"/></linearGradient>
 <linearGradient id="${i}s" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".24"/><stop offset=".1" stop-opacity="0"/><stop offset=".86" stop-opacity=".5"/><stop offset=".98" stop-color="${colors[p.id]}" stop-opacity=".8"/></linearGradient></defs>
 <ellipse cx="124" cy="274" rx="${w*.61}" ry="7" fill="#060002" opacity=".65"/>
 ${ser?'<rect x="103" y="21" width="34" height="75" rx="17" fill="#130b0c" stroke="#7e5555"/><path d="M108 74V37Q110 24 120 24" fill="none" stroke="#986467"/>':''}
 <rect x="${ser?87:x+2}" y="${ser?73:jar?135:21}" width="${ser?66:w-4}" height="${ser?51:jar?49:63}" rx="5" fill="url(#${i}c)"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="url(#${i})" stroke="#ab6062"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="url(#${i}s)"/>
 <g fill="#ffefe2" text-anchor="middle" font-family="Georgia,serif"><text x="120" y="${jar?214:ser?182:154}" font-size="${jar?25:21}" letter-spacing="1">LUMÉ</text>
 <text x="120" y="${jar?237:222}" font-size="10" letter-spacing=".8">${p.name}</text><text x="120" y="254" font-family="Arial" font-size="6" letter-spacing="1.5">${p.size} ML</text></g></svg>`
}
const unique=()=>db.items.filter(p=>p.id!==8);
function cards(arr){return arr.length?'<div class="grid">'+arr.map(p=>`<div class="tile">
<a class="pack" href="#/product/${p.id}">${art(p)}</a>
<button class="heart" aria-label="Save ${p.name}" aria-pressed="${db.saved.includes(p.id)}" data-a="save:${p.id}">${db.saved.includes(p.id)?'♥':'♡'}</button>
<a href="#/product/${p.id}"><h3>${p.name}</h3></a><p>${p.cat} · ${p.size} ml</p><div class="pair"><span>${money(p.price)}</span>${p.name==='Dew Veil'?link('product/'+p.id,'Sizes'):button('add:'+p.id,p.stock?'Add to bag':'Sold out','line',!p.stock)}</div></div>`).join('')+'</div>':`<p>No products here yet.</p>${link('shop','View all products')}`}
const shelf=ids=>`<div class="shelf">${ids.map(x=>art(get(x),true)).join('')}</div>`;
const swatches=['Gel','Milk','Cream'],tones=['#920d29','#a97168','#763d5e'];
const swatch=(i,title)=>`<div class="swatch" style="--shade:${tones[i]}"><h3>${title}</h3></div>`;
function home(){return `<div class="hero"><div><small>Dew Veil &nbsp; / &nbsp; The serum collection</small><h1>The night<br><i>ritual.</i></h1><p>Light layers, rich textures. Meet Dew Veil and build an evening routine around it.</p><div class="flex">${link('product/2','Shop Dew Veil','btn')}${link('ritual','Build my ritual')}</div></div></div>
<section><div class="pair"><h2>The essentials</h2>${link('shop','Shop all')}</div>${cards([0,2,4,5].map(get))}</section>
<section class="tone two">${shelf([0,2,4])}<div><small>The digital vanity</small><h2>Your shelf,<br><i>your sequence.</i></h2><p>Choose a texture and a budget. We’ll put two or three products in order, from the first rinse to the final layer.</p>${link('ritual','Find my routine','btn')}</div></section>
<section><h2>Shop by texture</h2><div class="three">${swatches.map((t,i)=>`<a href="#/shop?texture=${t}">${swatch(i,t)}<p>${['Water-light layers','A soft satin slip','A rich, cushioned finish'][i]} · ${unique().filter(p=>p.texture===t).length} products</p></a>`).join('')}</div></section>
<section class="tone two"><div><small>Ingredient index</small><h2>Inside the bottle</h2>${ingredients.map((x,i)=>`<details name="ingredient"><summary>${x[0]}</summary><p>${x[1]}</p>${link('ingredients/'+i,'Discover the formulas')}</details>`).join('')}</div><img class="thumb" alt="Dew Veil glass bottle in red studio lighting" src="/campaign.png"></section>`}
const ingredients=[['Glycerin','A humectant that attracts water. It gives the gel collection its characteristic slip.'],['Squalane','A lightweight emollient used to create a smooth, silky feel in our milk textures.'],['Shea butter','A rich plant butter chosen for the dense, cushioned texture of the creams.']];
const stories=[['Finding your texture','Try one texture at a time. A gel feels light and spreads quickly. Milk has a soft glide, while a cream leaves a more noticeable layer. Choose the finish you enjoy, then compare sizes and how each layer sits under the next.'],['An evening in two steps','Start with a gentle rinse. Pat your face dry and follow with a small amount of moisturiser. If you prefer an extra layer, introduce a serum between those two steps.'],['Reading the label','The product name tells a story. The ingredients list, pack size and usage instructions tell you how to compare two formulas. Check the complete list on a real product before use. LUMÉ lists illustrative ingredients only.']];
function editorial(r,i){
 const arr=r==='journal'?stories:ingredients,entry=arr[i];
 return `<section><small>${r}</small><h1>${entry?entry[0]:r==='journal'?'Field notes':'Ingredient library'}</h1>${entry?`<p>${entry[1]}</p>${link(r,'View all')}<h3 style="margin-top:50px">Explore the collection</h3>${cards(r==='journal'?unique().slice(0,4):unique().filter(p=>p.ingredient===entry[0]))}`:`<div class="three">${arr.map(([title,desc],n)=>`<a href="#/${r}/${n}">${swatch(n,'')}<h3 style="margin-top:18px">${title}</h3><p>${desc.slice(0,65)}…</p></a>`).join('')}</div>`}</section>`
}
const options=(name,arr,v)=>`<select aria-label="${name}" name="${name}">${arr.map(x=>`<option ${v===x?'selected':''}>${esc(x)}</option>`).join('')}</select>`;
function shop(q){return `<section><h1>The collection</h1><form class="flex filters" id="filters"><input type="search" name="q" placeholder="Search products or ingredients" aria-label="Search" value="${esc(q.get('q')||'')}">${options('texture',['Texture',...swatches],q.get('texture'))}${options('category',['Category',...new Set(initial.map(p=>p.cat))],q.get('category'))}${options('sort',['Featured','Price low','Price high','Name'],q.get('sort'))}${options('budget',['All prices','Under ₹1,000','Under ₹1,500'],q.get('budget'))}<label style="display:flex"><input type="checkbox" name="stock" ${q.has('stock')?'checked':''}>In stock</label>${button('clear','Reset')}</form><div id="results"></div></section>`}
function filter(){
 const q=new URLSearchParams(new FormData($('#filters'))),v=k=>q.get(k);
 history.replaceState(null,'','#/shop?'+q);
 let arr=db.items.filter(p=>[p.name,p.texture,p.cat,p.ingredient].join(' ').toLowerCase().includes(v('q').trim().toLowerCase())&&(v('texture')==='Texture'||v('texture')===p.texture)&&(v('category')==='Category'||v('category')===p.cat)&&(!v('stock')||p.stock)&&(p.price<({'Under ₹1,000':1000,'Under ₹1,500':1500}[v('budget')]||Infinity)));
 if(v('sort')==='Name')arr.sort((a,b)=>a.name.localeCompare(b.name));
 if(v('sort').startsWith('Price'))arr.sort((a,b)=>(a.price-b.price)*(v('sort')==='Price low'?1:-1));
 arr=arr.filter((p,i)=>arr.findIndex(x=>x.name===p.name)===i);
 $('#results').innerHTML=`<small>${arr.length} products</small>`+cards(arr)
}
function product(p){return `<section class="two"><div><div class="pack" id="stage">${art(p)}</div><div class="flex" style="margin-top:14px">${button('rotate:'+p.id,'Rotate in 3D')}${button('zoom:'+p.id,'Enlarge')}${button('reset3d:'+p.id,'Reset view')}</div></div>
<div><small>${p.cat} / ${p.texture}</small><h1>${p.name}</h1><h3>${money(p.price)}</h3><p>${esc(p.copy)}</p><div class="chips">${db.items.filter(x=>p.name===x.name).map(x=>link('product/'+x.id,x.size+' ml',x.id===p.id?'btn':'outline')).join('')}</div>
<p>${p.stock>3?'In stock':p.stock?'Only '+p.stock+' left':'Out of stock'}</p>
<div class="flex buy">${button('add:'+p.id,p.stock?'Add to bag':'Sold out','btn',!p.stock)}${button('save:'+p.id,db.saved.includes(p.id)?'Unsave':'Save','outline')}</div>
<p>${link('ritual','Build my ritual')}</p>
<details><summary>Texture &amp; finish</summary><p>${p.texture} · ${p.finish}</p></details>
<details><summary>Featured ingredient</summary>${link('ingredients/'+ingredients.findIndex(a=>a[0]===p.ingredient),p.ingredient)}<p>Illustrative ingredient only. This is a concept product.</p></details>
<details><summary>Delivery &amp; returns</summary><p>Demo checkout only. No charge or delivery. Shipping estimates are free at ₹1,999 and ₹99 below.</p></details></div></section>
<section class="tone"><h2>Pairs well with</h2>${cards(unique().filter(x=>x.cat!==p.cat&&x.stock).slice(0,4))}</section>`}

const prompts=[['How many steps?','Two','Three'],['Which texture?','Gel','Milk','Cream','Any'],['Pick a finish','Fresh','Dewy','Cushioned','Any'],['When is your ritual?','Morning','Evening','Both'],['Your budget','2500','4000','Flexible']];
let answers=['Three','Any','Any','Evening',Infinity],step=0,chosen=[],reason='',lastRemoved=null;
function ritual(){
 const q=prompts[step];
 if(q)return `<section class="two">${shelf([0,2,4])}<div><small>Ritual finder · ${step+1} / 5</small><h2>${q[0]}</h2><div class="chips">${q.slice(1).map(v=>button('answer:'+v,Number(v)?money(+v):v,'outline'+(String(answers[step])===v?' active':''))).join('')}</div><div class="flex">${step?button('prior','Back'):''}${button('skip','Skip')}${link('shop','Shop instead')}</div></div></section>`;
 if(!chosen.length)return `<section class="page"><h1>No complete set fits.</h1><p>Try another budget or see individual products.</p><div class="flex">${button('start','Try again')}${link('shop','Shop')}</div></section>`;
 const products=chosen.map(get),price=sum(products);
 return `<section class="two"><div>${shelf(chosen)}<small>Cleanse · ${chosen.length===3?'Layer · ':''}Moisturise</small></div><div><small>Your digital vanity</small><h2>${answers[3]==='Both'?'Everyday':answers[3]} ritual</h2><p>${reason}</p>${products.map(p=>`<div class="pair row"><div><strong>${p.name}</strong> · ${p.size} ml<br>${p.texture} · ${p.finish} · ${money(p.price)}</div><div class="flex">${button('swap:'+p.id,'Swap')}${p.cat==='Serum'?button('drop','Remove'):''}</div></div>`).join('')}${chosen.length===2?button('swap:2','Add a serum'):''}${total(price)}${price>answers[4]?'<p>This edit exceeds your chosen budget.</p>':''}<div class="flex">${button('set','Add ritual to bag','btn')}${button('start','Start over')}</div><div class="flex">${button('share','Share link')}${button('card','Download card')}</div></div></section>`
}
function showSet(){
 step=5;chosen=recommend(answers);reason=chosen.length===2&&answers[0]==='Three'?'A three-step set is unavailable within this budget. Here’s a two-step option.':'Selected by texture, finish, availability and budget. Adjust each step below.';
 replaceSet()
}
function replaceSet(){history.replaceState(null,'','#/ritual?set='+chosen.join(',')+'&time='+answers[3]);redraw()}
function cardFile(){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="850" height="1080"><rect width="850" height="1080" fill="#280810"/><g fill="#fff0df" font-family="Georgia"><text x="65" y="125" font-size="70">LUMÉ</text><text x="65" y="240" font-size="38">${answers[3]} ritual</text>${chosen.map((id,i)=>`<text x="65" y="${390+i*165}" font-size="25">${i+1}. ${get(id).cat}</text><text x="65" y="${452+i*165}" font-size="45">${get(id).name} / ${get(id).size} ml</text>`).join('')}<text x="65" y="990" font-size="24">LUMÉ concept collection</text></g></svg>`;
 const a=document.createElement('a');a.href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);a.download='Lume-routine.svg';a.click()
}
const bill=arr=>`<div class="pair row"><span>Subtotal</span>${money(sum(arr))}</div><div class="pair row"><span>Delivery</span>${money(shipping(sum(arr)))}</div>${total(sum(arr)+shipping(sum(arr)))}`;
function bag(){
 const arr=lines();return `<h2>Your bag</h2>${lastRemoved?button('undo','Undo removal'):''}${!arr.length?'<p>Your bag is empty.</p>'+link('shop','Shop the collection','btn'):arr.map(p=>`<div class="row"><div class="flex"><div class="pack">${art(p)}</div><div class="grow">${link('product/'+p.id,p.name)} · ${p.size} ml<div class="flex qty">${button('minus:'+p.id,'−','',p.n===1)}${p.n}${button('plus:'+p.id,'+','',p.n>=p.stock)}${money(p.price*p.n)}</div>${p.n>p.stock?'<p>Reduce quantity to '+p.stock+' or remove.</p>':''}${button('remove:'+p.id,'Remove')}</div></div></div>`).join('')+bill(arr)+link('checkout','Review demo order','btn')}<p>${link('shop','Continue shopping')}</p>`
}
let checkoutSignature='';
function review(){const arr=lines();checkoutSignature=JSON.stringify(arr);if(!arr.length||arr.some(p=>p.n>p.stock))return bag();return `<h1>Review your order</h1><p>Simulation only. No payment or shipment.</p>${summary(arr)}${bill(arr)}<label>Demo delivery address${options('address',['Sample home, Bengaluru','Sample office, Hyderabad'],'')}</label><div class="flex">${button('submit','Place demo order','btn')}${link('cart','Edit bag')}</div>`}
const summary=arr=>arr.map(p=>`<div class="pair row"><span>${p.name} ${p.size} ml × ${p.n}</span>${money(p.price*p.n)}</div>`).join('');
function place(){
 const arr=lines();
 if(!arr.length||arr.some(p=>p.n>p.stock)||checkoutSignature!==JSON.stringify(arr))return false;
 const id=Date.now().toString(36).toUpperCase();
 db.orders.unshift({id,arr,address:$('#address')?.value||$('select[name=address]').value,status:'Received'});
 arr.forEach(x=>get(x.id).stock-=x.n);db.cart={};checkoutSignature='';lastRemoved=null;save();location.hash='/order/'+id;return true
}
function receipt(id){const o=db.orders.find(x=>x.id===id);return o?`<small>Demo order ${o.id}</small><h1>Order ${o.status.toLowerCase()}</h1><p>${o.address}. No payment taken. No shipment will be made.</p>${summary(o.arr)}${bill(o.arr)}${link('admin','View demo dashboard')}`:'<p>No matching order in this browser.</p>'}
const phases=['Received','Packed','Dispatched','Delivered'];
function admin(){
 const active=db.orders.filter(o=>o.status!=='Cancelled'),rev=active.reduce((s,o)=>s+sum(o.arr),0);
 return `<small>Local sandbox</small><h1>Studio dashboard</h1><p>Simulated records in this browser only. No customer data or live transactions.</p>
 <div class="editor flex"><div>Orders<h3>${active.length}</h3></div><div>Sales before delivery<h3>${money(rev)}</h3></div><div>Average order<h3>${money(Math.round(rev/(active.length||1)))}</h3></div></div>
 <h3>Orders</h3>${db.orders.map(o=>`<details><summary>${o.id} · ${o.status}</summary>${summary(o.arr)}${bill(o.arr)}<div class="flex">${phases.includes(o.status)&&o.status!=='Delivered'?button('phase:'+o.id,'Mark '+phases[phases.indexOf(o.status)+1]):''}${['Received','Packed'].includes(o.status)?button('cancel:'+o.id,'Cancel & restock'):''}</div></details>`).join('')||'<p>No orders yet. Complete a demo checkout to see one here.</p>'}
 <h3>Inventory</h3><p>Low stock: ${db.items.filter(p=>p.stock<=2).map(p=>p.name+' '+p.size+' ml').join(', ')||'None'}</p>
 ${db.items.map(p=>`<details><summary>${p.name} · ${p.size} ml · ${p.stock} available</summary><form class="editor" data-edit="${p.id}"><div class="flex"><label>Stock<input name="stock" type="number" min="0" max="999" value="${p.stock}" required></label><label>Price in INR<input name="price" type="number" min="1" max="99999" value="${p.price}" required></label></div><label>Description<input name="copy" value="${esc(p.copy)}" required maxlength="300"></label><button class="btn">Save</button></form></details>`).join('')}
 <p>${button('reset','Reset demo data')}</p>`
}
const info={about:['The idea behind LUMÉ','A skincare counter after dark. We built this fictional collection around a simple question: how do you choose between products you cannot touch? Explore the textures, turn a bottle in the light and build a shelf that fits your budget.'],help:['Help & delivery','This is a demonstration. Orders use sample addresses and no money changes hands. Sample delivery costs ₹99 below ₹1,999 and is free from ₹1,999. There are no physical deliveries or returns. To cancel a demo order before dispatch, open the dashboard and select Cancel & restock.'],privacy:['Privacy','This store saves the bag, wishlist, demo orders and sample inventory in this browser. Reset demo data clears them. We do not collect payment or contact details. Fonts and the optional 3D library load from external providers.']};
const wrap=s=>'<section class="page">'+s+'</section>';
function page(r,id,q){
 if(!r)return home();
 if(r==='shop')return shop(q);
 if(r==='product'&&Number.isInteger(+id)&&get(+id))return product(get(+id));
 if(r==='saved')return '<section><h1>Your saved edit</h1>'+cards(db.saved.map(get))+'</section>';
 if(r==='ritual')return ritual();
 if(r==='ingredients'||r==='journal')return editorial(r,/^[0-2]$/.test(id)?id:null);
 if(r==='cart')return wrap(bag());
 if(r==='checkout')return wrap(review());
 if(r==='order')return wrap(receipt(id));
 if(r==='admin')return wrap(admin());
 if(Object.hasOwn(info,r))return wrap('<h1>'+info[r][0]+'</h1><p>'+info[r][1]+'</p>'+link('shop','Explore the shop'));
 return wrap('<h1>Page not found</h1>'+link('shop','Return to shop'))
}

let timeout,dispose=()=>{},resetView=null;
function notify(s){clearTimeout(timeout);$('#toast').textContent=s;timeout=setTimeout(()=>$('#toast').textContent='',2600)}
function openPanel(s){panel.innerHTML='<button class="close" data-a="close" aria-label="Close">×</button>'+s;if(!panel.open)panel.showModal();panel.scrollTop=0}
function navMenu(open){$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>navMenu(!$('nav').classList.contains('open'));
function current(){const [path,q]=location.hash.slice(2).split('?');return [...path.split('/').slice(0,2),new URLSearchParams(q)]}
function redraw(){
 dispose();dispose=()=>{};resetView=null;
 const [path,q]=location.hash.slice(2).split('?'),[r,id]=path.split('/');
 main.innerHTML=page(r,id,new URLSearchParams(q));if(r==='shop')filter();count();
 document.title='LUMÉ — '+($('h1')?.innerText||'The collection')
}
function render(){
 panel.close();navMenu(false);
 const [path,q]=location.hash.slice(2).split('?');
 if(path==='ritual'){
 step=0;reason='';const v=new URLSearchParams(q);
 if(v.has('set')){
 const ids=v.get('set').split(',').filter(Boolean).map(Number),cats=ids.map(i=>get(i)?.cat).join('/');
 if(['Cleanser/Serum/Moisturiser','Cleanser/Moisturiser'].includes(cats)&&ids.every(i=>get(i).stock)){step=5;chosen=ids;answers[3]=['Morning','Evening','Both'].includes(v.get('time'))?v.get('time'):'Evening';answers[4]=Infinity;reason='Shared ritual. Check the current sizes and prices below.'}
 else notify('Some items are unavailable. Choose a new ritual.')
 }}
 redraw();window.scrollTo(0,0);main.focus({preventScroll:true})
}
function updateBag(){save();if(panel.open)openPanel(bag());else redraw()}
document.addEventListener('click',async e=>{
 const anchor=e.target.closest('a');if(anchor){panel.close();navMenu(false);return}
 const b=e.target.closest('[data-a]');if(!b)return;e.preventDefault();
 const [a,v]=b.dataset.a.split(':'),i=Number(v),p=get(i);
 if(a==='close')panel.close();
 if(a==='search'){location.hash='/shop';setTimeout(()=>$('input[type=search]')?.focus(),100)}
 if(a==='clear'){history.replaceState(null,'','#/shop');redraw()}
 if(a==='bag')openPanel(bag());
 if(a==='save'){db.saved=db.saved.includes(i)?db.saved.filter(x=>x!==i):[...db.saved,i];save();redraw();notify(db.saved.includes(i)?'Saved':'Removed from saved')}
 if(a==='add'||a==='set'){
 if(!add(a==='add'?[i]:chosen)){notify('Check stock and quantities already in your bag.');return}
 lastRemoved=null;openPanel(bag())
 }
 if(a==='plus'||a==='minus'){db.cart[i]+=a==='plus'?1:-1;updateBag()}
 if(a==='remove'){lastRemoved=[i,db.cart[i]];delete db.cart[i];updateBag()}
 if(a==='undo'&&lastRemoved){const [id,n]=lastRemoved;if(get(id).stock)db.cart[id]=Math.min(n,get(id).stock);lastRemoved=null;updateBag()}
 if(a==='start'){step=0;history.replaceState(null,'','#/ritual');redraw()}
 if(a==='prior'){step--;redraw()}
 if(a==='answer'||a==='skip'){
 let value=a==='skip'?['Two','Any','Any','Evening',Infinity][step]:v;
 answers[step]=step===4?Number(value)||Infinity:value;
 if(++step===5)showSet();else redraw()
 }
 if(a==='drop'){chosen.splice(1,1);reason='Two essentials.';replaceSet()}
 if(a==='swap')openPanel('<h2>Choose a '+p.cat.toLowerCase()+'</h2>'+db.items.filter(x=>x.cat===p.cat).map(x=>`<p>${button('pick:'+x.id,x.name+' · '+x.size+' ml · '+money(x.price)+(x.stock?'':' · Sold out'),'outline',!x.stock)}</p>`).join(''));
 if(a==='pick'){const n=chosen.findIndex(x=>get(x).cat===p.cat);if(n<0)chosen.splice(1,0,i);else chosen[n]=i;panel.close();reason='Your own selection.';replaceSet()}
 if(a==='share'){try{await navigator.clipboard.writeText(location.href);notify('Ritual link copied')}catch{prompt('Copy ritual link',location.href)}}
 if(a==='card')cardFile();
 if(a==='submit'&&!place()){notify('Please review your bag.');redraw()}
 if(a==='reset'&&confirm('Clear all local orders, edits, saved products and bag?')){db=fresh();lastRemoved=null;save();redraw()}
 if(a==='phase'||a==='cancel'){
 const o=db.orders.find(x=>x.id===v);
 if(a==='phase')o.status=phases[phases.indexOf(o.status)+1];
 else if(['Received','Packed'].includes(o.status)&&confirm('Cancel order and return stock?')){o.status='Cancelled';o.arr.forEach(x=>get(x.id).stock+=x.n)}
 save();redraw()
 }
 if(a==='zoom')openPanel('<h2>'+p.name+'</h2><div class="pack">'+art(p)+'</div>');
 if(a==='reset3d'){if(resetView)resetView();else redraw()}
 if(a==='rotate'){
 if(resetView){resetView();return}
 const stage=$('#stage');b.disabled=true;b.textContent='Loading viewer…';
 try{
 const mod=await import('./viewer.js');
 if(stage.isConnected){let scene=mod.mount(stage,p,colors[i]);dispose=scene.destroy;resetView=scene.reset;b.textContent='Drag to turn';stage.focus()}
 }catch{notify('3D unavailable. Product artwork is still available.');b.textContent='Retry 3D';b.disabled=false}
 }
});
main.oninput=e=>{if(e.target.closest('#filters'))filter()};
main.onsubmit=e=>{e.preventDefault();const f=e.target;if(f.id==='filters'){filter();return}
 const x=Object.fromEntries(new FormData(f));Object.assign(get(+f.dataset.edit),{stock:+x.stock,price:+x.price,copy:x.copy});save();redraw();notify('Saved in this browser')};
window.addEventListener('hashchange',render);
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){db=JSON.parse(e.newValue);render()}});
window.addEventListener('keydown',e=>{if(e.key==='Escape')navMenu(false)});
render()
