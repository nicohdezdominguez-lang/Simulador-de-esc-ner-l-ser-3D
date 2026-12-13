const $=i=>document.getElementById(i),C=299792458,g=i=>+$(i).value;
function sl(par,id,lab,min,max,step,val,unit,hint){$(par).insertAdjacentHTML('beforeend',`<div class="p"><div class="pl"><span>${lab}</span><span class="vb"><output id="v_${id}">${val}</output> ${unit}</span></div><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"><small>${hint}</small></div>`)}
sl('g1','pf','Frecuencia de pulsos',10,1000,10,100,'kHz','Pulsos por segundo = puntos por segundo (100 kHz = 100 000 puntos/s).');
sl('g1','pw','Ancho de pulso',1,20,1,4,'ns','Pulsos más cortos separan mejor objetos cercanos y reducen el ruido.');
sl('g1','dv','Divergencia del haz',0.1,5,0.1,1,'mrad','El haz se ensancha con la distancia: mancha = divergencia × distancia.');
sl('g2','hf','Campo de visión horizontal',20,360,10,360,'°','Giro del cabezal. 360° da la vuelta completa.');
sl('g2','vf','Campo de visión vertical',10,120,5,70,'°','Giro del espejo, simétrico respecto al horizonte.');
sl('g2','rs','Resolución angular',0.2,3,0.1,1,'°','Paso entre pulsos. Menos grados = más puntos y más detalle.');
sl('g3','rg','Alcance máximo',5,100,5,40,'m','Más allá no se detecta eco. Los materiales oscuros se ven a menos distancia.');
sl('g4','ps','Tamaño de punto',0.02,0.2,0.01,0.07,'','');

const vp=$('vp'),renderer=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene();scene.background=new THREE.Color(0x0a0f18);scene.fog=new THREE.Fog(0x0a0f18,40,90);
const cam=new THREE.PerspectiveCamera(55,1,.05,250),ctl=new THREE.OrbitControls(cam,renderer.domElement);ctl.enableDamping=true;ctl.maxDistance=70;
scene.add(new THREE.HemisphereLight(0xbfd4ff,0x222233,.9));const dl=new THREE.DirectionalLight(0xffffff,.7);dl.position.set(5,10,6);scene.add(dl);
const grid=new THREE.GridHelper(30,30,0x2a3a55,0x1a2538);grid.position.y=.02;grid.visible=false;scene.add(grid);

const objs=new THREE.Group(),solids=[];scene.add(objs);
function mk(geo,col,a,x,y,z,rx,ry,rz){const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:col,roughness:.8}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);m.userData.a=a;objs.add(m);solids.push(m);return m}
const PL=(w,h)=>new THREE.PlaneGeometry(w,h),H=Math.PI/2;
mk(PL(30,30),0x39455e,.5,0,0,0,-H);
mk(PL(30,6),0x8a7a62,.6,0,3,-15);mk(PL(30,6),0x62788a,.6,0,3,15,0,Math.PI);
mk(PL(30,6),0x7a6a8a,.6,-15,3,0,0,H);mk(PL(30,6),0x6a8a74,.6,15,3,0,0,-H);
mk(new THREE.BoxGeometry(2,1.6,2),0xd9822b,.7,-4,.8,-8,0,.4);
mk(new THREE.SphereGeometry(1.3,28,20),0x4f9dde,.8,2.5,1.3,-7);
mk(new THREE.CylinderGeometry(.8,.8,3.4,24),0x6cc070,.6,6,1.7,-11);
mk(new THREE.ConeGeometry(1.4,3.5,24),0xc45bd1,.6,-7,1.75,-12);
mk(new THREE.TorusKnotGeometry(.8,.28,64,8),0xe0d35b,.7,0,1.8,-12);
mk(new THREE.BoxGeometry(4,.2,3),0x9aa3b5,.5,-1,.5,-4.5,.35);
for(let i=0;i<4;i++)mk(new THREE.BoxGeometry(2.6,.4*(i+1),1.2),0xb08968,.55,8,.2*(i+1),-1-i*1.2);
mk(new THREE.DodecahedronGeometry(1.2),0x3fc1c9,.7,7,1.2,3);
mk(new THREE.CylinderGeometry(.25,.25,1.6,12),0x6b4a2f,.3,5,.8,9);mk(new THREE.ConeGeometry(1.5,3,16),0x2e8b57,.5,5,3.1,9);
mk(new THREE.ConeGeometry(1.5,2.5,4),0x8e6bd8,.7,-8,1.25,3,0,Math.PI/4);
mk(new THREE.OctahedronGeometry(1.3),0xf06595,.7,-6,2,7);
mk(new THREE.TorusGeometry(1.1,.4,12,24),0xff7043,.7,-10,1.5,-5,.3,H);
mk(new THREE.CylinderGeometry(.28,.28,1.4,14),0xe8b88a,.5,1,.7,7);mk(new THREE.SphereGeometry(.25,14,10),0xe8b88a,.5,1,1.65,7);
mk(new THREE.CylinderGeometry(.06,.06,4,8),0xaaaabb,.6,-2,2,10);
mk(new THREE.BoxGeometry(1.5,1.5,1.5),0x151515,.05,3,.75,5,0,.5);
mk(new THREE.BoxGeometry(1.5,1.5,1.5),0xf2f2f2,.95,-3,.75,5,0,-.4);

const S=new THREE.Vector3(0,1.3,0),sc=new THREE.Group();sc.position.copy(S);scene.add(sc);
const mm=c=>new THREE.MeshStandardMaterial({color:c,metalness:.4,roughness:.4});
for(let i=0;i<3;i++){const a=i*2.094,l=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,1.3),mm(0x888888));l.position.set(Math.sin(a)*.25,-.65,Math.cos(a)*.25);l.rotation.set(Math.cos(a)*.2,0,-Math.sin(a)*.2);sc.add(l)}
const head=new THREE.Group();sc.add(head);head.add(new THREE.Mesh(new THREE.BoxGeometry(.4,.36,.4),mm(0x1d4ed8)));
const mir=new THREE.Group();mir.position.z=-.2;head.add(mir);
mir.add(new THREE.Mesh(new THREE.BoxGeometry(.22,.22,.06),new THREE.MeshStandardMaterial({color:0x9fffe8,emissive:0x3de0c0,emissiveIntensity:.8})));
const bg=new THREE.BufferGeometry().setFromPoints([S,S]),beamM=new THREE.LineBasicMaterial({color:0xff4d6d}),beam=new THREE.Line(bg,beamM);scene.add(beam);
const pulse=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),new THREE.MeshBasicMaterial({color:0xffffff}));scene.add(pulse);

let pts,pg,pos,col,nh,nv,total=0,idx=0,cnt,last=null,paused=true;const hit=[];
const pm=new THREE.PointsMaterial({size:.07,vertexColors:true,sizeAttenuation:true}),rc=new THREE.Raycaster(),tmp=new THREE.Color();
function reset(){
  let r=g('rs'),k=g('hf')>=360?0:1;nh=Math.round(g('hf')/r)+k;nv=Math.round(g('vf')/r)+1;
  if(nh*nv>90000){r*=Math.sqrt(nh*nv/90000);nh=Math.round(g('hf')/r)+k;nv=Math.round(g('vf')/r)+1}
  total=nh*nv;idx=0;cnt=0;last=null;hit.length=0;
  if(pts){scene.remove(pts);pg.dispose()}
  pos=new Float32Array(total*3);col=new Float32Array(total*3);
  pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));pg.setAttribute('color',new THREE.BufferAttribute(col,3));pg.setDrawRange(0,0);
  pts=new THREE.Points(pg,pm);pts.frustumCulled=false;scene.add(pts);info();bpUI();
}
function paint(i){const m=$('cm').value,p=hit[i],c=tmp;
  if(m==='d')c.setHSL(.75-.75*Math.min(p.d/Math.max(g('rg')*.6,8),1),.9,.55);
  else if(m==='h')c.setHSL(.62-.62*Math.min(Math.max(p.y,0)/4,1),.85,.55);
  else if(m==='i')c.setHSL(.55,.5,.15+.75*p.I);else c.copy(p.c);
  col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
const LK={905:1,1064:1.1,1550:1.25};
function measure(){
  const ih=Math.floor(idx/nv);let iv=idx%nv;if(ih%2)iv=nv-1-iv;const A=g('hf')/2,E=g('vf')/2;
  const az=(-A+2*A*ih/(g('hf')>=360?nh:nh-1))*Math.PI/180,el=(-E+2*E*iv/(nv-1))*Math.PI/180;
  const dir=new THREE.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el)),j=g('dv')*1e-3;
  head.rotation.y=-az;mir.rotation.x=el;
  const d0=dir.clone();dir.x+=(Math.random()-.5)*j;dir.y+=(Math.random()-.5)*j;dir.normalize();
  rc.set(S,dir);rc.far=500;const h=rc.intersectObjects(solids,false)[0];
  last={dir:d0,az,el,d:null,msg:'Sin eco: el pulso no encontró ninguna superficie'};idx++;
  if(!h)return;
  const a=h.object.userData.a,er=g('rg')*Math.sqrt(a/.8)*LK[$('lam').value];
  if(h.distance>er){last.msg='Eco demasiado débil: fuera del alcance para este material';last.far=Math.min(er,12);return}
  const d=h.distance+(Math.random()-.5)*2*(g('pw')*.0015+h.distance*.0002),P=S.clone().addScaledVector(d0,d),I=Math.min(1,a*30/(d*d+30));
  pos[cnt*3]=P.x;pos[cnt*3+1]=P.y;pos[cnt*3+2]=P.z;hit[cnt]={d,y:P.y,I,c:h.object.material.color.clone()};paint(cnt);cnt++;
  Object.assign(last,{d,P,I});
}

const V={orb:[[-9,7,9],[0,1.2,-5]],top:[[0,40,.1],[0,0,0]],side:[[34,4,0],[0,1.3,0]],back:[[0,3.5,8],[0,1.3,-8]],sc:[[0,1.35,.35],[0,1.3,-1]]},VK=['orb','top','side','back','sc'];
function view(k){const v=V[k];cam.position.set(...v[0]);ctl.target.set(...v[1]);ctl.update();document.querySelectorAll('#views button').forEach(b=>b.classList.toggle('on',b.dataset.v===k))}
document.querySelectorAll('#views button').forEach(b=>b.onclick=()=>view(b.dataset.v));view('orb');

const PRE={int:{lam:905,pf:100,pw:5,dv:.5,hf:360,vf:70,rs:.6,rg:30},topo:{lam:1550,pf:300,pw:3,dv:.3,hf:360,vf:80,rs:.8,rg:80},fast:{lam:905,pf:500,pw:8,dv:2,hf:360,vf:40,rs:1.5,rg:25}};
$('pre').onchange=()=>{const p=PRE[$('pre').value];if(!p)return;for(const k in p){$(k).value=p[k];if($('v_'+k))$('v_'+k).textContent=p[k]}reset();paused=true;bpUI()};
document.querySelectorAll('input[type=range]').forEach(el=>el.oninput=()=>{$('v_'+el.id).textContent=el.value;if(el.id!=='ps')$('pre').value='c';if(['hf','vf','rs'].includes(el.id))reset();else if(el.id==='ps')pm.size=g('ps');else info()});
$('lam').onchange=()=>{$('pre').value='c';info()};
$('br').onclick=()=>{reset();paused=true;bpUI()};
function bpUI(){const d=idx>=total&&total>0;$('bp').textContent=paused?(d?'↻ Repetir':idx?'▶ Reanudar':'▶ Iniciar'):'⏸ Pausar';$('bp').classList.toggle('pri',paused);
  $('led').className=paused?(d?'ok':idx?'pa':''):'run';$('stt').textContent=paused?(d?'COMPLETO':idx?'PAUSADO':'EN ESPERA'):'ESCANEANDO';$('ov').style.display=paused&&!idx?'':'none'}
$('bp').onclick=()=>{if(paused&&idx>=total)reset();paused=!paused;bpUI()};
$('cm').onchange=()=>{for(let i=0;i<cnt;i++)paint(i);pg.attributes.color.needsUpdate=true;leg()};
function setScene(v){objs.visible=v;$('c1').checked=v;$('tg').classList.toggle('on',v)}$('c1').onchange=e=>setScene(e.target.checked);$('tg').onclick=()=>setScene(!objs.visible);$('c2').onchange=e=>beam.visible=pulse.visible=e.target.checked;$('c3').onchange=e=>grid.visible=e.target.checked;
$('tl').onclick=()=>{$('left').classList.toggle('open');$('right').classList.remove('open')};$('tr').onclick=()=>{$('right').classList.toggle('open');$('left').classList.remove('open')};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b)b.blur()});
addEventListener('keydown',e=>{if(/INPUT|SELECT/.test(e.target.tagName))return;
  if(e.code==='Space'){e.preventDefault();$('bp').click()}else if(e.key==='r'||e.key==='R')$('br').click();else if(e.key==='g'||e.key==='G')$('tg').click();else if(/^[1-5]$/.test(e.key))view(VK[e.key-1])});
function leg(){const m=$('cm').value,b=$('lgb'),hs=f=>[...Array(7)].map((_,i)=>`hsl(${f*(1-i/6)} 90% 55%)`);$('leg').style.display=m==='r'?'none':'';
  if(m==='d'){b.style.background=`linear-gradient(90deg,${hs(270)})`;$('l0').textContent='0 m';$('l1').textContent=Math.max(g('rg')*.6,8).toFixed(0)+' m'}
  else if(m==='h'){b.style.background=`linear-gradient(90deg,${hs(223)})`;$('l0').textContent='0 m';$('l1').textContent='4 m'}
  else{b.style.background='linear-gradient(90deg,hsl(198 50% 15%),hsl(198 50% 90%))';$('l0').textContent='0 %';$('l1').textContent='100 %'}}
function info(){
  const L=$('lam').value,N={905:'Infrarrojo cercano e invisible (se dibuja en rojo). Diodos baratos; potencia limitada por seguridad ocular.',1064:'Infrarrojo usado en LiDAR aéreo y topográfico. Alcance algo mayor (×1,1).',1550:'Infrarrojo de onda corta, más seguro para el ojo: admite más potencia y alcanza más (×1,25).'};
  $('ln').textContent=N[L];beamM.color.set({905:0xff4d6d,1064:0xff9f43,1550:0xffd24d}[L]);
  $('d1').textContent=total.toLocaleString('es');$('d2').textContent=(total/(g('pf')*1000)).toFixed(2)+' s';
  $('d3').textContent=(C*g('pw')*1e-9/2*100).toFixed(0)+' cm';$('d4').textContent=(2*g('rg')/C*1e9).toFixed(0)+' ns';
  $('slam').textContent=L+' nm';$('srg').textContent=g('rg')+' m';leg()}
function resize(){const r=vp.getBoundingClientRect();if(!r.width)return;renderer.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.updateProjectionMatrix()}
new ResizeObserver(resize).observe(vp);resize();reset();

const oc=$('osc').getContext('2d');
function osc(){const W=320,Hh=100,x0=12,wd=W-24,B=80,tm=2*g('rg')/C*1e9,sg=Math.max(2,g('pw')/tm*wd/2.35);
  oc.fillStyle='#070b12';oc.fillRect(0,0,W,Hh);oc.strokeStyle='#16202f';oc.lineWidth=1;oc.beginPath();
  for(let i=0;i<=8;i++){const x=x0+wd*i/8;oc.moveTo(x,6);oc.lineTo(x,B)}for(let i=0;i<=4;i++){oc.moveTo(x0,B-i*15);oc.lineTo(W-x0,B-i*15)}oc.stroke();
  const pk=(xc,A,c)=>{oc.strokeStyle=c;oc.lineWidth=1.8;oc.beginPath();for(let x=x0;x<=W-x0;x++){const y=B-A*Math.exp(-((x-xc)**2)/(2*sg*sg));x===x0?oc.moveTo(x,y):oc.lineTo(x,y)}oc.stroke()};
  oc.font='10px ui-monospace,monospace';oc.fillStyle='#7d8ba1';oc.fillText('0 ns',x0,Hh-4);oc.fillText(tm.toFixed(0)+' ns',W-x0-44,Hh-4);
  pk(x0,56,'#ff4d6d');oc.fillText('TX',x0+6,16);
  if(last&&last.d!==null){const tn=2*last.d/C*1e9,xe=x0+tn/tm*wd;pk(xe,Math.max(8,56*last.I),'#22d3b6');
    oc.strokeStyle='#dbe5f3';oc.lineWidth=1;oc.beginPath();oc.moveTo(x0,B+8);oc.lineTo(xe,B+8);oc.stroke();oc.fillStyle='#dbe5f3';oc.fillText('t = '+tn.toFixed(1)+' ns',Math.min(Math.max(x0+(xe-x0)/2-28,x0+30),W-90),B+7);oc.fillStyle='#22d3b6';oc.fillText('RX',Math.min(xe+6,W-30),24)}
  else{oc.fillStyle='#7d8ba1';oc.fillText('sin eco detectado',120,44)}}

let t0=performance.now(),acc=0,ph=0,tU=0,fps=60;
const stg=[...document.querySelectorAll('.stage')];
function loop(now){requestAnimationFrame(loop);
  const dt=Math.min((now-t0)/1000,.1)||.016;t0=now;fps+=(1/dt-fps)*.1;
  if(!paused&&idx<total){acc+=g('pf')*1000*g('ts')*dt;const n=Math.min(Math.floor(acc),1200);acc=n>=1200?0:acc-n;
    for(let k=0;k<n&&idx<total;k++)measure();if(idx>=total){paused=true;bpUI()}pg.setDrawRange(0,cnt);pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true}
  if(last){ph=(ph+dt/1.6)%1;
    const e=last.d!==null?last.P:S.clone().addScaledVector(last.dir,last.far||8);bg.setFromPoints([S,e]);
    let f=ph<.4?ph/.4:ph<.5?1:ph<.9?1-(ph-.5)/.4:0;if(last.d===null)f=ph<.9?Math.min(ph/.4,1):0;
    pulse.position.copy(S).lerp(e,f);pulse.material.color.set(ph>=.5&&ph<.9&&last.d!==null?0x22d3b6:0xffffff);
    const act=idx>=total?4:ph<.4?0:ph<.5?1:ph<.9?2:3;stg.forEach((s,i)=>s.classList.toggle('act',i===act));
    if(now-tU>80){tU=now;
      $('sn').textContent=$('sp').textContent=cnt.toLocaleString('es');$('sa').textContent=(last.az*57.3).toFixed(0)+'° / '+(last.el*57.3).toFixed(0)+'°';
      if(last.d!==null){const tn=2*last.d/C*1e9;$('sd').textContent=last.d.toFixed(2)+' m';$('st').textContent=tn.toFixed(1)+' ns';$('si').textContent=Math.round(last.I*100)+' %';$('ss').textContent=(g('dv')*last.d).toFixed(1)+' mm';
        $('fm').textContent='d = c·t/2 = '+C.toLocaleString('es')+' m/s × '+tn.toFixed(1)+' ns / 2 = '+last.d.toFixed(2)+' m'}
      else{$('sd').textContent='—';$('st').textContent='—';$('si').textContent='—';$('ss').textContent='—';$('fm').textContent=last.msg}
      const pc=100*idx/total;$('pb').style.width=pc+'%';$('pc').textContent=pc.toFixed(0)+' %';$('stm').textContent=(idx/(g('pf')*1000)).toFixed(2)+' s';$('fps').textContent=Math.round(fps);osc()}}
  else if(now-tU>500){tU=now;$('fps').textContent=Math.round(fps);osc()}
  ctl.update();renderer.render(scene,cam)}
requestAnimationFrame(loop);
