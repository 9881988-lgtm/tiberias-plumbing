// Build with Three r180 and esbuild. The shader simulates a ribbed metal ribbon under studio lights.
import { WebGLRenderer, Scene, OrthographicCamera, Mesh, ShaderMaterial, DoubleSide,
  Vector3, Curve, TubeGeometry } from 'three';

class Loop extends Curve {
  getPoint(t, out = new Vector3()) {
    const a = t * Math.PI * 2;
    return out.set(Math.sin(a) + 2 * Math.sin(2*a), Math.cos(a) - 2*Math.cos(2*a), -1.32*Math.sin(3*a));
  }
}
export function start(canvas, reduced) {
  const renderer = new WebGLRenderer({canvas, alpha:true, antialias:true, powerPreference:'low-power'});
  const scene = new Scene();
  const camera = new OrthographicCamera(-4, 4, 4, -4, 0.1, 40);
  camera.position.z = 12;
  const path = new Loop();
  const geometry = new TubeGeometry(path, 320, .89, 64, true);
  const material = new ShaderMaterial({
    side:DoubleSide,
    vertexShader:`
      varying vec3 vN;
      varying vec2 vUv;
      varying vec3 vT;
      void main() {
        vUv = uv;
        vN = normalMatrix * normal;
        vT = (modelViewMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix * vec4(vT,1.);
      }`,
    fragmentShader:`
      varying vec3 vN; varying vec2 vUv; varying vec3 vT;
      float panel(float d, float w, float s) { return 1.-smoothstep(w,w+s,abs(d)); }
      void main(){
        vec3 N = normalize(vN);
        vec3 eye = normalize(vec3(-vT.xy*.032,1.));
        float a = vUv.x * 6.283185;
        float zone = sin(3.*a + 1.4) + .12*cos(vUv.y * 6.283185);
        float ribs = smoothstep(-.24,-.15,zone);
        float lime = smoothstep(.12,.15,zone);
        float u = vUv.x * 216.;
        float fade = 1.-smoothstep(.22,.52,fwidth(u));
        vec3 tanU = normalize(dFdx(vT) * dFdy(vUv.y) - dFdy(vT) * dFdx(vUv.y));
        N=normalize(N + .13*tanU*sin(u*6.283185)*ribs*fade);
        vec3 R=reflect(-eye,N);
        float rim = pow(1.-abs(dot(eye,N)),2.);
        float key = dot(N,normalize(vec3(-.35,.95,.65))) * .5+.5;
        float band = R.y+.24*R.x;
        float windowLight = panel(band-.52,.13,.22)+panel(R.x+.85,.05,.14);
        float glint = panel(band-.22,.015,.046)+panel(R.x-.72,.04,.1)*.7+panel(band+.68,.048,.21);
        vec3 chrome = vec3(.08,.12,.15) + vec3(.54,.59,.62) * smoothstep(-.1,.96,band);
        chrome += vec3(.47,.52,.54)*panel(band+.47,.115,.23);
        chrome += vec3(.57,.66,.8)*windowLight+glint*.43;
        chrome *= .68+.44*key;
        vec3 green = mix(vec3(.015,.15,.11), vec3(.8,1.,.045), smoothstep(.06,.84,key));
        green += vec3(.23,.18,.55)*(.39*glint+.39*windowLight);
        vec3 col=mix(chrome,green,ribs);
        col=mix(col,vec3(.82,1.,.13)*(.9+.16*key) + .14*glint + .12*windowLight,lime);
        col*=1.-.20*ribs*(1.-lime*0.6)*fade*pow(.5+.5*cos(u*6.283185),3.);
        col+=vec3(.34,.38,.42)*rim;
        col*=.60+.40*smoothstep(-14.,-10.8,vT.z);
        gl_FragColor=vec4(col,1.);
      }`
  });
  const mesh = new Mesh(geometry, material);
  scene.add(mesh);
  const host=canvas.parentNode;
  const hero=host.closest('.hero');
  const pause=hero.querySelector('[data-motion]');
  let x=0,y=0,tx=0,ty=0,t=0,visible=false,paused=reduced.matches, frame=0, last=0;
  const draw=()=>{
    mesh.rotation.set(-.18+.28*Math.sin(t*.86)+y*.42,.25+.33*Math.sin(t*.6)+x*.5,.31+t*.18);
    renderer.render(scene,camera);
  };
  const resize=()=>{
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
    renderer.setSize(w,h,false);
    const half=4.13*Math.max(h/w,1);
    camera.top=half;camera.bottom=-half;camera.left=-half*w/h;camera.right=half*w/h;
    camera.updateProjectionMatrix();
    draw();
  };
  function tick(now){
    frame=requestAnimationFrame(tick);
    if(now-last<32)return;
    t+=Math.min((now-last)/1000,.06);
    last=now;
    x+=(tx-x)*.07;y+=(ty-y)*.07;
    draw();
  }
  function update(){
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !paused) frame=requestAnimationFrame(tick);
    pause.dataset.paused=String(paused);
    pause.title=paused?pause.dataset.play:pause.dataset.pause;
    pause.setAttribute('aria-label',pause.title);
  }
  resize();
  host.classList.add('ready');
  pause.hidden=false;
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; update(); }).observe(host);
  document.addEventListener('visibilitychange',update);
  reduced.addEventListener('change',()=>{paused=reduced.matches; update();});
  hero.addEventListener('pointermove',e=>{
    const b=host.getBoundingClientRect();
    tx=Math.max(-1,Math.min(1,(e.clientX-b.left)/b.width*2-1));
    ty=(e.clientY-b.top)/b.height*2-1;
  });
  hero.addEventListener('pointerleave',()=>{tx=ty=0;});
  pause.addEventListener('click',()=>{paused=!paused;update();});
  canvas.addEventListener('webglcontextlost',()=>{host.classList.remove('ready');pause.hidden=true;});
  canvas.addEventListener('webglcontextrestored',()=>{draw();host.classList.add('ready');pause.hidden=false;});
  update();
}
