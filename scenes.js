/* Shared scroll-scene engine. Each .scene has .sl lines that fade in one after another as you scroll. */
(function(){
  var RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function clamp(v){ return Math.min(1, Math.max(0, v)); }
  function progress(el){
    var r = el.getBoundingClientRect();
    return clamp(-r.top / (r.height - innerHeight));
  }
  window.GOscene = {
    progress: progress,
    stars: function(stage, n){
      for (var i = 0; i < n; i++){
        var s = document.createElement('i');
        s.className = 'star';
        s.style.left = (Math.random() * 100) + '%';
        s.style.top = (Math.random() * 90) + '%';
        s.style.animationDelay = (-Math.random() * 2.4) + 's';
        stage.appendChild(s);
      }
    }
  };
  if (RM) return;
  document.querySelectorAll('.scene').forEach(function(scene){
    var lines = [].slice.call(scene.querySelectorAll('.sl')), n = lines.length;
    if (!n) return;
    function frame(){
      var p = progress(scene);
      lines.forEach(function(el, i){
        var local = (p - i / n) * n;
        var inT = clamp(local * 4), outT = clamp((local - .8) * 5);
        var o = (i === n - 1) ? inT : Math.min(inT, 1 - outT);
        el.style.opacity = String(o);
        el.style.transform = 'translateY(calc(-50% + ' + ((1 - inT) * 30) + 'px))';
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
})();
