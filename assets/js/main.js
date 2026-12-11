(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var A=0,W=1,SK=0;var NAMES=['Merino everyday','Fine merino office','Merino hiker','Technical runner','Cosy lounge'];
function bl(){var wool=[55,60,65,40,70][A],syn=[0,0,0,25,0][A],cot=[15,10,0,0,0][A];if(W===0){wool-=15;syn+=A===3?10:5;cot+=A===3?0:10;}if(W===2){wool+=12;cot=Math.max(0,cot-10);}if(W===3){wool+=6;cot=0;syn+=4;}
 if(SK===1){cot=0;}var ny=A===2?25:A===3?18:20,el=A===4?2:3;var rest=100-ny-el;var t=wool+syn+cot;wool=Math.round(wool/t*rest);syn=Math.round(syn/t*rest);cot=rest-wool-syn;
 var P=[['Merino wool',wool,'#C0673E'],['Nylon',ny,'#6B4E71'],['Polyester',syn,'#93A56F'],['Cotton',cot,'#D9C9A6'],['Elastane',el,'#2E2430']].filter(function(x){return x[1]>0;});
 $('bl-n').textContent=(W===2?'Thick ':W===0?'Light ':'')+NAMES[A].toLowerCase().replace(/^./,function(c){return c.toUpperCase();});
 $('bl-l').innerHTML=P.map(function(x){return '<li><span><b>'+x[0]+'</b>'+x[1]+'%</span><i><b style="width:'+x[1]+'%;background:'+x[2]+'"></b></i></li>';}).join('');
 var h1=wool/100*220,h2=ny/100*220;$('bl-r1').setAttribute('height',220);$('bl-r2').setAttribute('y',h1);$('bl-r2').setAttribute('height',h2);$('bl-r3').setAttribute('y',h1+h2);$('bl-r3').setAttribute('height',220-h1-h2);
 var cush=A===2?(W===2?'Full cushion':'Medium cushion'):A===3?'Light cushion under the forefoot':A===1?'No cushion, thin knit':A===4?'Plush terry loop':'Light cushion';
 $('bl-x').textContent=cush+'. '+(SK?'Fine merino with no cotton for sensitive skin. ':'')+(W===3?'Wool keeps feet warm even when damp. ':W===0?'A lighter knit breathes better in heat. ':'');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('bl-n')){grp('bl-a',function(v){A=+v;},bl);grp('bl-b',function(v){W=+v;},bl);grp('bl-c',function(v){SK=+v;},bl);bl();}
var U='cm';function r2(x){return Math.round(x*2)/2;}
function sz(){var v=+$('sz-l').value,cm=U==='cm'?v:v*2.54;$('sz-lv').textContent=U==='cm'?v.toFixed(1)+' cm':v.toFixed(2)+' in';var mn=U==='cm'?18:7,mx=U==='cm'?32:12.5;$('sz-fill').style.width=((v-mn)/(mx-mn)*100)+'%';
 var eu=r2(cm*1.5+1.5),usm=r2(cm/2.54*3-22),usw=r2(cm/2.54*3-20.5),uk=r2(usm-.5);var sock=cm<22?'Small (S)':cm<24.5?'Medium (M)':cm<27?'Large (L)':cm<29.5?'Extra large (XL)':'XXL';var ss=Math.round(cm/2.54*2)/2;
 var out=[['EU shoe',eu],['UK shoe',Math.max(1,uk)],['US men',Math.max(1,usm)],['US women',Math.max(4,usw)],['US sock size',ss]];
 $('sz-o').innerHTML='<div class="yn-hl"><span>Look for sock size</span><b>'+sock+'</b></div>'+out.map(function(x){return '<div><span>'+x[0]+'</span><b>'+x[1]+'</b></div>';}).join('');}
if($('sz-l')){$('sz-l').addEventListener('input',sz);grp('sz-u',function(v){var cur=+$('sz-l').value;if(v===U)return;U=v;var el=$('sz-l');if(U==='in'){el.min=7;el.max=12.5;el.step=.05;el.value=(cur/2.54).toFixed(2);}else{el.min=18;el.max=32;el.step=.5;el.value=r2(cur*2.54);}},sz);sz();}
})();
