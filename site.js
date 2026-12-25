(()=>{const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.06});
document.querySelectorAll('.rv,.room').forEach(el=>RM?el.classList.add('in'):io.observe(el));
const par=[...document.querySelectorAll('.phero-bg,.band img')],prog=document.querySelector('.prog i');let tk=false;
function f(){tk=false;const vh=innerHeight;if(!RM)par.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const c=(r.top+r.height/2-vh/2)/vh;el.style.setProperty('--py',(c*-60).toFixed(1)+'px')});
if(prog){const h=document.documentElement.scrollHeight-vh;prog.style.width=(h>0?scrollY/h*100:0)+'%'}}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(f)}},{passive:true});f();
const q=document.querySelector('[data-filter]');if(q){const cards=[...document.querySelectorAll('.pg .card')],cnt=document.querySelector('.hub-count');
const up=()=>{const v=q.value.trim().toLowerCase();let n=0;cards.forEach(c=>{const ok=!v||c.textContent.toLowerCase().includes(v);c.hidden=!ok;if(ok)n++});cnt.textContent=n+' of '+cards.length+' shown'};q.addEventListener('input',up);up();}
document.querySelectorAll('form[data-mailto]').forEach(fm=>fm.addEventListener('submit',e=>{e.preventDefault();if(!fm.reportValidity())return;const fd=new FormData(fm);let body='';for(const [k,v] of fd.entries()){if(k==='pdpa_consent'||k==='marketing_consent')continue;body+=k+': '+v+'\n'}body+='pdpa_consent: yes\nmarketing_consent: '+(fd.get('marketing_consent')==='yes'?'yes':'no')+'\nconsent_timestamp: '+new Date(Date.now()+288e5).toISOString().slice(0,19)+'+08:00\n';
location.href='mailto:solidhomesbyemmeline@gmail.com?subject='+encodeURIComponent('Website enquiry: '+document.title.split('|')[0].trim())+'&body='+encodeURIComponent(body)}));
})();

/* Maisonfav v10c (preview, 25 Dec 2026): article drop cap placement. Visual only; no copy is changed. */
(function(){
  var body=document.querySelector('.art-body'); if(!body) return;
  var callout=body.querySelector('aside.callout');
  var secs=[].slice.call(body.children).filter(function(e){return e.tagName==='SECTION';});
  var target=null, sawTable=false;
  var F=Node.DOCUMENT_POSITION_FOLLOWING;
  function ok(p){
    if(p.closest('aside,table,dl,ul,ol,figure')||p.classList.contains('legal-note')||p.classList.contains('lab')) return false;
    if(p.closest('.sh')) return false;
    var t=(p.textContent||'').trim(); if(!t||/^\d+$/.test(t)) return false;
    if(/^[\u2022\u00b7\-\u2013]/.test(t)) return false;
    if(/^(VL|BRS|FRS)\s*=/.test(t)) return false;
    var kids=[].slice.call(p.childNodes).filter(function(n){return n.nodeType!==3||n.textContent.trim();});
    if(kids.length===1&&kids[0].nodeType===1&&/^(STRONG|B)$/.test(kids[0].tagName)) return false;
    return true;
  }
  for(var i=0;i<secs.length&&!target;i++){
    var sec=secs[i];
    if(callout&&sec.contains(callout)){
      var after=[].slice.call(sec.querySelectorAll('p')).filter(function(p){return callout.compareDocumentPosition(p)&F;});
      for(var j=0;j<after.length;j++){ if(ok(after[j])){target=after[j];break;} }
      continue;
    }
    if(!callout&&i===0){
      var ps=[].slice.call(sec.querySelectorAll('.sec-in > p'));
      for(var k=0;k<ps.length;k++){ var t0=ps[k].textContent.trim(); if(/min read/.test(t0)||/^Updated\b/.test(t0)) continue; if(ok(ps[k])){target=ps[k];break;} }
      continue;
    }
    var tbl=sec.querySelector('.tbl,table');
    var cand=[].slice.call(sec.querySelectorAll('.sec-in p'));
    for(var m=0;m<cand.length;m++){
      var p=cand[m];
      if(tbl&&(tbl.compareDocumentPosition(p)&F)) break; /* stop at a table */
      if(ok(p)){target=p;break;}
    }
    if(!target&&tbl){ sawTable=true; break; } /* a table comes before any intro paragraph: fall back to the Quick Answer paragraph */
  }
  if(!target&&sawTable&&callout){
    var cp=[].slice.call(callout.querySelectorAll('p')).filter(function(p){return (p.textContent||'').trim()!=='Quick Answer'&&!p.classList.contains('legal-note')&&!/^\s*Key stat/.test(p.textContent);});
    target=cp[0]||null;
  }
  if(target){ body.classList.add('oc-drop-js'); target.classList.add('oc-drop'); }
})();
