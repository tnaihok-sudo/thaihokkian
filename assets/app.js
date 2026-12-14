(function(){
  var player=new Audio(), queue=[], curBtn=null, playAllList=null;
  function stop(){ player.pause(); queue=[]; if(curBtn){curBtn.classList.remove('playing');curBtn=null;} }
  function next(){
    if(queue.length){ player.src=queue.shift(); player.play().catch(function(){next();}); return; }
    if(curBtn){curBtn.classList.remove('playing');curBtn=null;}
    if(playAllList&&playAllList.length){ setTimeout(function(){ var b=playAllList.shift(); if(b) start(b); },350); }
    else { var pa=document.querySelector('.playall.playing'); if(pa) pa.classList.remove('playing'); playAllList=null; }
  }
  player.addEventListener('ended',next);
  player.addEventListener('error',next);
  function start(btn){
    queue=btn.getAttribute('data-src').split('|'); curBtn=btn; btn.classList.add('playing');
    btn.scrollIntoView({block:'nearest'}); next();
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('button.play');
    if(b){ playAllList=null; var pa=document.querySelector('.playall.playing'); if(pa) pa.classList.remove('playing');
      var same=(b===curBtn); stop(); if(!same) start(b); return; }
    var all=e.target.closest('button.playall');
    if(all){ if(all.classList.contains('playing')){ playAllList=null; stop(); all.classList.remove('playing'); return; }
      stop(); playAllList=Array.prototype.slice.call(document.querySelectorAll('table.vocab button.play'));
      all.classList.add('playing'); var f=playAllList.shift(); if(f) start(f); }
  });
  var KEY='hokkien-toggles';
  var saved={}; try{ saved=JSON.parse(localStorage.getItem(KEY)||'{}'); }catch(e){}
  document.querySelectorAll('.toggles input').forEach(function(cb){
    var t=cb.getAttribute('data-t');
    if(saved[t]===false){ cb.checked=false; document.body.classList.add('hide-'+t); }
    cb.addEventListener('change',function(){
      document.body.classList.toggle('hide-'+t,!cb.checked); saved[t]=cb.checked;
      try{ localStorage.setItem(KEY,JSON.stringify(saved)); }catch(e){}
    });
  });
  var FSK='hokkien-fs', fs=19; try{ fs=parseInt(localStorage.getItem(FSK))||fs; }catch(e){}
  function setFs(v){ fs=Math.max(15,Math.min(28,v)); document.documentElement.style.setProperty('--fs',fs+'px'); try{localStorage.setItem(FSK,fs);}catch(e){} }
  try{ if(localStorage.getItem(FSK)) setFs(fs); }catch(e){}
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-fs]'); if(!b) return;
    var cur=parseFloat(getComputedStyle(document.documentElement).fontSize)||fs;
    var d=b.getAttribute('data-fs'); if(d==='0'){ try{localStorage.removeItem(FSK);}catch(e){} document.documentElement.style.removeProperty('--fs'); return; }
    setFs(Math.round(cur)+parseInt(d));
  });
})();
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
  window.addEventListener('load',function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
}
