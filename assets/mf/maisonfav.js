/* Homepage v14: menu toggle + enquiry form (staged 12 Dec 2026).
   Form: posts JSON to FormSubmit (email to solidhomesbyemmeline@gmail.com), same service as /reg.js on the early-registration pages.
   Optional Google Apps Script / Sheet hook: set window.REG_SHEET_URL (unset today). Falls back to the visitor's email app, then WhatsApp 8275 4135. */
(function(){
  var b=document.getElementById('burger'),m=document.getElementById('menu'),h=document.querySelector('.nav');
  if(b&&m&&h){
    var set=function(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');};
    b.addEventListener('click',function(){set(!h.classList.contains('open'));});
    m.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
  }
  /* M3 (12 Dec 2026): 'Selling Your Home' card -> /#contact, pre-select 'Selling my home' in the homepage enquiry form */
  document.querySelectorAll('a[data-interest]').forEach(function(a){a.addEventListener('click',function(e){
    var sel=document.querySelector('#home-enquiry select[name=interest]'),v=a.getAttribute('data-interest');
    if(sel){for(var i=0;i<sel.options.length;i++){if(sel.options[i].value===v||sel.options[i].text===v){sel.selectedIndex=i;break}}}
    var c=document.getElementById('contact');
    if(c){e.preventDefault();var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
      c.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'});
      if(history.replaceState)history.replaceState(null,'','#contact');}
  });});
  /* Mobile sticky bar: show only after the hero has scrolled past */
  var sb=document.querySelector('.stickybar'),hero=document.querySelector('.hero');
  if(sb&&hero&&'IntersectionObserver' in window){new IntersectionObserver(function(en){sb.classList.toggle('show',!en[0].isIntersecting&&en[0].boundingClientRect.top<0)},{threshold:0}).observe(hero);}
  else if(sb){sb.classList.add('show');}
  var fm=document.getElementById('home-enquiry');if(!fm)return;
  var TO='solidhomesbyemmeline@gmail.com',SHEET=window.REG_SHEET_URL||'',VERSION='maisonfav-20261212';
  var pad=function(n){return(n<10?'0':'')+n};
  function sgt(){var d=new Date(Date.now()+288e5);return d.toISOString().slice(0,19)+'+08:00'}
  function label(name){var el=fm.querySelector('[name='+name+']');var l=el&&el.closest('label');if(!l)return '';var c=l.cloneNode(true);var tag=c.querySelector('b');if(tag)tag.remove();return c.textContent.replace(/\s+/g,' ').trim()}
  /* m2 (12 Dec 2026): Singapore phone check. 8 digits starting 3/6/8/9, optional +65, spaces/hyphens allowed. */
  var mob=fm.querySelector('input[name=mobile]'),mobErr=document.getElementById('mobile-err');
  var MOB_MSG='Please enter a Singapore number with 8 digits, e.g. 8123 4567.';
  function mobOk(v){var t=String(v||'').trim();if(!/^[+0-9\s-]+$/.test(t))return false;var d=t.replace(/[\s-]/g,'');if(d.indexOf('+65')===0)d=d.slice(3);return /^[3689]\d{7}$/.test(d)}
  function mobCheck(show){if(!mob)return true;var v=mob.value,ok=!v.trim()||mobOk(v);
    mob.setCustomValidity(v.trim()&&!ok?MOB_MSG:'');
    if(mobErr)mobErr.textContent=(show&&v.trim()&&!ok)?MOB_MSG:'';
    if(show&&v.trim()&&!ok)mob.setAttribute('aria-invalid','true');else mob.removeAttribute('aria-invalid');
    return !v.trim()||ok}
  if(mob){mob.addEventListener('input',function(){mobCheck(mob.hasAttribute('aria-invalid'))});mob.addEventListener('blur',function(){mobCheck(true)})}
  fm.addEventListener('submit',async function(e){
    e.preventDefault();
    mobCheck(true);
    if(!fm.reportValidity())return;
    var fd=new FormData(fm);if(fd.get('_honey'))return;
    var msg=fm.querySelector('.form-msg'),btn=fm.querySelector('button[type=submit]');
    var mk=fd.get('marketing_consent')==='yes'?'yes':'no';
    var d={name:fd.get('name'),mobile:fd.get('mobile'),email:fd.get('email'),interest:fd.get('interest'),message:fd.get('message')||'',
      pdpa_consent:'yes',consent_text:label('pdpa_consent'),
      marketing_consent:mk,marketing_consent_text:label('marketing_consent'),consent_text_version:VERSION,
      consent_timestamp:sgt(),consent_timestamp_utc:new Date().toISOString(),page:location.href,
      _subject:'Website enquiry (home): '+fd.get('interest'),_template:'table',_captcha:'false'};
    btn.disabled=true;msg.removeAttribute('data-ok');msg.textContent='Sending…';var ok=false;
    if(SHEET){try{await fetch(SHEET,{method:'POST',mode:'no-cors',body:JSON.stringify(d)});ok=true}catch(_){}}
    try{var r=await fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});var j=await r.json().catch(function(){return {}});if(r.ok&&String(j.success)==='true')ok=true}catch(_){}
    btn.disabled=false;
    if(ok){fm.reset();msg.setAttribute('data-ok','');msg.textContent='Thank you. Emmeline will get back to you soon. For something urgent, WhatsApp 8275 4135.';return}
    var body='';['name','mobile','email','interest','message','pdpa_consent','marketing_consent','consent_text_version','consent_timestamp','page'].forEach(function(k){body+=k+': '+d[k]+'\n'});
    msg.textContent='Opening your email app to send the enquiry. If nothing opens, please WhatsApp 8275 4135.';
    location.href='mailto:'+TO+'?subject='+encodeURIComponent(d._subject)+'&body='+encodeURIComponent(body);
  });
})();
