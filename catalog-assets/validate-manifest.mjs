export function validate(m){
 if(!Array.isArray(m?.records))throw Error('invalid records');
 const ids=new Set(),paths=new Set(),hashes=new Set(),divisions=new Set();let pending=0;
 for(const x of m.records){
  if(!/^c[a-z0-9-]+$/.test(x.id)||ids.has(x.id))throw Error('invalid or duplicate ID');
  ids.add(x.id);divisions.add(x.division);
  if(x.image===null){pending++;continue;}
  const a=x.image;
  if(!a||a.path!==`catalog-assets/images/${x.id}.webp`||paths.has(a.path)||!/^[a-f0-9]{64}$/.test(a.sha256)||hashes.has(a.sha256)||!['original-render','authorized-supplier'].includes(a.origin)||a.review!=='approved'||![a.width,a.height].every(n=>Number.isInteger(n)&&n>=256&&n<=1024)||!Number.isInteger(a.bytes)||a.bytes<=0||a.bytes>300000)throw Error('invalid asset '+x.id);
  paths.add(a.path);hashes.add(a.sha256);
 }
 return {total:ids.size,pending,registered:paths.size,divisions:divisions.size};
}
