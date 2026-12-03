import test from 'node:test';
import assert from 'node:assert/strict';
import {createContactSubmitter,validateContact} from './contactSubmission.js';

const fields = {name:' Samarth ',email:' visitor@example.com ',message:' Hello there ',botcheck:false};
const ok = {ok:true,json:async()=>({success:true})};

test('successful submission sends the expected JSON and confirms success',async()=>{
 let call;
 const submit = createContactSubmitter({accessKey:'public-key',fetchImpl:async(...args)=>{call=args;return ok}});
 assert.deepEqual(await submit(fields),{status:'success'});
 assert.equal(call[0],'https://api.web3forms.com/submit');
 assert.equal(call[1].method,'POST');
 assert.equal(call[1].headers['Content-Type'],'application/json');
 assert.deepEqual(JSON.parse(call[1].body),{
  access_key:'public-key',subject:'New message from portfolio',
  name:'Samarth',email:'visitor@example.com',message:'Hello there',botcheck:false
 });
});

test('required fields, whitespace messages, and malformed email are rejected before fetch',async()=>{
 let calls=0;
 const submit = createContactSubmitter({accessKey:'public-key',fetchImpl:async()=>{calls++;return ok}});
 for(const invalid of [
  {name:' ',email:'visitor@example.com',message:'Hello'},
  {name:'Visitor',email:' ',message:'Hello'},
  {name:'Visitor',email:'invalid',message:'Hello'},
  {name:'Visitor',email:'visitor@example.com',message:'  \n  '}
 ]){
  const result=await submit(invalid);
  assert.equal(result.status,'invalid');
  assert.ok(Object.keys(result.errors).length);
 }
 assert.equal(calls,0);
 assert.equal(validateContact(fields).message,undefined);
});

test('API rejection preserves the service error',async()=>{
 const submit=createContactSubmitter({accessKey:'public-key',fetchImpl:async()=>({ok:false,json:async()=>({success:false,message:'Rate limit reached.'})})});
 assert.deepEqual(await submit(fields),{status:'error',message:'Rate limit reached.'});
});

test('network failure returns a retryable error',async()=>{
 const submit=createContactSubmitter({accessKey:'public-key',fetchImpl:async()=>{throw Error('offline')}});
 const result=await submit(fields);
 assert.equal(result.status,'error');
 assert.match(result.message,/connection/i);
});

test('missing access key does not call the API',async()=>{
 let calls=0;
 const submit=createContactSubmitter({accessKey:'',fetchImpl:async()=>{calls++;return ok}});
 const result=await submit(fields);
 assert.equal(result.status,'error');
 assert.match(result.message,/unavailable/i);
 assert.equal(calls,0);
});

test('duplicate submissions are blocked until the first request settles',async()=>{
 let release,calls=0;
 const submit=createContactSubmitter({accessKey:'public-key',fetchImpl:async()=>{calls++;return new Promise(resolve=>{release=()=>resolve(ok)})}});
 const first=submit(fields);
 assert.deepEqual(await submit(fields),{status:'duplicate'});
 assert.equal(calls,1);
 release();
 assert.deepEqual(await first,{status:'success'});
 const next=submit(fields);
 assert.equal(calls,2);
 release();
 assert.deepEqual(await next,{status:'success'});
});

test('filled honeypot prevents a request',async()=>{
 let calls=0;
 const submit=createContactSubmitter({accessKey:'public-key',fetchImpl:async()=>{calls++;return ok}});
 assert.equal((await submit({...fields,botcheck:true})).status,'error');
 assert.equal(calls,0);
});