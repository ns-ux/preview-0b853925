// Agent pages: framing switch (preview only) and the typed-name demo
(function(){
  document.querySelectorAll('.agp-switch button').forEach(function(b){b.addEventListener('click',function(){
    document.body.dataset.frame=b.dataset.set;
    document.querySelectorAll('.agp-switch button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  })});
  var run=document.getElementById('agp-run'); if(!run) return;
  var steps=[].slice.call(run.children), blks=[].slice.call(document.querySelectorAll('.agp-blk')), timers=[];
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function setName(n){
    n=(n||'').trim()||window.AGP_DEF||'Maira Mediterranean Grill';
    document.querySelectorAll('[data-rn]').forEach(function(e){e.textContent=n});
    var u=n.toLowerCase().replace(/[^a-z0-9]+/g,'').slice(0,40)||'yourrestaurant';
    document.querySelectorAll('[data-ru]').forEach(function(e){e.textContent=u+'.com'});
  }
  function play(){
    timers.forEach(clearTimeout); timers=[];
    setName(document.getElementById('agp-name').value);
    steps.forEach(function(s){s.className=''}); blks.forEach(function(b){b.classList.remove('in')});
    if(reduce){steps.forEach(function(s){s.className='ok'});blks.forEach(function(b){b.classList.add('in')});return}
    steps.forEach(function(s,i){
      timers.push(setTimeout(function(){s.className='on'},i*1300));
      timers.push(setTimeout(function(){s.className='ok';blks.forEach(function(b){if(+b.dataset.k===i)b.classList.add('in')})},i*1300+1100));
    });
  }
  document.getElementById('agp-form').addEventListener('submit',play);
  var seen=false;
  new IntersectionObserver(function(es){if(es[0].isIntersecting&&!seen){seen=true;play()}},{threshold:.3}).observe(run);
})();
// Live character: eyes follow the pointer, tap to plate a dish, celebrates when the demo finishes
(function(){
  var ch=document.getElementById('agp-char'); if(!ch) return;
  var say=document.getElementById('agp-say'), reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var poses={}; ch.querySelectorAll('.agp-pose').forEach(function(p){poses[p.dataset.pose]=p});
  // mark pupils and their highlights so they can move
  ch.querySelectorAll('[id$="-face"] ellipse').forEach(function(e){
    var rx=+e.getAttribute('rx'); if(rx<6) e.setAttribute('data-eye','');
  });
  var lines=(ch.dataset.lines||'Order up!|Home page plated.|Menu page, hot.|One catering page, coming up.|Search pages served.').split('|'), li=0, t1,t2;
  function pose(n){for(var k in poses) poses[k].hidden=(k!==n); ch.classList.toggle('is-done',n==='done')}
  function plate(text){
    ch.classList.remove('is-playing','jump'); void ch.offsetWidth; ch.classList.add('is-playing'); if(!reduce) ch.classList.add('jump');
    if(say){say.textContent=text||lines[li++%lines.length]; say.classList.add('on'); clearTimeout(t1); t1=setTimeout(function(){say.classList.remove('on')},1800)}
  }
  function celebrate(){pose('done'); plate(ch.dataset.done||'Your site is ready for your OK.'); clearTimeout(t2); t2=setTimeout(function(){pose('working')},5200)}
  ch.addEventListener('click',function(){pose('working'); plate()});
  if(!reduce) addEventListener('pointermove',function(e){
    var r=ch.getBoundingClientRect(), dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height*.5);
    var d=Math.hypot(dx,dy)||1, m=Math.min(1,d/260)*2.6, x=dx/d*m, y=dy/d*m-1.2;
    ch.querySelectorAll('[data-eye]').forEach(function(el){el.style.transform='translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px)'});
  },{passive:true});
  // react to the demo: plate on each finished step, celebrate at the end
  var run=document.getElementById('agp-run');
  if(run) new MutationObserver(function(ms){ms.forEach(function(m){
    if(m.target.className!=='ok') return;
    var i=[].indexOf.call(run.children,m.target);
    if(i===run.children.length-1) celebrate();
  })}).observe(run,{subtree:true,attributes:true,attributeFilter:['class']});
  setTimeout(function(){plate(ch.dataset.hello||'Hi, I’m the Builder.')},900);
})();
// Personalisation: name, cuisine and goal rewrite the page
(function(){
  var vals=document.getElementById('agp-vals'); if(!vals) return;
  var C={
    med:{rn:'Maira Mediterranean Grill',dish:'shawarma',dish2:'kabob plate',ph:['kabob-plate','kabob-plate','shawarma','falafel','salad'],dn:['Mixed grill kabob plate','Chicken shawarma plate','Falafel plate','House salad'],tg:['Kabobs near me','Best shawarma','Mediterranean catering','Falafel delivery']},
    pizza:{rn:'MOB Pizza',dish:'pizza',dish2:'margherita',ph:['pizza','pizza','pizza-slice','salad','plated'],dn:['Margherita pizza','Pepperoni slice','House salad','Chef’s special'],tg:['Pizza near me','Best margherita','Pizza catering','Pizza delivery']},
    thai:{rn:'Thai Ginger',dish:'pad thai',dish2:'green curry',ph:['thai-pad-thai','thai-pad-thai','thai-green-curry','thai-tom-yum','thai-mango-sticky-rice'],dn:['Pad thai','Green curry','Tom yum soup','Mango sticky rice'],tg:['Pad thai near me','Best green curry','Thai catering','Thai delivery']},
    sushi:{rn:'Wicked Sushi, Burgers, Bowls',dish:'sushi',dish2:'chef’s roll',ph:['sushi-set','sushi-set','sushi','salad','sushi-set'],dn:['Chef’s sushi set','Salmon nigiri','Seaweed salad','Spicy tuna roll'],tg:['Sushi near me','Best omakase','Sushi catering','Sushi delivery']},
    mexican:{rn:'Tacos El Pastor',dish:'tacos',dish2:'taco plate',ph:['tacos-plate','tacos-plate','tacos','tacos-dark','salad'],dn:['Tacos al pastor','Street tacos','Carne asada tacos','House salad'],tg:['Tacos near me','Best al pastor','Taco catering','Taco delivery']},
    icecream:{rn:'Kwality Ice Cream',dish:'sundae',dish2:'strawberry sundae',ph:['icecream-sundae','icecream-sundae','icecream-cone','icecream-scoops','icecream-kulfi'],dn:['Strawberry sundae','Chocolate cone','Vanilla scoops','Pistachio kulfi'],tg:['Ice cream near me','Best sundae','Ice cream cakes','Dessert delivery']}
  };
  var n2=document.getElementById('agp-n2'), demoName=document.getElementById('agp-name'), heroForm=document.getElementById('agp-hero-form');
  function flash(el){el.classList.remove('agp-flash');void el.offsetWidth;el.classList.add('agp-flash')}
  function setName(v){
    v=(v||'').trim(); var shown=v||window.AGP_DEF||'Maira Mediterranean Grill';
    document.querySelectorAll('[data-rn]').forEach(function(e){var t=(e.tagName==='EM'&&!v)?'your restaurant':shown; if(e.textContent!==t){e.textContent=t; if(e.tagName==='B')flash(e)}});
    var u=shown.toLowerCase().replace(/[^a-z0-9]+/g,'').slice(0,40);
    document.querySelectorAll('[data-ru]').forEach(function(e){e.textContent=u+'.com'});
    if(demoName&&demoName.value!==v) demoName.value=v; if(n2&&n2.value!==v) n2.value=v;
  }
  function setCuisine(k){
    var c=C[k]; if(!c) return; window.AGP_DEF=c.rn; setName(n2?n2.value:'');
    document.querySelectorAll('#agp-cuisine button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c===k)});
    document.querySelectorAll('[data-dish]').forEach(function(e){e.textContent=c.dish;flash(e)});
    document.querySelectorAll('[data-dish2]').forEach(function(e){e.textContent=c.dish2;flash(e)});
    document.querySelectorAll('[data-ph]').forEach(function(e){e.src='assets/food/'+c.ph[+e.dataset.ph+(e.classList.contains('agp-ph')?0:1)]+'.jpg'});
    document.querySelectorAll('[data-dn]').forEach(function(e){e.textContent=c.dn[+e.dataset.dn]});
    document.querySelectorAll('[data-tg]').forEach(function(e){e.textContent=c.tg[+e.dataset.tg]});
  }
  function setGoal(g){
    document.querySelectorAll('#agp-goal button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.g===g)});
    vals.querySelectorAll('.agp-val').forEach(function(v){v.classList.toggle('pri',v.dataset.goal===g)});
  }
  n2.addEventListener('input',function(){setName(n2.value)});
  if(demoName) demoName.addEventListener('input',function(){setName(demoName.value)});
  document.getElementById('agp-cuisine').addEventListener('click',function(e){var b=e.target.closest('button'); if(b) setCuisine(b.dataset.c)});
  document.getElementById('agp-goal').addEventListener('click',function(e){var b=e.target.closest('button'); if(b) setGoal(b.getAttribute('aria-pressed')==='true'?'':b.dataset.g)});
  if(heroForm) heroForm.addEventListener('submit',function(){setName(heroForm.querySelector('input').value); document.getElementById('can').scrollIntoView({behavior:'smooth'})});
  setName('');
})();

// agents in action: play each scene while it is on screen, replay on a loop
(function(){
  var sc=document.querySelectorAll('.agx-sc');if(!sc.length)return;
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(rm||!('IntersectionObserver' in window)){sc.forEach(function(s){s.classList.add('on')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    var s=e.target;
    if(e.isIntersecting){if(!s._t){s.classList.add('on');s._t=setInterval(function(){s.classList.remove('on');void s.offsetWidth;s.classList.add('on')},9000)}}
    else{clearInterval(s._t);s._t=0;s.classList.remove('on')}
  })},{threshold:.35});
  sc.forEach(function(s){io.observe(s)});
})();

// capability explorer: turn the plain job lists into a tabbed panel
(function(){
  var can=document.querySelector('.agp-can');if(!can)return;
  var gs=[].slice.call(can.querySelectorAll('.agp-cg:not(.agp-cgx)'));if(gs.length<2)return;
  var cta=can.querySelector('.agp-cgx'),hero=document.querySelector('.agp-team .cur img');
  var av=hero?hero.getAttribute('src').replace('-idle-dark','-working-dark'):'';
  var data=gs.map(function(g){return{ic:g.querySelector('.agp-vi').outerHTML,t:g.querySelector('h3').textContent,jobs:[].map.call(g.querySelectorAll('li'),function(l){return l.innerHTML})}});
  var box=document.createElement('div');box.className='agc auto';
  var rail=document.createElement('div');rail.className='agc-rail';rail.setAttribute('role','tablist');
  var pane=document.createElement('div');pane.className='agc-pane';pane.setAttribute('role','tabpanel');
  data.forEach(function(d,i){var b=document.createElement('button');b.type='button';b.className='agc-tab';b.setAttribute('role','tab');
    b.innerHTML=d.ic+'<span><b>'+d.t+'</b><small>'+d.jobs.length+' jobs</small></span>';
    b.addEventListener('click',function(){stop();show(i)});rail.appendChild(b)});
  if(cta){var c=document.createElement('div');c.className='agc-cta';var a=cta.querySelector('a');c.innerHTML='<span>See which of these you are missing today.</span>';if(a){c.appendChild(a)}rail.appendChild(c)}
  var cur=-1,timer=0;
  function show(i){cur=i;[].forEach.call(rail.querySelectorAll('.agc-tab'),function(b,k){b.setAttribute('aria-selected',k===i?'true':'false');if(k===i&&b.scrollIntoView&&innerWidth<=900&&timer===0){}});
    var d=data[i];pane.innerHTML='<div class="agc-ph"><div><small>'+(i+1)+' of '+data.length+'</small><h3>'+d.t+'</h3></div>'+(av?'<img src="'+av+'" alt="">':'')+'</div><ol class="agc-jobs">'+d.jobs.map(function(j,k){return'<li style="--i:'+k+'"><i>'+(k<9?'0':'')+(k+1)+'</i><span>'+j+'</span></li>'}).join('')+'</ol>'}
  function stop(){clearInterval(timer);timer=0;box.classList.remove('auto')}
  box.appendChild(rail);box.appendChild(pane);can.parentNode.replaceChild(box,can);
  var mh=0;data.forEach(function(_,i){show(i);mh=Math.max(mh,pane.offsetHeight)});pane.style.minHeight=mh+'px';show(0);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window)){stop();return}
  var seen=false;new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting&&!seen){seen=true;show(0);timer=setInterval(function(){show((cur+1)%data.length)},5000)}
  })},{threshold:.3}).observe(box);
  box.addEventListener('pointerenter',function(){if(timer)stop()},{once:true});
})();

// builder numbers: commission calculator
(function(){
  var a=document.getElementById('agn-sales'),b=document.getElementById('agn-share');if(!a||!b)return;
  var f=function(n){return'$'+Math.round(n).toLocaleString('en-US')};
  function up(){var m=a.value*(b.value/100)*.3;
    document.getElementById('agn-sales-o').textContent=f(+a.value);document.getElementById('agn-share-o').textContent=b.value+'%';
    document.getElementById('agn-m').textContent=f(m);document.getElementById('agn-y').textContent=f(m*12)}
  a.addEventListener('input',up);b.addEventListener('input',up);up();
})();
