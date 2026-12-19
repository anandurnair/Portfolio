'use strict';
let canvas,draw,t=0,ax=0,ay=0;
  const {sin,cos,PI}=Math,turn=PI*2;

  const normal=a=>a.map(x=>x/Math.hypot(...a));
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  function center(u){return [sin(u)+2*sin(2*u),cos(u)-2*cos(2*u),-1.15*sin(3*u)]}
  function mesh(){
    const data=[],index=[],rows=240,cols=48;
    for(let r=0;r<=rows;r++){
      const u=r*turn/rows,p=center(u);
      const tangent=normal([cos(u)+4*cos(2*u),-sin(u)+4*sin(2*u),-3.45*cos(3*u)]);
      const a=normal(cross(tangent,[0,0,1])),b=cross(tangent,a);
      for(let s=0;s<=cols;s++){
        const v=s*turn/cols+.42*sin(3*u)+u;
        const n=a.map((x,j)=>x*cos(v)+b[j]*sin(v));
        const radius=.697+.045*cos(u*5);
        data.push(...p.map((x,j)=>x+radius*n[j]),...n,r/rows,s/cols);
        if(r<rows&&s<cols){
          const k=r*(cols+1)+s;
          index.push(k,k+1,k+cols+1,k+cols+1,k+1,k+cols+2);
        }
      }
    }
    return [new Float32Array(data),new Uint16Array(index)];
  }
  function gpu(gl){
    const program=gl.createProgram();
    function shader(type,src){
      const sh=gl.createShader(type);
      gl.shaderSource(sh,src);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
      gl.attachShader(program,sh);
    }
    shader(gl.VERTEX_SHADER,`
      attribute vec3 pos,norm;
      attribute vec2 uv;
      uniform vec3 angle;
      varying vec3 N,P;
      varying vec2 U;
      mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      vec3 turnPoint(vec3 p){
        p.yz=rot(angle.x)*p.yz;
        p.xz=rot(angle.y)*p.xz;
        p.xy=rot(angle.z)*p.xy;
        return p;
      }
      void main(){
        P=turnPoint(pos);
        N=turnPoint(norm);
        U=uv;
        gl_Position=vec4(P.xy*.236,-P.z*.19,1.);
      }
    `);
    shader(gl.FRAGMENT_SHADER,`
      precision highp float;
      varying vec3 N,P;
      varying vec2 U;
      uniform float progress;
      float line(float v,float width){
        return 1.-smoothstep(0.,width,abs(fract(v+.5)-.5));
      }
      void main(){
        vec3 n=normalize(N);
        float z=clamp(n.z,0.,1.);
        float edge=pow(1.-z,2.35);
        float key=max(dot(n,normalize(vec3(-.55,.81,.34))),0.);
        float fill=max(dot(n,normalize(vec3(.7,-.5,.25))),0.);
        float bright=pow(key,4.)+.39*pow(fill,3.);
        float curl=sin(U.x*18.84955+progress*.52+U.y*6.28318);
        float deep=smoothstep(-1.9,1.6,P.z);
        float light=.28+deep*.8;
        float sweep=.5+.5*cos(U.x*12.56637+U.y*6.28318-progress*.7);
        vec3 color=mix(vec3(.02,.58,.74), vec3(.10,1.,.68),sweep);
        float a=line(U.y*48.+curl*.66,.23);
        float b=line(U.x*174.,.21);
        float c=line(U.y*12.+curl*.165,.058);
        float intensity=.045+(.24+.61*bright)*a+(.115+.34*bright)*b+.54*a*b+.14*c;
        intensity+=.52*bright+.87*edge;
        vec3 rgb=color*intensity*light+vec3(.015,.07,.078)*(.35+deep);
        rgb+=vec3(.53,.93,.88)*(pow(key,18.)*.62+edge*.49+(.55*bright+.12)*a*b)*light;
        gl_FragColor=vec4(rgb,1.);
      }
    `);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const [verts,ind]=mesh();
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,verts,gl.STATIC_DRAW);
    for(const [name,n,off] of [['pos',3,0],['norm',3,12],['uv',2,24]]){
      const id=gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(id);
      gl.vertexAttribPointer(id,n,gl.FLOAT,false,32,off);
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ind,gl.STATIC_DRAW);
    gl.enable(gl.DEPTH_TEST);
    const angle=gl.getUniformLocation(program,'angle'),progress=gl.getUniformLocation(program,'progress');
    return (x,y,z)=>{
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform3f(angle,x,y,z);
      gl.uniform1f(progress,t);
      gl.drawElements(gl.TRIANGLES,ind.length,gl.UNSIGNED_SHORT,0);
    };
  }

self.onmessage=({data:{size,dt,x,y}})=>{
  if(!canvas){
    canvas=new OffscreenCanvas(size,size);
    const gl=canvas.getContext('webgl',{alpha:true,antialias:false,failIfMajorPerformanceCaveat:true});
    if(!gl){postMessage(null);return}
    canvas.addEventListener('webglcontextlost',()=>postMessage(null));
    draw=gpu(gl);
  }
  t+=dt;
  ax+=(x-ax)*.09;
  ay+=(y-ay)*.09;
  draw(.27+.22*sin(t*.38)+ay,-.19+.35*sin(t*.31)+ax,.33+t*.09);
  const frame=canvas.transferToImageBitmap();
  postMessage(frame,[frame]);
};
