// Headless Chromium review of the baseline app. Usage: node review-tour.cjs <path-to-index.html>
// Records JS errors, overflow, small controls and per-view stats. Not a real-device test.
const {chromium}=require('playwright');
(async()=>{
  const file=require('path').resolve(process.argv[2]||'index.html');
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
  p.setDefaultTimeout(5000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+file,{waitUntil:'load'});await p.waitForTimeout(1000);
  const home=await p.evaluate(()=>({title:document.title,release:document.body.dataset.release||null,
    overflowX:document.documentElement.scrollWidth>innerWidth,imgsNoAlt:[...document.images].filter(i=>!i.hasAttribute('alt')).length,
    unnamedButtons:[...document.querySelectorAll('button')].filter(x=>!(x.innerText.trim()||x.getAttribute('aria-label'))).length,
    under44:[...document.querySelectorAll('button,a')].filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height<44}).length}));
  const views={};
  for(const v of ['home','discover','dates','builder','beach','saved','trends']){
    await p.evaluate(v=>nav(v),v);await p.waitForTimeout(400);
    views[v]=await p.evaluate(()=>({height:document.body.scrollHeight,overflowX:document.documentElement.scrollWidth>innerWidth,
      firstLine:(document.getElementById('app').innerText.match(/\d+ places[^\n]*|\d+ dates[^\n]*/)||[null])[0]}));}
  console.log(JSON.stringify({viewport:'390x844',home,views,pageErrors:errs},null,2));await b.close();})();
