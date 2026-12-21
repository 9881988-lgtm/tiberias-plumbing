// WebGL is optional: the same models ship as static WebP renders.
import { WebGLRenderer, Scene, Group, Mesh, OrthographicCamera, ShaderMaterial,
  TorusGeometry, CylinderGeometry, SphereGeometry, Shape, Path, ExtrudeGeometry } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TAU = Math.PI * 2;
function surface(kind) {
  return new ShaderMaterial({
    uniforms:{kind:{value:kind}},
    vertexShader:`
      varying vec3 n; varying vec3 v;
      void main() {
        n = normalMatrix * normal;
        v = (modelViewMatrix*vec4(position,1.)).xyz;
        gl_Position = projectionMatrix*vec4(v,1.);
      }`,
    fragmentShader:`
      varying vec3 n; varying vec3 v; uniform int kind;
      float box(float d,float w,float s){return 1.-smoothstep(w,w+s,abs(d));}
      void main(){
        vec3 N=normalize(n);
        vec3 V=normalize(vec3(-v.xy*.094,1.));
        vec3 R=reflect(-V,N);
        float h=R.y+.24*R.x+.1*sin(R.x*5.)+.09*v.x;
        float sky=smoothstep(-.13,.57,h);
        float edge=pow(1.-max(0.,dot(N,V)),2.);
        float lamp=box(h-.67,.095,.115)+.85*box(h+.6,.03,.12)+.86*box(R.x-.75,.04,.075);
        float strip=box(h+.16,.024,.045)+.66*box(h-.85,.025,.045)+.6*box(R.x+.79,.018,.06);
        float key=.52+.48*dot(N,normalize(vec3(-.38,.75,.55)));
        vec3 col=mix(vec3(.045,.093,.115),vec3(.77,.85,.88),sky);
        col+=.46*box(h+.46,.14,.22)+.22*box(h-.33,.14,.32);
        col+=vec3(.72,.81,.92)*lamp+.65*strip+.33*edge;
        if(kind==1){
          col=mix(vec3(.14,.32,.04),vec3(.85,1.,.16),smoothstep(.02,.86,key));
          col+=vec3(.29,.23,.44)*(.48*lamp+.74*strip+.5*edge);
        }
        if(kind==2)col=vec3(.03,.08,.065)+.14*sky+.12*lamp+.24*strip+.22*edge;
        col*=.86+.14*smoothstep(-13.,-9.,v.z);
        gl_FragColor=vec4(col,1.);
      }`
  });
}

const chrome=surface(0), acid=surface(1), ink=surface(2);
function sculpture(name) {
  const root=new Group();
  const add=(geo,mat,x=0,y=0,z=0)=>{
    const m=new Mesh(geo,mat);
    m.position.set(x,y,z);root.add(m);return m;
  };
  const block=(w,h,d,r,m,...xyz)=>add(new RoundedBoxGeometry(w,h,d,5,r),m,...xyz);
  const rod=(r,len,m,...xyz)=>add(new CylinderGeometry(r,r,len,64),m,...xyz);
  const hoop=(r,t,m,...xyz)=>add(new TorusGeometry(r,t,36,96),m,...xyz);
  const line=(a,b,w,m,z)=>{
    const [x,y]=a,dx=b[0]-x,dy=b[1]-y;
    const bar=block(Math.hypot(dx,dy)+w,w,w,w*.47,m,x+dx/2,y+dy/2,z);
    bar.rotation.z=Math.atan2(dy,dx);return bar;
  };
  const plate=(shape,m,d=.55,b=.09)=>{
    const geo=new ExtrudeGeometry(shape,{steps:1,curveSegments:40,depth:d,bevelThickness:b,bevelSize:b,bevelSegments:9});
    geo.translate(0,0,-d/2);
    return add(geo,m);
  };
  const polygon=points=>{
    const shape=new Shape();
    points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
    return shape;
  };
  const hole=(s,x,y,r)=>{const p=new Path();p.absarc(x,y,r,0,TAU,true);s.holes.push(p);};
  root.rotation.set(.26,-.38,-.14);
  if(name==='stack'||name==='files'){
    root.rotation.set(.46,-.63,-.07);
    for(let i=-1;i<=1;i++){
      const m=block(3.88,.6,3.06,.28,i===0?acid:chrome,0,i*1.03,0);
      if(name==='files')m.rotation.y=i*.24;
      if(name==='stack'){
        block(.92,.15,.07,.035,i===0?ink:acid,-1.05,i*1.03,1.53);
        for(let j=0;j<3;j++)add(new SphereGeometry(.085,18,14),ink,.75+j*.28,i*1.03,1.53);
      }
    }
    if(name==='files')for(let i=0;i<3;i++){
      const bar=block(i===2?1.2:2.55,.07,.18,.032,i===0?acid:ink,0,1.34,i*.5-.55);
      bar.rotation.y=.24;
    }
  } else if(name==='calendar'){
    block(3.8,3.3,.68,.31,chrome);
    block(3.64,1,.33,.16,acid,0,1.1,.32);
    for(let i=-1;i<=1;i++)for(let j=0;j<2;j++)
      block(.75,.63,.28,.135,i===1&&j===1?acid:ink,i*1.05,.05-j*.93,.37);
    for(const s of [-1,1])block(.34,1.06,.44,.16,ink,s*1.05,1.5,.41);
  } else if(name==='voice'||name==='chart'){
    const bars=name==='voice'?[.86,2.05,3.9,2.75,1.39,2.18,.86]:[1.19,2.46,1.96,3.82];
    const spacing=name==='voice'?.697:1.04;
    root.rotation.z=.08;
    bars.forEach((h,i)=>block(spacing*.84,h,.94,.29,i%2?acid:chrome,
      (i-(bars.length-1)/2)*spacing,name==='voice'?0:h/2-1.84,0));
  } else if(name==='chat'){
    block(3.7,2.49,.74,.37,chrome,-.42,.66,-.6);
    block(3.48,2.25,.75,.37,acid,.42,-.38,.46);
    const tail=plate(polygon([[.83,-1.27],[1.61,-1.27],[1.61,-2.03]]),acid,.43);
    tail.position.z=.47;
    for(let i=0;i<3;i++)add(new SphereGeometry(.25,32,24),ink,i*.9-.49,-.36,.83);
  } else if(name==='gear'){
    const pts=[];
    for(let i=0;i<10;i++)for(const [a,r] of [[.02,1.65],[.2,1.65],[.35,2.11],[.75,2.11],[.9,1.65]]){
      const t=(i+a)*TAU/10;pts.push([Math.cos(t)*r,Math.sin(t)*r]);
    }
    const rim=polygon(pts);hole(rim,0,0,1);
    plate(rim,chrome,.82,.084);
    hoop(.88,.285,acid,0,0,.34);
    hoop(.82,.17,ink,0,0,-.21);
  } else if(name==='bell'){
    root.rotation.set(.15,-.2,-.16);
    rod(2.12,.22,ink,0,-1.35);rod(2,.16,acid,0,-1.16);
    hoop(1.91,.16,chrome,0,-1.44).rotation.x=Math.PI/2;
    add(new SphereGeometry(1.89,80,44,0,TAU,0,Math.PI/2),chrome,0,-.81);
    hoop(1.88,.105,acid,0,-.82).rotation.x=Math.PI/2;
    rod(.19,.52,ink,0,1.26);block(1.08,.43,1.08,.21,acid,0,1.65);
  } else if(name==='cross'){
    const s=polygon([[-.57,1.9],[.57,1.9],[.57,.57],[1.9,.57],[1.9,-.57],[.57,-.57],[.57,-1.9],[-.57,-1.9],[-.57,-.57],[-1.9,-.57],[-1.9,.57],[-.57,.57]]);
    plate(s,chrome,.62,.18).position.z=-.42;
    plate(s,acid,.43,.18).position.z=.42;
  } else if(name==='pin'){
    const s=new Shape();
    s.moveTo(0,-2.25);s.bezierCurveTo(-.48,-1.69,-1.69,-.52,-1.69,.48);
    s.absarc(0,.48,1.69,Math.PI,0,true);s.bezierCurveTo(1.69,-.52,.48,-1.69,0,-2.25);
    hole(s,0,.48,.81);plate(s,acid,.74,.13);
    hoop(.72,.22,chrome,0,.48,.35);
  } else if(name==='key'){
    root.rotation.set(.2,-.35,-.76);
    hoop(.86,.394,chrome,-1.27,0,0);
    block(2.84,.6,.62,.18,acid,1.02);
    block(.54,.98,.56,.14,acid,2.17,-.33);
    block(.47,.87,.56,.14,acid,1.28,-.27);
  } else if(name==='book'){
    for(const s of [-1,1]){
      for(let j=0;j<2;j++)block(2.04,3.13-j*.25,.35,.17,j?chrome:acid,s*1.07,0,.31*j).rotation.y=-s*.37;
      for(let j=0;j<3;j++)block(1.25,.105,.1,.049,ink,s*1.08,.61-.51*j,.52).rotation.y=-s*.37;
    }
    rod(.18,3.12,ink,0,0,-.21);
  } else if(name==='plane'){
    const top=polygon([[-2.35,.47],[2.05,1.91],[-.5,-.61]]);
    const wing=polygon([[-.28,-.84],[2.04,1.85],[.63,-2.03]]);
    plate(top,chrome,.37,.13);plate(wing,acid,.43,.12);
  } else if(name==='check'){
    hoop(1.86,.32,chrome);
    line([-1.05,.09],[-.29,-.73],.56,acid,.44);
    line([-.29,-.73],[1.56,1.1],.56,acid,.44);
  } else if(name==='link'){
    for(const s of [-1,1]){
      const m=hoop(1.11,.37,s<0?chrome:acid,s*.87,s*.35);
      m.rotation.y=s*.78;
    }
  } else throw new Error('Unknown sculpture '+name);
  return root;
}

export function mount(canvas,initial,reduced) {
  const screen=canvas.parentElement, reel=screen.parentElement;
  const renderer=new WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
  const scene=new Scene(), camera=new OrthographicCamera(-3,3,3,-3,.1,30);
  camera.position.z=11;
  const pivot=new Group();
  scene.add(pivot);
  let current, frame=0, visible=false, paused=reduced.matches, last=0, t=0, x=0, y=0, toX=0, toY=0;
  function draw(){
    pivot.rotation.set(.1*Math.sin(t*.81)+y*.34,.25*Math.sin(t*.54)+x*.53,.045*Math.sin(t*.76));
    pivot.position.y=.075*Math.sin(t);
    renderer.render(scene,camera);
  }
  function show(name){
    if(current){
      pivot.remove(current);
      current.traverse(m=>m.geometry?.dispose());
    }
    current=sculpture(name);pivot.add(current);draw();
  }
  function resize(){
    const {clientWidth:w,clientHeight:h}=screen;
    if(!w||!h)return;
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
    renderer.setSize(w,h,false);
    const half=2.96*Math.max(1,h/w);
    camera.top=half;camera.bottom=-half;camera.left=-half*w/h;camera.right=half*w/h;
    camera.updateProjectionMatrix();draw();
  }
  function tick(now){
    frame=requestAnimationFrame(tick);
    if(now-last<32)return;
    t+=Math.min(.06,(now-last)/1000);
    last=now;
    x+=(toX-x)*.075;y+=(toY-y)*.075;
    draw();
  }
  function update(){
    cancelAnimationFrame(frame);
    if(visible&&!document.hidden&&!paused)frame=requestAnimationFrame(tick);
  }
  function pause(state){paused=state;update();}
  show(initial);resize();
  new ResizeObserver(resize).observe(screen);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;update();}).observe(screen);
  document.addEventListener('visibilitychange',update);
  reel.addEventListener('pointermove',e=>{
    const b=screen.getBoundingClientRect();
    toX=Math.max(-1,Math.min(1,(e.clientX-b.left)*2/b.width-1));
    toY=Math.max(-1,Math.min(1,(e.clientY-b.top)*2/b.height-1));
  });
  reel.addEventListener('pointerleave',()=>{toX=toY=0;});
  canvas.addEventListener('webglcontextlost',()=>{screen.classList.remove('rendered');});
  canvas.addEventListener('webglcontextrestored',()=>{draw();screen.classList.add('rendered');});
  screen.classList.add('rendered');
  return {pause,show};
}
