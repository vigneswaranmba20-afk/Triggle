'use strict';
const assert=require('node:assert/strict'),os=require('node:os');
function workerCount(env=process.env,cpu=os.availableParallelism(),bytes=os.totalmem()) {
  return env.HYPERDRIVE_TURBO_WORKERS==='2'&&cpu>=4&&bytes>=7*1024**3?2:1;
}
function partitions(rows,count) {
  assert([1,2].includes(count),'Unsupported worker count');
  assert(Array.isArray(rows)&&rows.length>0,'Missing notation fixtures');
  // Curriculum is loaded in a separate node:vm realm. Array.from creates a
  // local array without changing fixture identity or order.
  const ids=Array.from(rows,row=>row.id);
  assert(ids.every(id=>typeof id==='string'&&id.length>0),'Invalid fixture identity');
  assert.equal(new Set(ids).size,ids.length,'Duplicate notation fixture');
  const groups=Array.from({length:Math.min(count,rows.length)},()=>[]);
  rows.forEach((row,i)=>groups[i%groups.length].push(row));
  assert.deepEqual(groups.flat().map(row=>row.id).sort(),ids.slice().sort());
  return groups;
}
module.exports={workerCount,partitions};
