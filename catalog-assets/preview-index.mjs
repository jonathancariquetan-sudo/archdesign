export function previewIndex(manifest) {
 const result=new Map(), hashes=new Set();
 for(const row of manifest.records) {
  if(result.has(row.id)) throw Error('Duplicate ID');
  const a=row.image;
  if(a && (a.review!=='approved'||!['original-render','authorized-supplier'].includes(a.origin)||a.path!=='catalog-assets/images/'+row.id+'.webp'||!/^([a-f0-9]{64})$/.test(a.sha256)||hashes.has(a.sha256)||!Number.isInteger(a.bytes)||a.bytes<1||a.bytes>300000||![a.width,a.height].every(v=>Number.isInteger(v)&&v>=256&&v<=1024))) throw Error('Invalid preview: '+row.id);
  if(a) hashes.add(a.sha256);
  result.set(row.id,a?.path??null);
 }
 return result;
}
export function resolvePreview(index,id,localOverride) {
 return localOverride || index.get(id) || null;
}
