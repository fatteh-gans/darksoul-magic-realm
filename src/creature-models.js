export function createCreatureVisual(THREE, boss=false) {
 const rig=new THREE.Group(), scale=boss?1.55:1;
 const skin=new THREE.MeshStandardMaterial({color:boss?0x29233f:0x46304a,roughness:.72});
 const hide=new THREE.MeshStandardMaterial({color:boss?0x553b72:0x70475c,roughness:.85});
 const bone=new THREE.MeshStandardMaterial({color:0xc5b28e,roughness:.9});
 const glow=new THREE.MeshStandardMaterial({color:boss?0xffb64c:0xff526f,emissive:boss?0xa34b12:0x9d143a,emissiveIntensity:2.4});
 const armor=new THREE.MeshStandardMaterial({color:boss?0x40394d:0x292b3a,metalness:.72,roughness:.36});
 const add=(p,g,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
 rig.scale.setScalar(scale);
 add(rig,new THREE.CapsuleGeometry(.42,.62,4,8),skin,0,1.02,0);
 add(rig,new THREE.IcosahedronGeometry(.5,1),hide,0,1.28,-.03,1.05,1.15,.8);
 add(rig,new THREE.SphereGeometry(.36,12,10),skin,0,1.72,.04,1,.9,.9);
 for(let i=0;i<4;i++){const sp=add(rig,new THREE.ConeGeometry(.19,.72,5),bone,(i-1.5)*.22,1.62,-.36,.8,1,.8);sp.rotation.x=-.65;sp.rotation.z=(i-1.5)*-.16}
 add(rig,new THREE.SphereGeometry(.29,12,10),hide,0,1.76,.3,1.05,.8,.85);
 for(const side of [-1,1]){
  add(rig,new THREE.SphereGeometry(boss?.085:.06,10,8),glow,side*.13,1.82,.535);
  const horn=add(rig,new THREE.ConeGeometry(boss?.17:.12,boss?.85:.56,7),bone,side*.23,2.08,.02);horn.rotation.z=side*-.42;horn.rotation.x=-.18;
  add(rig,new THREE.DodecahedronGeometry(boss?.43:.29,0),armor,side*.48,1.42,0,1.2,.8,1);
  const arm=new THREE.Group();arm.position.set(side*.48,1.35,0);rig.add(arm);
  add(arm,new THREE.CapsuleGeometry(.14,.48,4,8),skin,side*.08,-.27,.02);
  add(arm,new THREE.SphereGeometry(.19,10,8),hide,side*.15,-.58,.13,1,.8,1.2);
  for(let f=0;f<3;f++){const claw=add(arm,new THREE.ConeGeometry(.055,.25,5),bone,side*(.12+f*.08),-.76,.24);claw.rotation.x=Math.PI}
  rig.userData[side<0?'leftArm':'rightArm']=arm;
 }
 const legs=[];
 for(const side of [-1,1]){
  const leg=new THREE.Group();leg.position.set(side*.23,.76,0);rig.add(leg);
  add(leg,new THREE.CapsuleGeometry(.16,.48,4,8),skin,0,-.28,0,1,1,.9);
  add(leg,new THREE.SphereGeometry(.2,10,8),hide,0,-.57,.08,1,.8,1.2);
  add(leg,new THREE.BoxGeometry(.25,.18,.38),armor,0,-.7,.17);
  for(const c of [-1,1]){const hoof=add(leg,new THREE.ConeGeometry(.09,.24,5),bone,c*.07,-.78,.31);hoof.rotation.x=Math.PI/2}
  legs.push(leg);
 }
 if(boss){
  const crown=new THREE.Group();crown.position.y=2.18;rig.add(crown);
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2,p=add(crown,new THREE.ConeGeometry(.12,.65,6),bone,Math.cos(a)*.32,.18,Math.sin(a)*.32);p.rotation.z=Math.cos(a)*-.5;p.rotation.x=Math.sin(a)*.5}
  const ring=add(rig,new THREE.TorusGeometry(1.02,.045,8,48),glow,0,1.45,0);ring.rotation.x=Math.PI/2;rig.userData.ring=ring;
 }
 rig.userData.legs=legs;
 rig.userData.animate=(time,dt,move=1)=>{
  const phase=time*.008;
  legs[0].rotation.x=Math.sin(phase)*.48*move;legs[1].rotation.x=-Math.sin(phase)*.48*move;
  rig.userData.leftArm.rotation.x=Math.sin(phase+Math.PI)*.24*move-.12;
  rig.userData.rightArm.rotation.x=Math.sin(phase)*.24*move-.12;
  rig.position.y=Math.sin(time*.004+(boss?1:0))*(boss?.12:.07);
  if(rig.userData.ring)rig.userData.ring.rotation.z+=dt*.55;
 };
 return rig;
}
