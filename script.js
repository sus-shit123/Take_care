// ---------- Theme handling ----------
const toggle = document.getElementById('themeToggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
let dark = localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && prefersDark);
function applyTheme(){
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  toggle.textContent = dark ? '☀️' : '🌙';
}
toggle.addEventListener('click',()=>{
  dark = !dark;
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  applyTheme();
});
applyTheme();

// ---------- Star field ----------
const starContainer = document.getElementById('stars');
const STAR_COUNT = 70;
for(let i=0;i<STAR_COUNT;i++){
  const s=document.createElement('div');
  s.className='star';
  s.style.left = Math.random()*100 + 'vw';
  s.style.top  = Math.random()*100 + 'vh';
  s.style.animationDelay = Math.random()*3 + 's';
  s.style.setProperty('--size', (4+Math.random()*4)+'px');
  starContainer.appendChild(s);
}

// ---------- Slider ----------
const slides = Array.from(document.querySelectorAll('.slide'));
let current = 0;
function showSlide(idx){
  slides.forEach((s,i)=>s.classList.toggle('active', i===idx));
  current = idx;
}
document.querySelectorAll('.next-btn').forEach(btn=>btn.addEventListener('click',()=>showSlide(current+1)));
document.querySelector('.start-game-btn').addEventListener('click',()=>{showSlide(4); initGame();});

// ---------- Game ----------
const gameArea = document.getElementById('gameArea');
const gameMsg = document.getElementById('gameMsg');
const restartBtn = document.getElementById('restartBtn');
const emojis = ['⭐','🌟','✨','💫','🌙','☁️','🌸','🦋'];
let remaining = 0;

function initGame(){
  gameArea.innerHTML='';
  gameMsg.textContent='';
  restartBtn.classList.remove('visible');
  remaining = 24;
  for(let i=0;i<remaining;i++){
    const b = document.createElement('div');
    b.className='bubble';
    b.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    b.addEventListener('click',()=>pop(b));
    gameArea.appendChild(b);
  }
}
function pop(el){
  if(el.classList.contains('popped')) return;
  el.classList.add('popped');
  remaining--;
  if(remaining===0){
    gameMsg.textContent = 'All stars popped – you shine bright! 🌟';
    restartBtn.classList.add('visible');
  }
}
restartBtn.addEventListener('click', initGame);

// Initial slide
showSlide(0);