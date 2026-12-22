/* GO.Land shared script: menu, reveal on scroll, form fallback, summer/winter toggle */
(function(){
  var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

  // mobile menu
  var btn=document.getElementById('menuBtn'), drawer=document.getElementById('drawer');
  if(btn&&drawer){
    btn.addEventListener('click',function(){
      var open=drawer.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
      btn.textContent=open?'Close':'Menu';
    });
    drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
      drawer.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.textContent='Menu';
    })});
  }

  // reveal on scroll
  var items=document.querySelectorAll('.rv,.board .r');
  if('IntersectionObserver' in window && !RM){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}
    })},{threshold:.12});
    items.forEach(function(e){io.observe(e)});
  }else{items.forEach(function(e){e.classList.add('in')})}

  // summer / winter switch on the prices page
  document.querySelectorAll('[data-season]').forEach(function(sw){
    sw.addEventListener('click',function(){
      var s=sw.getAttribute('data-season');
      document.querySelectorAll('[data-season]').forEach(function(b){b.setAttribute('aria-pressed',b===sw?'true':'false')});
      document.querySelectorAll('[data-show]').forEach(function(el){
        el.style.display=(el.getAttribute('data-show')===s)?'':'none';
      });
    });
  });

  // forms: use the form service once set up; until then open an email draft
  document.querySelectorAll('form.f').forEach(function(form){
    form.addEventListener('submit',function(ev){
      if(/\[FORM_ID\]/.test(form.action)){
        ev.preventDefault();
        var parts=[];
        for(var i=0;i<form.elements.length;i++){
          var el=form.elements[i];
          if(el.name&&el.type!=='submit'&&el.type!=='hidden'){
            if(el.type==='checkbox'){parts.push(el.name+': '+(el.checked?'yes':'no'))}
            else if(el.value){parts.push(el.name+': '+el.value)}
          }
        }
        var ok=form.querySelector('.ok');if(ok)ok.style.display='block';
        location.href='mailto:alan@go-land.co.il?subject='+encodeURIComponent(form.getAttribute('data-subject')||'GO.Land enquiry')+'&body='+encodeURIComponent(parts.join('\n'));
      }
    });
  });
})();
