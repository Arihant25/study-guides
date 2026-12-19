(function(){
  var root=document.documentElement, $=function(s,e){return [].slice.call((e||document).querySelectorAll(s))};
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}
  // theme
  var btn=document.getElementById('theme'), order=['auto','light','dark'], mode=get('pois-theme')||'auto';
  function paint(){ mode==='auto'?root.removeAttribute('data-theme'):root.setAttribute('data-theme',mode); btn.textContent='Theme: '+mode; }
  paint();
  btn.addEventListener('click',function(){ mode=order[(order.indexOf(mode)+1)%3]; set('pois-theme',mode==='auto'?null:mode); paint(); });
  // ticked questions, kept in this browser
  var done={}; try{ done=JSON.parse(get('pois-done')||'{}')||{}; }catch(e){}
  function show(){
    $('[data-tick]').forEach(function(b){ b.setAttribute('aria-pressed',!!done[b.dataset.tick]); });
    $('.qlist li').forEach(function(l){ l.classList.toggle('on',!!done[l.dataset.q]); });
    $('[data-count]').forEach(function(s){ s.textContent=Object.keys(done).filter(function(k){return k.indexOf(s.dataset.count+'.')===0}).length; });
  }
  $('[data-tick]').forEach(function(b){ b.addEventListener('click',function(){ var k=b.dataset.tick; if(done[k]) delete done[k]; else done[k]=1; set('pois-done',JSON.stringify(done)); show(); }); });
  show();
  // question filter
  var fs=$('[data-filter]');
  fs.forEach(function(b){ b.addEventListener('click',function(){
    var on=b.getAttribute('aria-pressed')!=='true'; fs.forEach(function(x){x.setAttribute('aria-pressed',x===b&&on)});
    $('.qlist li').forEach(function(l){ l.hidden=on&&l.dataset.type!==b.dataset.filter; });
    $('.bank').forEach(function(s){ s.hidden=!s.querySelector('li:not([hidden])'); });
  }); });
  // menus close after a jump, a click outside or Escape
  var menus=$('details.menu');
  document.addEventListener('click',function(e){ menus.forEach(function(m){ if(!m.contains(e.target)||e.target.closest('.drop a')) m.open=false; }); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') menus.forEach(function(m){ if(m.open){ m.open=false; m.querySelector('summary').focus(); } }); });
  // "Close all explanations", shown only while one is open
  $('.ansb,.box.exam').forEach(function(box){
    var w=$('details.why',box); if(w.length<2) return;
    var b=document.createElement('button'); b.type='button'; b.className='closeall'; b.textContent='Close all explanations'; b.hidden=true; box.appendChild(b);
    function up(){ b.hidden=!w.some(function(d){return d.open}); }
    w.forEach(function(d){d.addEventListener('toggle',up)});
    b.addEventListener('click',function(){ w.forEach(function(d){d.open=false}); up(); box.scrollIntoView({block:'nearest'}); });
  });
  // section being read
  var map={}; $('#side a').forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){ es.forEach(function(en){ if(!en.isIntersecting||!map[en.target.id]) return;
      $('#side a.on').forEach(function(a){a.classList.remove('on')}); map[en.target.id].classList.add('on'); }); },{rootMargin:'-10% 0px -78% 0px'});
    $('main h2[id]').forEach(function(h){io.observe(h)});
  }
  // red bar over the masthead, neutral bar over the notes
  var bar=document.querySelector('.bar'), mast=document.querySelector('.mast'), tc=document.querySelector('meta[name="theme-color"]');
  function tint(){ var on=mast.getBoundingClientRect().bottom<=bar.offsetHeight; bar.classList.toggle('stuck',on);
    tc.content=getComputedStyle(root).getPropertyValue(on?'--paper':'--tomato').trim(); }
  addEventListener('scroll',tint,{passive:true}); addEventListener('resize',tint); btn.addEventListener('click',tint); tint();
  var top=document.getElementById('totop');
  function sc(){ top.classList.toggle('show',scrollY>1200); } addEventListener('scroll',sc,{passive:true}); sc();
  top.addEventListener('click',function(){ scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); });
  // print with every answer open
  var opened=[]; addEventListener('beforeprint',function(){ opened=$('main details:not([open])'); opened.forEach(function(d){d.open=true}); });
  addEventListener('afterprint',function(){ opened.forEach(function(d){d.open=false}); });
  // one-time pad demo
  var pad=document.getElementById('pad'); if(pad){
    var inp=pad.querySelector('input'), key=[];
    function bits(n){ return ('0000000'+n.toString(2)).slice(-8); }
    function fresh(){ key=[].slice.call(crypto.getRandomValues(new Uint8Array(4))); }
    function row(c,v){ pad.querySelector(c).textContent=v.map(bits).join(' '); }
    function draw(){ var m=inp.value.replace(/[^\x20-\x7e]/g,'').slice(0,4).split('').map(function(c){return c.charCodeAt(0)}), k=key.slice(0,m.length);
      row('.pm',m); row('.pk',k); row('.pc',m.map(function(x,i){return x^k[i]})); }
    inp.addEventListener('input',draw); pad.querySelector('button').addEventListener('click',function(){fresh();draw()}); fresh(); draw();
  }
})();
