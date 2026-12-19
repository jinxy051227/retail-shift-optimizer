global.window={};let elements={};global.document={getElementById:id=>elements[id]??={},querySelectorAll:()=>[]}
const assert=require('node:assert/strict'),fs=require('fs')
eval(fs.readFileSync('Retail-Shift.html','utf8').split('<script>')[1].split('</script>')[0]+`
result=solve();view(1);console.log(result.j,result.gaps,result.help,result.low)
assert.deepEqual(Array.from(elements.grid.innerHTML.matchAll(/>([0-3])人</g),m=>+m[1]),result.count)
assert(!result.gaps.length&&!result.help.length&&!result.low.length)
assert.equal(result.j.join('').split('D').length,3)
for(let t=0;t<24;t++){
let jobs=result.j.map(j=>j[t]),n=k=>jobs.filter(x=>x===k).length
assert.equal(n('S'),+(t<22));assert(n('R')>=2&&n('R')<=3);if(peak(t))assert.equal(n('R'),3)
assert.equal(n('M'),+marks.includes(t));assert.equal(n('C'),+(t===23))
}
result.j.forEach((j,i)=>{
assert(!/RRRR|SSSS/.test(j));assert.equal(j.replaceAll('-','').length,A[i][1]);assert.equal(j.includes('BB'),A[i][1]===16)
for(let k of 'RSMCD')if(j.includes(k))assert(people[i].q['RSMCD'.indexOf(k)])
})
assert.equal(clock(23.5),'20:45');assert.equal(clock(1.5),'09:45')
view(0);toggle(0,false);assert(!A[0]&&!result);toggle(0,true);assert(A[0]);view(2)
let cell={dataset:{i:'0',t:'0'},parentNode:{querySelectorAll:()=>[]},classList:{contains:()=>true}};document.elementFromPoint=()=>({closest:()=>cell});$('grid').onpointerdown({target:{closest:()=>cell},preventDefault(){}});cell.dataset.t='4';move({});window.onpointerup();assert.deepEqual(A[0],[4,8]);
people.forEach(p=>p.q[2]=0);assert.equal(solve().help.length,5)
A=A.map((a,i)=>i===0?a:null);assert(solve().gaps.length>0)
console.log('PASS')`)
