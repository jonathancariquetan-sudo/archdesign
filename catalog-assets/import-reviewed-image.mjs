import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
export async function importAsset(root,id,input,origin,review){
 if(!/^c[a-z0-9-]+$/.test(id)||!['original-render','authorized-supplier'].includes(origin)||review!=='approved')throw Error('Invalid ID or provenance');
 const manifest=resolve(root,'catalog-assets/manifest.json'),m=JSON.parse(await readFile(manifest,'utf8')),row=m.records.find(r=>r.id===id);
 if(!row||row.image)throw Error('Unknown or already registered ID');
 const b=await readFile(input);
 if(b.length>300000)throw Error('Size limit');
 const info=JSON.parse(execFileSync('python3',['-c','import sys,json; from PIL import Image; im=Image.open(sys.argv[1]); im.load(); print(json.dumps({"format":im.format,"width":im.width,"height":im.height}))',input],{encoding:'utf8'}));
 if(info.format!=='WEBP'||Math.min(info.width,info.height)<256||Math.max(info.width,info.height)>1024)throw Error('Invalid format or dimensions');
 const sha256=createHash('sha256').update(b).digest('hex');
 if(m.records.some(r=>r.image?.sha256===sha256))throw Error('Duplicate image');
 const path='catalog-assets/images/'+id+'.webp';await mkdir(resolve(root,'catalog-assets/images'),{recursive:true});
 await writeFile(resolve(root,path),b,{flag:'wx'});row.image={path,sha256,origin,review,width:info.width,height:info.height,bytes:b.length};
 await writeFile(manifest,JSON.stringify(m,null,2)+'\n');return row.image;
}
if(process.argv[1]&&resolve(process.argv[1])===resolve(new URL(import.meta.url).pathname)){const [root,id,input,origin,review]=process.argv.slice(2);console.log(await importAsset(root,id,input,origin,review));}
