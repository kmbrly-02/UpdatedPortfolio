var root=document.documentElement,tb=document.getElementById('theme');
tb.addEventListener('click',function(){
  var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme=dark?'light':'dark';tb.textContent=dark?'🌙':'☀️';
});
document.getElementById('send').addEventListener('click',function(){
  var n=document.getElementById('n').value.trim(),e=document.getElementById('e').value.trim(),m=document.getElementById('m').value.trim(),ok=document.getElementById('ok');
  if(!n||!m){ok.textContent='Please add your name and a message.';return}
  location.href='mailto:kimberlyclarissepuno@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(m+'\n\n'+n+(e?' ('+e+')':''));
  ok.textContent='Thank you, '+n+'! Your email app should open now ✿';
});
(function(){var d=document.createElement('dialog');d.className='lb';d.innerHTML='<img alt=""><p>Click anywhere to close</p>';document.body.appendChild(d);var im=d.querySelector('img');
d.addEventListener('click',function(){d.close()});
document.querySelectorAll('a.cert').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();im.src=a.getAttribute('href');im.alt=a.querySelector('b').textContent;d.showModal()})})})();