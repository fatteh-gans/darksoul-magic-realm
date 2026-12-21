// DarkSoul Magic Realm · gesture recognition core
// Uses MediaPipe's 21 normalized hand landmarks per hand.
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
function classifyHand(lm){
  const wrist=lm[0], ids=[8,12,16,20], bases=[5,9,13,17];
  const extended=ids.map((id,i)=>distance(lm[id],wrist)>distance(lm[bases[i]],wrist)*1.18);
  const count=extended.filter(Boolean).length;
  const indexUp=extended[0], middleUp=extended[1], ringUp=extended[2], pinkyUp=extended[3];
  let gesture="neutral";
  if(count>=4) gesture="open";
  else if(count<=1) gesture="fist";
  else if(indexUp&&!middleUp&&!ringUp&&!pinkyUp) gesture="point";
  else if(indexUp&&middleUp&&!ringUp&&!pinkyUp) gesture="peace";
  return {gesture,extended,count,wrist,index:lm[8],palm:lm[9],confidence:Math.min(1,.55+Math.abs(count-2)*.1)};
}
export function analyzeHands(landmarks){
  if(!landmarks?.length) return {hands:[],combo:"none"};
  const hands=landmarks.slice(0,2).map(classifyHand);
  let combo="none";
  if(hands.length===2){
    const [a,b]=hands.map(h=>h.gesture);
    if(a==="open"&&b==="open") combo="double-open";
    else if((a==="fist"&&b==="point")||(a==="point"&&b==="fist")) combo="charge-release";
    else if(a==="peace"&&b==="peace") combo="double-peace";
    else if(a==="fist"&&b==="fist") combo="double-fist";
  }
  return {hands,combo};
}
