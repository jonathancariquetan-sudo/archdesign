import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {previewIndex,resolvePreview} from './preview-index.mjs';
const manifest=JSON.parse(readFileSync(new URL('./manifest.json',import.meta.url)));
const id=manifest.records[0].id;
const fixture={path:'catalog-assets/images/'+id+'.webp',review:'approved',origin:'original-render',sha256:'a'.repeat(64),bytes:12000,width:512,height:512};
const copy=structuredClone(manifest);copy.records[0].image=fixture;
const idx=previewIndex(copy);
assert.equal(idx.size,571);
assert.equal(resolvePreview(idx,id),fixture.path);
assert.equal(resolvePreview(idx,copy.records[1].id),null);
assert.equal(resolvePreview(idx,'unknown'),null);
assert.equal(resolvePreview(idx,id,'local-override'),'local-override');
for(const patch of [{review:'pending'},{path:'../wrong.webp'},{bytes:300001},{width:255},{sha256:'bad'}]){
 const bad=structuredClone(copy);Object.assign(bad.records[0].image,patch);assert.throws(()=>previewIndex(bad));
}
console.log('10 assertions passed; isolated fixture only');
