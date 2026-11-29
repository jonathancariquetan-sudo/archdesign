import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {importAsset} from './import-reviewed-image.mjs';
test('isolated import and rejection checks',async()=>{
 const root=await mkdtemp(join(tmpdir(),'arch-import-'));
 try {
 const dir=join(root,'catalog-assets'); await mkdir(dir);
 const manifest=join(dir,'manifest.json'); await writeFile(manifest,JSON.stringify({records:[{id:'c-one',image:null},{id:'c-two',image:null}]}));
 const img=join(root,'fixture.webp'), small=join(root,'small.webp');
 execFileSync('python3',['-c','from PIL import Image; import sys; Image.new("RGB",(256,256),"red").save(sys.argv[1]); Image.new("RGB",(64,64),"blue").save(sys.argv[2])',img,small]);
 await assert.rejects(importAsset(root,'c-one',img,'unknown','approved'),/provenance/);
 await assert.rejects(importAsset(root,'c-missing',img,'original-render','approved'),/Unknown/);
 await assert.rejects(importAsset(root,'c-one',small,'original-render','approved'),/dimensions/);
 const asset=await importAsset(root,'c-one',img,'original-render','approved');
 const bytes=await readFile(join(root,asset.path)); assert.deepEqual(bytes,await readFile(img));
 assert.equal(asset.sha256,createHash('sha256').update(bytes).digest('hex'));
 assert.deepEqual(JSON.parse(await readFile(manifest)).records[0].image,asset);
 await assert.rejects(importAsset(root,'c-one',img,'original-render','approved'),/already registered/);
 await assert.rejects(importAsset(root,'c-two',img,'original-render','approved'),/Duplicate/);
 assert.equal(JSON.parse(await readFile(manifest)).records[1].image,null);
 } finally {await rm(root,{recursive:true,force:true});}
});
