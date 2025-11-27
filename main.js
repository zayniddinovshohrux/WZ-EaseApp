document.addEventListener("DOMContentLoaded", () => {
  // #slider ichidagi barcha rasmni olamiz
  const images = Array.from(document.querySelectorAll("#slider img"));

  // Agar rasm topilmasa — chiqamiz (xato bo'lmasin)
  if (images.length === 0) {
    console.warn("Slider uchun rasm topilmadi: #slider img yo'q");
    return;
  }

  // current'ni aniqlaymiz — agar active class allaqachon bo'lsa, o'sha indeks,
  // bo'lmasa 0 (birinchi rasm) qilib qo'yamiz va kerakli active class'ni o'rnatamiz
  let current = images.findIndex(img => img.classList.contains("active"));
  if (current === -1) {
    current = 0;
    images.forEach((img, i) => img.classList.toggle("active", i === 0));
  }

  // Keyingi rasmni ko'rsatish funksiyasi (bardoshli)
  function showNextImage() {
    // extra check — baribir mavjudligini tasdiqlaymiz
    if (!images[current]) return;
    images[current].classList.remove("active");

    current = (current + 1) % images.length;

    // yana tekshiramiz
    if (!images[current]) return;
    images[current].classList.add("active");
  }

  // Har 3 sekundda o'zgartiramiz
  const intervalId = setInterval(showNextImage, 3000);

  // (ixtiyoriy) debug uchun interval id'ni globalga tashlab qo'yamiz —
  // konsoldan clearInterval(window._sliderIntervalId) bilan to'xtatish mumkin
  window._sliderIntervalId = intervalId;
});




////////////////////////////////////////////////////



const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
const numStars = 120;

for(let i=0;i<numStars;i++){
  stars.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*1.5,
    speed: Math.random()*0.5+0.1
  });
}

function drawStars(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='white';
  stars.forEach(s=>{
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
    s.y -= s.speed;
    if(s.y < 0) s.y = canvas.height;
  });
  requestAnimationFrame(drawStars);
}

drawStars();

window.addEventListener('resize',()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
      

///////////////////////////////////////////////////////////////////////////


// JS bilan popupni boshqarish
const aboutBtn = document.getElementById('aboutBtn');
const aboutPopup = document.getElementById('aboutPopup');
const closeBtn = document.querySelector('.close');

aboutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    aboutPopup.style.display = 'flex'; // ko'rsatish
});

closeBtn.addEventListener('click', () => {
    aboutPopup.style.display = 'none';
});

// Popup tashqarisiga bosilganda ham yopish
window.addEventListener('click', (e) => {
    if (e.target === aboutPopup) {
        aboutPopup.style.display = 'none';
    }
});
