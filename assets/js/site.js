/* Practice in Canada: menu toggle and demo-only forms. Nothing is sent or stored. */
(function(){
  var t=document.querySelector('.menu-toggle'),n=document.getElementById('site-nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.textContent=o?'Close':'Menu';});}
  document.querySelectorAll('.navbtn').forEach(function(b){b.addEventListener('click',function(){var li=b.parentElement;var o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});});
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
