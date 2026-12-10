/* Practice in Canada: Eligibility Navigator UI. Runs only in the browser; nothing is submitted or stored. */
(function(){
  var R=window.PIC_NAV_RULES, f=document.getElementById('navigator-form'), out=document.getElementById('navigator-results');
  if(!R||!f||!out) return;
  function fill(id,list){var s=document.getElementById(id);list.forEach(function(o){var e=document.createElement('option');e.value=o.id;e.textContent=o.label;s.appendChild(e);});}
  fill('nv-country',R.countries); fill('nv-area',R.areas); fill('nv-exp',R.experience);
  var v=document.getElementById('nv-version'); if(v) v.textContent='Rules version '+R.version+' · last reviewed '+R.lastReviewed+(R.expertReviewed?'':' · not yet reviewed by a licensing expert');
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function links(keys){return '<p class="links">'+keys.map(function(k){var l=R.links[k];return '<a href="'+l.url+'" target="_blank" rel="noopener">'+esc(l.label)+' ↗</a>';}).join('')+'</p>';}
  function card(p,cls){return '<article class="result '+cls+'"><h3>'+esc(p.title)+'</h3><ul>'+p.body.map(function(b){return '<li>'+esc(b)+'</li>';}).join('')+'</ul>'+links(p.links)+'</article>';}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var a={country:f.country.value,area:f.area.value,pgComplete:(f.querySelector('input[name=pg]:checked')||{}).value,experience:f.experience.value,licence:(f.querySelector('input[name=lic]:checked')||{}).value};
    if(!a.country||!a.area||!a.pgComplete||!a.experience||!a.licence){out.innerHTML='<div class="callout warn"><p>Please answer all five questions.</p></div>';return;}
    var r=R.evaluate(a), h='<p class="eyebrow">Possible pathways to explore</p>';
    h+=r.pathways.map(function(p){return card(p,p.kind==='alt'?'alt':'');}).join('');
    if(r.flags.length){h+='<p class="eyebrow" style="margin-top:8px">Things to check</p>'+r.flags.map(function(p){return card(p,'flag');}).join('');}
    h+='<article class="result alt"><h3>Next steps</h3><ol>'+r.nextSteps.map(function(s){var l=R.links[s.link];return '<li>'+esc(s.text)+' <a href="'+l.url+'" target="_blank" rel="noopener">'+esc(l.label)+' ↗</a></li>';}).join('')+'</ol></article>';
    h+='<div class="disclaimer"><strong>General educational guidance only.</strong> This tool does not determine licensing eligibility, does not replace CPSBC, CFPC, Royal College or PRA-BC decisions, and has not yet been reviewed by a licensing expert. Your answers were not submitted or stored.</div>';
    out.innerHTML=h; out.focus();
  });
})();
