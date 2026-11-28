const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const source=readFileSync('js/main.js','utf8');
const start=source.indexOf('  function renderOrderSuccess(order)');
const end=source.indexOf('  function renderOrderHistory()',start);
let focused=false,scrolled=false;
const panel={innerHTML:'',scrollIntoView(){scrolled=true;}};
const context=vm.createContext({
  $:s=>s==='#cart-section'?panel:{focus(){focused=true;}},
  money:n=>n+' VND',
});
vm.runInContext(source.slice(source.indexOf('const esc ='),source.indexOf('// Keep previously'))+source.slice(start,end),context);
context.order={code:'VS-123',name:'<img src=x onerror=alert(1)>',phone:'0912345678',address:'A & B',timeslot:'Giao nhanh 2H',payment:'COD',total:50000};
vm.runInContext('renderOrderSuccess(order)',context);
for(const label of ['Người nhận:','Địa chỉ nhận:','Khung giờ giao:','Phương thức:','Tổng thanh toán:','VS-123','50000 VND'])assert.ok(panel.innerHTML.includes(label),label);
assert.ok(panel.innerHTML.includes('&lt;img src=x onerror=alert(1)&gt;'));
assert.ok(panel.innerHTML.includes('A &amp; B'));
assert.ok(!panel.innerHTML.includes('<img'));
assert.ok(panel.innerHTML.includes('href="products.html"'));
assert.ok(panel.innerHTML.includes('href="account.html"'));
assert.ok(focused&&scrolled);
console.log('PASS order confirmation details, escaped customer input, navigation and focus');
