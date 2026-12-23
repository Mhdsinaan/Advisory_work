export const serviceNames=['Business strategy','Market expansion','Digital transformation','Operational excellence','Sales & marketing advisory','Financial & commercial planning'];
const key='aurevia-demo-enquiries-v1';
const priorities=['Clarify strategic objectives','Improve performance measurement','Standardise key operations','Review digital workflows','Develop a repeatable sales process'];
export function scoreAssessment(values){
 if(values.length!==5||values.some(n=>![1,2,3].includes(n)))throw new Error('Answer all five questions.');
 const min=Math.min(...values);
 return {score:Math.round((values.reduce((a,b)=>a+b,0)-5)/10*100),priorities:priorities.filter((_,i)=>values[i]===min)}
}
function records(storage){try{const d=JSON.parse(storage.getItem(key)||'[]');return Array.isArray(d)?d:[]}catch{return []}}
export function saveRequest(data,storage){
 const get=k=>typeof data[k]==='string'?data[k].trim():'';
 const name=get('name'),company=get('company'),email=get('email'),service=get('service'),message=get('message');
 if(!name||name.length>100||!company||company.length>160||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!serviceNames.includes(service)||message.length<10||message.length>2000)throw new Error('Please provide valid contact details, service and a short message.');
 // Demo intentionally retains only non-personal receipt fields, not contact details.
 const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
 const record={id,service,created_at:new Date().toISOString(),status:'Received'};
 try{storage.setItem(key,JSON.stringify([...records(storage),record].slice(-50)))}catch{throw new Error('Browser storage is unavailable. Please try a normal browser window.')}
 return record
}
export function findRequest(code,storage){
 const id=String(code).trim().toLowerCase();if(!/^[0-9a-f]{32}$/.test(id))return null;return records(storage).find(r=>r.id===id)||null
}
