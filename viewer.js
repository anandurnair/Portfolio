import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
export function mount(el,p,tint){
const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
renderer.toneMapping=T.ACESFilmicToneMapping;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,40),group=new T.Group();
scene.add(group);camera.position.z=8;
function texture(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
const env=texture(1024,512,(g,w,h)=>{
 g.fillStyle='#1d0a10';g.fillRect(0,0,w,h);
 for(const [x,y,a,b,col] of [[10,120,240,210,'#f54a65'],[280,68,35,350,'white'],[402,80,180,180,'#826064'],[642,90,20,310,'white'],[716,0,108,270,'#ffdeda'],[980,150,30,180,'#ff6480'],[0,0,1024,42,'#fff']]){g.fillStyle=col;g.fillRect(x,y,a,b)}
});
env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;
const silver=new T.MeshStandardMaterial({color:0xffe5d9,metalness:1,roughness:.18,envMapIntensity:2});
const black=new T.MeshStandardMaterial({color:0x181316,roughness:.46});
const glass=new T.MeshPhysicalMaterial({color:tint,metalness:.19,roughness:.22,clearcoat:1,clearcoatRoughness:.08});
const jar=p.id>=4&&p.id!==8,drop=p.cat==='Serum',r=jar?1.24:.78,h=jar?1.15:drop?2:2.62;
function shape(points,m){
 const geo=new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),96);
 const part=new T.Mesh(geo,m);group.add(part)
}
function cylinder(w,y,d,m){shape([[0,y],[w-.06,y],[w,y+.035],[w,y+d-.035],[w-.04,y+d],[0,y+d]],m)}
shape([[0,0],[r-.08,0],[r,.09],[r,h-.11],[r-.03,h-.04],[r-.1,h],[0,h]],glass);
cylinder(drop ? .54:r-.02,h,drop ? .63:jar ? .52:.85,silver);
if(drop)shape([[0,h+.63],[.29,h+.63],[.24,h+.76],[.23,h+1.29],[.18,h+1.4],[.1,h+1.46],[0,h+1.48]],black);
group.position.y=-(h+(drop?1.48:jar ? .52:.85))/2;
const label=texture(1024,1024,(g,w,h)=>{
 g.textAlign='center';g.fillStyle='#fff5e6';g.font='166px Georgia';g.fillText('LUMÉ',512,400);g.font='64px Georgia';g.fillText(p.name,512,650);g.font='38px Arial';g.fillText(p.size+' ML',512,805)
});
const decal=new T.Mesh(new T.CylinderGeometry(r+.004,r+.004,h*.95,72,1,true,-1.05,2.1),new T.MeshBasicMaterial({map:label,transparent:true,depthWrite:false,toneMapped:false}));
decal.position.y=h/2;group.add(decal);
function light(c,x,y,z,k){let l=new T.DirectionalLight(c,k);l.position.set(x,y,z);scene.add(l)}
light(0xffe8db,-3,3,5,2.4);light(0xff1133,4,0,-1,5);
const draw=()=>renderer.render(scene,camera);
function resize(){const w=el.clientWidth,h=el.clientHeight;if(!h||!w)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=Math.max(7.9,(jar?5.6:4)/camera.aspect);camera.updateProjectionMatrix();draw()}
group.rotation.x=.09;
resize();el.replaceChildren(renderer.domElement);el.tabIndex=0;el.setAttribute('aria-label','Drag or use left and right arrow keys to turn product');
let x;const c=renderer.domElement;c.onpointerdown=e=>{x=e.clientX;c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId)){group.rotation.y+=(e.clientX-x)*.015;x=e.clientX;draw()}};
el.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();group.rotation.y+=e.key==='ArrowLeft'?-.32:.32;draw()}};
const obs=new ResizeObserver(resize);obs.observe(el);
return {reset(){group.rotation.y=0;draw()},destroy(){obs.disconnect();group.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});label.dispose();env.dispose();renderer.dispose()}}
}