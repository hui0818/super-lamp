document.addEventListener('DOMContentLoaded', function(){
  (function(){
    const track = document.querySelector('.carousel__track');
    if (!track) return; // 안전 가드

    const slides = Array.from(track.children);
    const prevBtn = document.querySelector('.nav--prev');
    const nextBtn = document.querySelector('.nav--next');
    const dots = Array.from(document.querySelectorAll('.dot'));
    const pauseBtn = document.querySelector('.carousel__pause');

    const W = 720;
    const INTERVAL = 4000;
    let index = 1;
    let timer;

    // 클론
    const firstClone = slides[0].cloneNode(true);
    const lastClone  = slides[slides.length - 1].cloneNode(true);
    track.appendChild(firstClone);
    track.insertBefore(lastClone, slides[0]);
    const allSlides = Array.from(track.children);

    // 초기 위치
    track.style.transform = `translateX(${-W * index}px)`;

    function setActiveDot(realIdx){
      dots.forEach((d,i)=> d.classList.toggle('is-active', i===realIdx));
    }
    function goTo(i, transition=true){
      track.style.transition = transition ? 'transform .6s ease' : 'none';
      track.style.transform  = `translateX(${-W * i}px)`;
    }
    function next(){ if(index >= allSlides.length - 1) return; index++; goTo(index); }
    function prev(){ if(index <= 0) return; index--; goTo(index); }

    track.addEventListener('transitionend', ()=>{
      if(allSlides[index] === firstClone){ index = 1; goTo(index,false); }
      if(allSlides[index] === lastClone){  index = slides.length; goTo(index,false); }
      let real = index - 1;
      if(real >= slides.length) real = 0;
      if(real < 0) real = slides.length - 1;
      setActiveDot(real);
    });

    function startAuto(){ stopAuto(); timer = setInterval(next, INTERVAL); pauseBtn.classList.remove('is-paused'); }
    function stopAuto(){ if(timer) clearInterval(timer); pauseBtn.classList.add('is-paused'); }

    nextBtn.addEventListener('click', ()=>{ next(); startAuto(); });
    prevBtn.addEventListener('click', ()=>{ prev(); startAuto(); });
    dots.forEach((dot,i)=> dot.addEventListener('click', ()=>{ index = i+1; goTo(index); startAuto(); }));
    pauseBtn.addEventListener('click', ()=>{ pauseBtn.classList.contains('is-paused') ? startAuto() : stopAuto(); });

    setActiveDot(0);
    startAuto();
  })();
});
