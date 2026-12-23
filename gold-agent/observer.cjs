"use strict";
// GOLD SENTINEL V1. Read-only, advisory; no candidate execution or writes.

function validPath(p) {
  return typeof p==="string" && p.length>0 && p.length<=1024 &&
    !p.startsWith("/") && !p.includes("\\") && !/[\x00-\x1f\x7f]/.test(p) &&
    p.split("/").every(s=>s && s!=="." && s!=="..");
}

function scopeMatch(path, allowed) {
  return allowed.some(s=>s.endsWith("/")?path.startsWith(s):path===s);
}

function evaluate(snapshot, policy) {
  const findings=[];
  const add=(level,id,detail)=>findings.push({level,id,detail});
  const hex=s=>typeof s==="string" && /^[a-f0-9]{40}$/.test(s);
  const files=Array.isArray(snapshot.files)?snapshot.files:[];
  const checks=Array.isArray(snapshot.checks)?snapshot.checks:[];
  const paths=[];
  const allowed=Array.isArray(policy.allowed)?policy.allowed:[];
  const required=Array.isArray(policy.required)?policy.required:[];
  if(!hex(snapshot.head)||!hex(snapshot.base)||!snapshot.complete||!snapshot.stable)
    add("BLOCK","OBS-01","Missing, incomplete or stale candidate evidence.");
  if(snapshot.state!=="open"||snapshot.draft!==false||snapshot.mergeable!==true)
    add("BLOCK","OBS-02","PR must be open, non-draft and confirmed mergeable for an evidence-ready recommendation.");
  if(snapshot.baseRef!=="main")
    add("BLOCK","OBS-03","V1 only evaluates recommendations against main.");
  if(!allowed.length||allowed.some(s=>typeof s!=="string"||!validPath(s.endsWith("/")?s.slice(0,-1):s)))
    add("BLOCK","OBS-04","Trusted explicit allowlist of exact files or directory prefixes is required.");
  if(!Number.isInteger(snapshot.changedCount)||snapshot.changedCount!==files.length||!files.length||new Set(files.map(f=>f?.filename)).size!==files.length)
    add("BLOCK","OBS-05","Changed-file inventory is empty, incomplete or duplicated.");
  for(const f of files) {
    if(!f||!validPath(f.filename)||!["added","modified","removed","renamed","copied","changed","unchanged"].includes(f.status)) {
      add("BLOCK","OBS-06","Malformed or unknown changed-file record.");
      continue;
    }
    const list=[f.filename];
    if(f.status==="renamed"||f.status==="copied") {
      if(!validPath(f.previous_filename)) add("BLOCK","OBS-06","Missing previous path: "+f.filename);
      else list.push(f.previous_filename);
    } else if(f.previous_filename) {
      if(!validPath(f.previous_filename)) add("BLOCK","OBS-06","Invalid previous path: "+f.filename);
      else list.push(f.previous_filename);
    }
    for(const path of list) {
      paths.push(path);
      if(allowed.length&&!scopeMatch(path,allowed)) add("REJECT","PF-08","Outside explicit scope: "+path);
      const low=path.toLowerCase();
      if(/^(site|development)\//.test(low)&&/(^|[\/_. -])(g9|grade[-_ ]?9|class[-_ ]?9)(?=$|[\/_. -])/.test(low))
        add("REJECT","OBS-07","Active Grade 9 path requires owner resolution: "+path);
      if(/^(?:\.github\/|gold-agent\/|docs\/curriculum\/gold\/|docs\/curriculum\/guru\/)/.test(low)||
        /(?:^|\/)(agents\.md|codeowners|package-lock\.json|package\.json|triggle_master_prompt\.md|zen-micro-v2\.md)$/.test(low)||
        /(?:hyperdrive|review_gate|production\.env|access-policy|release-gate)/i.test(low))
        add("REVIEW","OBS-08","Policy, execution or release-sensitive path needs human review: "+path);
      if(/(?:^|\/)(?:tests?|__tests__)(?:\/|$)|(?:^|\/)test[_-]|\.test\.[^.]+$|\.spec\.[^.]+$/i.test(path))
        add("REVIEW","PF-09","Test changes need independent review for weakened coverage: "+path);
      if(!(low==="readme.md"||(/^docs\//.test(low)&&/\.(md|txt)$/.test(low))))
        add("REVIEW","OBS-09","Non-documentation change needs independent substantive review: "+path);
    }
  }
  const seen=new Set();
  if(!required.length) add("BLOCK","OBS-10","No trusted required check names/app IDs supplied; CI coverage cannot be inferred.");
  for(const req of required) {
    if(!req||!Number.isSafeInteger(req.appId)||req.appId<=0||typeof req.name!=="string"||!req.name.trim()) {
      add("BLOCK","OBS-10","Invalid required-check policy entry.");
      continue;
    }
    const key=req.appId+":"+req.name;
    if(seen.has(key)) {add("BLOCK","OBS-10","Duplicate required check: "+key);continue;}
    seen.add(key);
    const matching=checks.filter(c=>c&&c.name===req.name&&c.app?.id===req.appId&&c.head_sha===snapshot.head);
    if(matching.length!==1) {
      add("BLOCK","OBS-11","Missing or ambiguous exact-head check: "+key);
      continue;
    }
    const c=matching[0];
    if(c.status==="completed"&&["failure","timed_out","action_required","startup_failure"].includes(c.conclusion))
      add("REJECT","OBS-12","Required check failed: "+key+" ("+c.conclusion+")");
    else if(c.status!=="completed"||c.conclusion!=="success")
      add("BLOCK","OBS-13","Required check not successful: "+key+" ("+c.status+"/"+c.conclusion+")");
  }
  for(const c of checks) {
    if(c&&c.head_sha===snapshot.head&&c.status==="completed"&&["failure","timed_out","action_required","startup_failure"].includes(c.conclusion))
      add("REVIEW","OBS-14","Observed failing check (including non-required): "+String(c.name));
  }
  const verdict=findings.some(f=>f.level==="REJECT")?"REJECT":
    findings.some(f=>f.level==="BLOCK")?"BLOCKED":
    findings.some(f=>f.level==="REVIEW")?"REVIEW_REQUIRED":"EVIDENCE_READY";
  return {version:"1.0.0-observer",repository:snapshot.repository,pr:snapshot.pr,base:snapshot.base,head:snapshot.head,
    observedAt:snapshot.observedAt,verdict,advisoryOnly:true,mergeAuthorized:false,academicCertified:false,
    findings,changedPaths:[...new Set(paths)].sort(),requiredChecks:required,
    observedChecks:checks.map(c=>({name:c?.name,appId:c?.app?.id,head:c?.head_sha,status:c?.status,conclusion:c?.conclusion,id:c?.id,url:c?.html_url})),
    limitations:["Scope and checks are operator-supplied, not inferred from branch protection.","No mathematical, teacher-review, bilingual, visual or deployment certification.","Path heuristics do not establish absence of forbidden content; inspect diffs independently.","PR is a point-in-time observation; recheck exact revision before any decision."]};
}

async function collect(get, repository, pr) {
  if(!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository)||
    repository.split("/").some(s=>s==="."||s==="..")||!Number.isSafeInteger(pr)||pr<=0)
    throw Error("Invalid repository or PR number.");
  const root="/repos/"+repository;
  const p=await get(root+"/pulls/"+pr);
  const head=p.head?.sha, base=p.base?.sha;
  if(!/^[a-f0-9]{40}$/.test(head||"")||!/^[a-f0-9]{40}$/.test(base||"")) throw Error("Invalid commit identity in GitHub response.");
  const files=[],checks=[];
  let fileComplete=false,checkComplete=false;
  if(Number.isInteger(p.changed_files)&&p.changed_files<=3000&&p.changed_files>=0) {
    for(let page=1;page<=31;page++) {
      const batch=await get(root+"/pulls/"+pr+"/files?per_page=100&page="+page);
      if(!Array.isArray(batch)) throw Error("Invalid changed-file response.");
      files.push(...batch);
      if(batch.length<100||files.length>=p.changed_files) {fileComplete=files.length===p.changed_files;break;}
    }
  }
  for(let page=1;page<=30;page++) {
    const data=await get(root+"/commits/"+head+"/check-runs?filter=latest&per_page=100&page="+page);
    if(!Array.isArray(data.check_runs)||!Number.isInteger(data.total_count)) throw Error("Invalid check-run response.");
    checks.push(...data.check_runs);
    if(data.check_runs.length<100||checks.length>=data.total_count) {
      checkComplete=checks.length===data.total_count&&new Set(checks.map(c=>c.id)).size===checks.length;break;
    }
  }
  const after=await get(root+"/pulls/"+pr);
  const stable=after.head?.sha===head&&after.base?.sha===base&&after.changed_files===p.changed_files&&
    after.state===p.state&&after.draft===p.draft&&after.base?.ref===p.base?.ref;
  return {repository,pr,head,base,baseRef:p.base?.ref,state:p.state,draft:p.draft,mergeable:after.mergeable,
    changedCount:p.changed_files,files,checks,complete:fileComplete&&checkComplete,stable,observedAt:new Date().toISOString()};
}

function makeClient(token) {
  return async function get(path) {
    if(!path.startsWith("/repos/")||path.includes("://")) throw Error("Unexpected API path.");
    const headers={Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"gold-sentinel-observer-v1"};
    if(token) headers.Authorization="Bearer "+token;
    const response=await fetch("https://api.github.com"+path,{method:"GET",headers,redirect:"error",signal:AbortSignal.timeout(20000)});
    if(!response.ok) throw Error("GitHub read failed (HTTP "+response.status+"). Check read-only access and rate limits.");
    return response.json();
  };
}

function parseArgs(args) {
  const out={repository:"vigneswaranmba20-afk/Triggle",pr:null,allowed:[],required:[],help:false};
  for(let i=0;i<args.length;i++) {
    const k=args[i];
    if(k==="--help") {out.help=true;continue;}
    const v=args[++i];if(!v||v.startsWith("--")) throw Error("Missing value for "+k);
    if(k==="--repo")out.repository=v;
    else if(k==="--pr")out.pr=Number(v);
    else if(k==="--allow")out.allowed.push(v);
    else if(k==="--require") {
      const m=/^([1-9][0-9]*):(.+)$/.exec(v);
      if(!m)throw Error("--require needs APP_ID:CHECK_NAME.");
      out.required.push({appId:Number(m[1]),name:m[2]});
    } else throw Error("Unknown argument: "+k);
  }
  return out;
}

async function main(args) {
  try {
    const config=parseArgs(args);
    if(config.help) {
      process.stdout.write("GOLD SENTINEL V1 — read-only PR observer\nnode gold-agent/observer.cjs --pr NUMBER [--repo OWNER/REPO] [--allow PATH_OR_DIRECTORY/] [--require APP_ID:CHECK_NAME]\nRepeat --allow and --require. Without trusted scope and required checks, report BLOCKED.\nUse GH_TOKEN or GITHUB_TOKEN with read-only repository permissions. No writes or AI calls.\n");
      return 0;
    }
    const snapshot=await collect(makeClient(process.env.GH_TOKEN||process.env.GITHUB_TOKEN),config.repository,config.pr);
    const report=evaluate(snapshot,config);
    process.stdout.write(JSON.stringify(report,null,2)+"\n");
    return report.verdict==="EVIDENCE_READY"?0:report.verdict==="REJECT"?3:2;
  } catch(e) {
    process.stdout.write(JSON.stringify({version:"1.0.0-observer",verdict:"BLOCKED",advisoryOnly:true,mergeAuthorized:false,academicCertified:false,error:String(e?.message||"Unknown read error")},null,2)+"\n");
    return 2;
  }
}

module.exports = {evaluate, collect, parseArgs};
if (require.main === module) main(process.argv.slice(2)).then(code => { process.exitCode = code; });
