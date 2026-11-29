const test=require('node:test');
const assert=require('node:assert/strict');
const {plan}=require('../scripts/plan-prerelease.js');
const pre=(tag_name,draft=false)=>({tag_name,prerelease:true,draft});
const base={core:'2.2.0',stable:'2.1.0',releases:[],reserved:[],changed:()=>true};
test('automatic publication starts only once the next version is prepared',()=>{
  assert.equal(plan({...base,core:'2.1.0'}),'');
  assert.equal(plan(base),'beta.1');
  assert.throws(()=>plan({...base,core:'2.0.0'}),/older than Stable/);
});
test('automatic beta numbering is numeric, never reuses reserved versions, and ignores other versions',()=>{
  assert.equal(plan({...base,releases:[pre('v2.2.0-beta.2'),pre('v2.2.0-beta.10'),pre('v2.3.0-beta.99')],reserved:['v2.2.0-beta.11']}),'beta.12');
});
test('docs-only or repeated source snapshots produce no release',()=>{
  let checked;
  assert.equal(plan({...base,releases:[pre('v2.2.0-beta.1'),pre('v2.2.0-beta.10')],changed:tag=>{checked=tag;return false;}}),'');
  assert.equal(checked,'v2.2.0-beta.10');
});
test('after an RC the automatic channel stays ahead of the latest RC',()=>{
  assert.equal(plan({...base,releases:[pre('v2.2.0-rc.1'),pre('v2.2.0-beta.100')]}),'rc.2');
});
test('incomplete draft blocks new publication',()=>{
  assert.throws(()=>plan({...base,releases:[pre('v2.2.0-beta.1',true)]}),/incomplete/);
});
