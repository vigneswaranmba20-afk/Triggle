"use strict";
const {evaluate, collect, parseArgs} = require("./observer.cjs");
const {test} = require("node:test");

async function runTests() {
  const H="a".repeat(40),B="b".repeat(40);
  const good={repository:"example/repo",pr:42,head:H,base:B,baseRef:"main",state:"open",draft:false,mergeable:true,changedCount:1,complete:true,stable:true,observedAt:"fixture",files:[{filename:"docs/example.md",status:"modified"}],checks:[{id:1,name:"gate",app:{id:123},head_sha:H,status:"completed",conclusion:"success"}]};
  const policy={allowed:["docs/"],required:[{appId:123,name:"gate"}]};
  const tests=[];
  const assert=(name,condition)=>{if(!condition)throw Error("FAIL "+name);tests.push(name);};
  const verdict=(s=good,p=policy)=>evaluate(s,p).verdict;
  const file=(filename,status="modified",previous_filename)=>({...good,files:[{filename,status,previous_filename}]});
  const check=changes=>({...good,checks:[{...good.checks[0],...changes}]});
  assert("clean docs and exact trusted check",verdict()==="EVIDENCE_READY");
  assert("no scope fails closed",verdict(good,{...policy,allowed:[]})==="BLOCKED");
  assert("no check policy fails closed",verdict(good,{...policy,required:[]})==="BLOCKED");
  assert("out-of-scope rejects",verdict(file("site/data/x.js"))==="REJECT");
  assert("rename out of scope rejects",verdict(file("docs/new.md","renamed","site/data/old.js"))==="REJECT");
  assert("missing rename source blocks",verdict(file("docs/new.md","renamed"))==="BLOCKED");
  assert("traversal blocks",verdict(file("docs/../site/x.js"))==="BLOCKED");
  assert("stale revision blocks",verdict({...good,stable:false})==="BLOCKED");
  assert("partial inventory blocks",verdict({...good,complete:false})==="BLOCKED");
  assert("wrong inventory count blocks",verdict({...good,changedCount:2})==="BLOCKED");
  assert("wrong app cannot satisfy check",verdict(check({app:{id:999}}))==="BLOCKED");
  assert("old SHA cannot satisfy check",verdict(check({head_sha:B}))==="BLOCKED");
  assert("ambiguous required check blocks",verdict({...good,checks:[...good.checks,{...good.checks[0],id:2}]})==="BLOCKED");
  assert("failure rejects",verdict(check({conclusion:"failure"}))==="REJECT");
  assert("queued blocks",verdict(check({status:"queued",conclusion:null}))==="BLOCKED");
  assert("skipped blocks",verdict(check({conclusion:"skipped"}))==="BLOCKED");
  assert("draft blocks",verdict({...good,draft:true})==="BLOCKED");
  assert("unknown mergeability blocks",verdict({...good,mergeable:null})==="BLOCKED");
  assert("non-main blocks",verdict({...good,baseRef:"experiment"})==="BLOCKED");
  assert("policy files require review",verdict(file("docs/curriculum/gold/README.md"))==="REVIEW_REQUIRED");
  assert("product files require review",verdict(file("site/data/q.js"),{...policy,allowed:["site/"]})==="REVIEW_REQUIRED");
  assert("active Grade 9 rejected",verdict(file("site/data/g9-ch3.js"),{...policy,allowed:["site/"]})==="REJECT");
  assert("optional failing check requires review",verdict({...good,checks:[...good.checks,{...good.checks[0],name:"other",id:2,conclusion:"failure"}]})==="REVIEW_REQUIRED");
  const report=evaluate(good,policy);
  assert("no merge or academic certification",report.mergeAuthorized===false&&report.academicCertified===false);
  assert("CLI parses repeated scope and trusted checks",parseArgs(["--pr","42","--allow","docs/","--allow","README.md","--require","123:gate"]).allowed.length===2);
  const raw={head:{sha:H},base:{sha:B,ref:"main"},state:"open",draft:false,mergeable:true,changed_files:1};
  const requests=[];
  const mock=async path=>{requests.push(path);if(path.includes("/files?"))return good.files;if(path.includes("/check-runs?"))return {total_count:1,check_runs:good.checks};return raw;};
  const collected=await collect(mock,"example/repo",42);
  assert("mock REST snapshot matches expected",collected.complete&&collected.stable&&verdict(collected)==="EVIDENCE_READY");
  assert("collector pins check retrieval to exact SHA",requests.some(p=>p.includes("/commits/"+H+"/check-runs")));
  let reads=0;
  const drift=await collect(async path=>path.includes("/files?")?good.files:path.includes("/check-runs?")?{total_count:1,check_runs:good.checks}:++reads===1?raw:{...raw,head:{sha:"c".repeat(40)}},"example/repo",42);
  assert("collector detects head drift",!drift.stable&&verdict(drift)==="BLOCKED");
  const empty=await collect(async path=>path.includes("/files?")?[]:path.includes("/check-runs?")?{total_count:1,check_runs:good.checks}:raw,"example/repo",42);
  assert("collector detects missing files",!empty.complete&&verdict(empty)==="BLOCKED");
  const many=Array.from({length:101},(_,i)=>({filename:"docs/file"+i+".md",status:"modified"}));
  const paged=await collect(async path=>path.includes("/files?")?(path.endsWith("page=1")?many.slice(0,100):many.slice(100)):path.includes("/check-runs?")?{total_count:1,check_runs:good.checks}:{...raw,changed_files:101},"example/repo",42);
  assert("collector paginates file inventory",paged.complete&&paged.files.length===101&&verdict(paged)==="EVIDENCE_READY");
  let threw=false;try{await collect(mock,"../repo",42);}catch{threw=true;}
  assert("invalid repository rejected before request",threw);
  return tests;
}

test("GOLD SENTINEL deterministic and mock-API assertions", async () => { const cases = await runTests(); for (const name of cases) process.stdout.write("PASS "+name+"\n"); });
