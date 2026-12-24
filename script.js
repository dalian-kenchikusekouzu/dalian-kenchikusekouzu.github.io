// mobile nav toggle
document.querySelector('.menu-btn').addEventListener('click',function(){
  document.querySelector('.navlinks').classList.toggle('open');
});
document.querySelectorAll('.navlinks a').forEach(function(a){
  a.addEventListener('click',function(){document.querySelector('.navlinks').classList.remove('open');});
});
