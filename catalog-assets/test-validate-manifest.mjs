import {test} from 'node:test';import assert from 'node:assert/strict';import {validate} from './validate-manifest.mjs';
const row=(id='c01-a')=>({id,division:'01',image:{path:`catalog-assets/images/${id}.webp`,sha256:'a'.repeat(64),origin:'original-render',review:'approved',width:512,height:512,bytes:1000}});
test('valid and pending',()=>assert.deepEqual(validate({records:[row(),{id:'c01-b',division:'01',image:null}]}),{total:2,pending:1,registered:1,divisions:1}));
for(const [key,value] of Object.entries({review:'pending',width:255,height:1025,bytes:300001,origin:'fixture',path:'../x.webp',sha256:'bad'}))test('reject '+key,()=>{const r=row();r.image[key]=value;assert.throws(()=>validate({records:[r]}));});
test('reject duplicate content',()=>assert.throws(()=>validate({records:[row(),row('c01-b')]})));
