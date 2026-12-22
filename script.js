const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const sections=[...document.querySelectorAll('main section[id]')];
const navLinks=[...document.querySelectorAll('.nav-link')];
const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}}),{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section=>activeObserver.observe(section));
const toast=document.getElementById('toast');
document.getElementById('copyDiscord').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('@ethan_ninja1274');toast.textContent='Discord username copied';}catch(e){toast.textContent='Username: @ethan_ninja1274';}toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2300)});

const modal=document.getElementById('videoModal');
const video=document.getElementById('portfolioVideo');
const message=document.getElementById('videoMessage');

if (modal && video && message) {
  video.addEventListener('error',()=>{
    video.style.display='none';
    message.textContent='The trailer could not be loaded. Please check the MP4 file is uploaded beside index.html.';
    message.style.display='block';
  });
  document.querySelectorAll('.project-preview').forEach(button=>{
    button.addEventListener('click',()=>{
      const src=(button.dataset.video||'').trim();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden','false');
      document.body.style.overflow='hidden';
      if(src){
        message.style.display='none';
        video.style.display='block';
        video.pause();
        video.src=new URL(src,document.baseURI).href;
        video.load();
        const attempt=video.play();
        if(attempt&&typeof attempt.catch==='function') attempt.catch(()=>{});
      } else {
        video.pause();
        video.removeAttribute('src');
        video.load();
        video.style.display='none';
        message.textContent='A trailer has not been added to this project yet.';
        message.style.display='block';
      }
    });
  });
  function closeModal(){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow='';
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  modal.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&modal.classList.contains('open')) closeModal();
  });
}
