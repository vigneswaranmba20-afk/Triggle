'use strict';
const assert = require('node:assert/strict');

// Preserve the complete option body, including punctuation. Verify the source
// ordering independently before mapping the printed letters to positions.
function numberedChoices(source,lang) {
  if(!source.length) return [];
  assert.equal(source.length,4);
  return source.map((value,index)=>{
    const letter = (lang==='ta'?'அஆஇஈ':'ABCD')[index];
    const prefix = '('+letter+') ';
    assert.equal(value.slice(0,prefix.length),prefix);
    return '('+(index+1)+')'+value.slice(prefix.length);
  });
}
module.exports={numberedChoices};
