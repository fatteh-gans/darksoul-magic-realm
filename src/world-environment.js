// DarkSoul Realm environment pass: layered silhouettes, handcrafted architecture,
// varied foliage, rock formations and warm practical lights. No external asset dependency.
export function buildRealmEnvironment(THREE, scene, registerDestructible = () => {}) {
  let seed = 90421;
  const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const mat = (color, roughness=1, extra={}) => new THREE.MeshStandardMaterial({color, roughness, ...extra});
  const stone = [0x77766f,0x686b69,0x898477,0x5c6264].map(c=>mat(c,.96));
  const wood = mat(0x563b2b,.9), darkWood=mat(0x30251f,.95), plaster=[0xd0bd98,0xb9a47f,0x9eaa9b].map(c=>mat(c,.98));
  const roof=[0x713f38,0x4e4b61,0x6b5540].map(c=>mat(c,.92));
  const gold=mat(0xf1bd68,.4,{emissive:0x8d4d17,emissiveIntensity:.35});
  const glass=mat(0x83c9df,.2,{emissive:0x245d77,emissiveIntensity:.5});
  const addBox=(group,x,y,z,w,h,d,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;registerDestructible(o,Math.max(70,Math.round(w*h*d*1.8)));group.add(o);return o};
  const addHouse=(x,z,scale=1,variant=0)=>{
    const g=new THREE.Group(),wall=plaster[variant%plaster.length],top=roof[variant%roof.length];
    addBox(g,0,2*scale,0,7*scale,4*scale,6*scale,wall);
    const r1=new THREE.Mesh(new THREE.BoxGeometry(7.7*scale,.24*scale,4.8*scale),top),r2=r1.clone();r1.position.set(-1.85*scale,5.05*scale,0);r2.position.set(1.85*scale,5.05*scale,0);r1.rotation.z=-.48;r2.rotation.z=.48;r1.castShadow=r2.castShadow=true;registerDestructible(r1,150);registerDestructible(r2,150);g.add(r1,r2);
    const gable=new THREE.Mesh(new THREE.ConeGeometry(3.9*scale,2.55*scale,3),top);gable.position.set(0,5.15*scale,-3.02*scale);gable.rotation.y=Math.PI/2;gable.castShadow=true;registerDestructible(gable,110);g.add(gable);
    addBox(g,0,1.25*scale,-3.06*scale,1.15*scale,2.5*scale,.12*scale,darkWood);
    for(const side of [-1,1]) {
      addBox(g,side*2.1*scale,2.65*scale,-3.08*scale,1.05*scale,1.1*scale,.15*scale,wood);
      addBox(g,side*2.1*scale,2.65*scale,-3.17*scale,.12*scale,1.18*scale,.08*scale,gold);
      addBox(g,side*2.1*scale,2.65*scale,-3.17*scale,1.1*scale,.12*scale,.08*scale,gold);
      addBox(g,side*3.58*scale,2*scale,0,.22*scale,4.1*scale,6.1*scale,darkWood);
    }
    for(let i=-2;i<=2;i++) addBox(g,i*1.35*scale,4.12*scale,3.05*scale,.12*scale,.18*scale,6.12*scale,wood);
    const chimney=addBox(g,-2.1*scale,6.25*scale,1.4*scale,.8*scale,2.2*scale,.8*scale,stone[variant%4]);
    addBox(g,0,.12*scale,3.8*scale,8.2*scale,.24*scale,2.1*scale,stone[1]);
    g.position.set(x,0,z);g.scale.setScalar(1);scene.add(g);return g;
  };
  // A distant fortified settlement, intentionally offset from the prototype hub.
  const village=new THREE.Group(); village.position.set(154,0,-128); scene.add(village);
  for(let i=0;i<9;i++){
    const x=(i%3-1)*15+(random()-.5)*3,z=(Math.floor(i/3)-1)*14+(random()-.5)*3;
    const h=addHouse(x,z,.78+random()*.22,i%3);village.add(h);h.position.y=0;
  }
  // Main keep: layered curtain wall, gatehouse, crenellations and separate towers.
  const keep=new THREE.Group();keep.position.set(194,0,-166);scene.add(keep);
  addBox(keep,0,5,0,38,10,32,stone[1]);
  addBox(keep,0,10.1,0,40,1,34,stone[0]);
  addBox(keep,0,3,-17,11,6,2,darkWood);
  for(const x of [-17,-8,0,8,17]) addBox(keep,x,11.2,-16,2.2,2.2,2.2,stone[2]);
  for(const x of [-17,17]) for(const z of [-14,14]){
    const tower=new THREE.Mesh(new THREE.CylinderGeometry(3.8,4.4,19,10),stone[0]);tower.position.set(x,9.5,z);tower.castShadow=true;registerDestructible(tower,260);keep.add(tower);
    const cap=new THREE.Mesh(new THREE.ConeGeometry(5,7,10),roof[1]);cap.position.set(x,22.2,z);cap.castShadow=true;registerDestructible(cap,125);keep.add(cap);
    for(let j=0;j<4;j++){const slit=addBox(keep,x+Math.cos(j*Math.PI/2)*3.3,10,z+Math.sin(j*Math.PI/2)*3.3,.25,2,.25,darkWood);}
  }
  for(let i=0;i<22;i++){const x=-18+i*1.7;addBox(keep,x,11.5,-16,.85,1.5,.9,stone[2]);}
  // Rocky ridgeline and scattered boulders give the horizon depth.
  for(let i=0;i<34;i++){
    const a=random()*Math.PI*2,r=210+random()*45,s=8+random()*18;
    const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(s,1),stone[i%4]);
    rock.position.set(Math.cos(a)*r,3+s*.65,Math.sin(a)*r);rock.scale.set(1.2,.8+random()*.8,1.05);rock.rotation.set(random(),random()*6,random());rock.castShadow=true;scene.add(rock);
  }
  // Tree species variation: clustered crowns and autumn accents.
  const trunks=[mat(0x60432f),mat(0x76543a),mat(0x4b3b32)];
  const crowns=[0x285b3b,0x39774a,0x63894a,0x8b7848,0x315c56].map(c=>mat(c,.98));
  for(let i=0;i<95;i++){
    const x=(random()-.5)*430,z=(random()-.5)*430;
    if(Math.abs(x)<25&&Math.abs(z)<25)continue;
    const g=new THREE.Group(),h=2.5+random()*4,rad=1.5+random()*2.4;
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.35,h,7),trunks[i%3]);trunk.position.y=h/2;trunk.castShadow=true;g.add(trunk);
    const crownCount=3+Math.floor(random()*3);
    for(let k=0;k<crownCount;k++){const a=k*2.4+random()*.3,by=h*(.48+random()*.3),len=1.1+random()*1.2;
      const branch=new THREE.Mesh(new THREE.CylinderGeometry(.055,.12,len,6),trunks[i%3]);branch.position.set(Math.cos(a)*len*.3,by+len*.25,Math.sin(a)*len*.3);branch.rotation.z=Math.cos(a)*-.65;branch.rotation.x=Math.sin(a)*.65;branch.castShadow=true;g.add(branch);
      const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(rad*(.58+random()*.48),1),crowns[Math.floor(random()*crowns.length)]);crown.position.set(Math.cos(a)*len*.58,by+len*.5,Math.sin(a)*len*.58);crown.scale.set(1,.78+random()*.55,1);crown.castShadow=true;g.add(crown)}
    g.position.set(x,Math.sin(x*.018)*2.4+Math.cos(z*.021)*2.1,z);g.rotation.y=random()*6.28;scene.add(g);
  }
  // Ruined watchtower and broken stone arches.
  const ruin=new THREE.Group();ruin.position.set(-186,0,-148);scene.add(ruin);
  for(let i=0;i<7;i++){
    const angle=i/7*Math.PI*2,x=Math.cos(angle)*9,z=Math.sin(angle)*9;
    const pillar=new THREE.Mesh(new THREE.CylinderGeometry(.8,1.05,3+random()*5,8),stone[i%4]);pillar.position.set(x,2.5,z);pillar.castShadow=true;registerDestructible(pillar,145);ruin.add(pillar);
    if(i%2===0)addBox(ruin,x*.5,5,z*.5,5,.8,.9,stone[(i+1)%4]);
  }
  const beacon=new THREE.PointLight(0xffb967,2.4,24);beacon.position.set(0,4,0);ruin.add(beacon);
  const flame=new THREE.Mesh(new THREE.OctahedronGeometry(.42),new THREE.MeshBasicMaterial({color:0xffc06a}));flame.position.copy(beacon.position);ruin.add(flame);
  // Warm lanterns along a winding trail.
  for(let i=0;i<8;i++){
    const t=i/7,x=-100+t*220,z=34+Math.sin(t*Math.PI*2)*23;
    const post=new THREE.Group();post.position.set(x,0,z);scene.add(post);
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(.09,.14,3.4,7),wood);pole.position.y=1.7;pole.castShadow=true;post.add(pole);
    addBox(post,0,3.35,0,.75,.72,.75,darkWood);
    const lamp=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshBasicMaterial({color:0xffc778}));lamp.position.y=3.35;post.add(lamp);
    const light=new THREE.PointLight(0xffb96c,.7,10);light.position.y=3.3;post.add(light);
  }
  // Distant floating crystal clusters, landmarks visible across the valley.
  for(let i=0;i<24;i++){
    const x=(random()-.5)*390,z=(random()-.5)*390;
    if(Math.abs(x)<40&&Math.abs(z)<40)continue;
    const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(.7+random()*1.5,0),mat(0x6e8ad0,.22,{emissive:0x243e9a,emissiveIntensity:.7,metalness:.3}));
    crystal.position.set(x,5+random()*12,z);crystal.scale.y=2.2;crystal.rotation.set(random(),random(),random());scene.add(crystal);
  }
  return {village,keep,ruin};
}
