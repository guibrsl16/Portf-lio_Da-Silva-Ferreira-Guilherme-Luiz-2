// Scroll reveal
const sections = document.querySelectorAll('.scroll');

function reveal(){
  sections.forEach(sec=>{
    const pos = sec.getBoundingClientRect().top;
    if(pos < window.innerHeight - 50){
      sec.classList.add('show');
    }
  });
}
window.addEventListener('scroll', reveal);
reveal();
