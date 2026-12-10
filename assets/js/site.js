/* Practice in Canada: menu toggle and demo-only forms. Nothing is sent or stored. */
(function(){
  var t=document.querySelector('.menu-toggle'),n=document.getElementById('site-nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.textContent=o?'Close':'Menu';});}
  document.querySelectorAll('.navbtn').forEach(function(b){b.addEventListener('click',function(){var li=b.parentElement;var o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});});
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape')return;
    document.querySelectorAll('.has-sub.open').forEach(function(li){li.classList.remove('open');var b=li.querySelector('.navbtn');if(b){b.setAttribute('aria-expanded','false');b.focus();}});
    if(n&&n.classList.contains('open')&&t){n.classList.remove('open');t.setAttribute('aria-expanded','false');t.textContent='Menu';t.focus();}
  });
  document.querySelectorAll('form[data-demo]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return;}
      var r=f.querySelector('.form-result');
      if(r){r.classList.add('show');r.focus();}
      f.querySelectorAll('input,select,textarea,button').forEach(function(el){el.disabled=true;});
    });
  });
})();
