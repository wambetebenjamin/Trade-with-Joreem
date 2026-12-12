(function(){
  if(window.Lenis&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var lenis=new window.Lenis({duration:1.2,touchMultiplier:2});function frame(time){lenis.raf(time);window.requestAnimationFrame(frame)}window.requestAnimationFrame(frame)}
  var number='256756434145';
  var message=encodeURIComponent('Hi Joreem, I would like to learn more about your trading courses.');
  var whatsapp=document.querySelector('[data-site-whatsapp]');
  if(whatsapp)whatsapp.href='https://wa.me/'+number+'?text='+message;
  var tour=document.querySelector('[data-site-tour]');
  if(tour){var active=false;tour.addEventListener('click',function(){if(!('speechSynthesis'in window))return;if(active){window.speechSynthesis.cancel();active=false;tour.textContent='Tour';tour.setAttribute('aria-pressed','false');return;}var speech=new SpeechSynthesisUtterance('Welcome to Trade with Joreem. We offer education on Forex, crypto, stocks and indices, with risk management at the centre. Visit Courses to see topics, Mentorship to ask about learning support, or Contact to reach Joreem. Trading involves significant risk. This site provides education only, not financial advice.');speech.lang='en-KE';speech.rate=.95;speech.pitch=1.1;speech.onend=function(){active=false;tour.textContent='Tour';tour.setAttribute('aria-pressed','false')};active=true;tour.textContent='Stop';tour.setAttribute('aria-pressed','true');window.speechSynthesis.speak(speech)})}
  var banner=document.querySelector('[data-site-cookie]');
  var key='trade-joreem-cookie-consent';
  if(banner){try{if(localStorage.getItem(key))banner.hidden=true}catch(e){}var button=banner.querySelector('button');if(button)button.addEventListener('click',function(){try{localStorage.setItem(key,'dismissed')}catch(e){}banner.hidden=true})}
})();
