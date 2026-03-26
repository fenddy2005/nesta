// ================================
// SCRIPT.JS: YES + TEKS BEBAS, NO DI DALAM CONTAINER
// ================================

// SCREEN DOM
const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");
const screen4 = document.getElementById("screen4");

const nextBtn = document.getElementById("nextBtn");
const mainYesBtn = document.getElementById("mainYes");
const noBtn = document.getElementById("noBtn");
const passwordInput = document.getElementById("passwordInput");
const passwordBtn = document.getElementById("passwordBtn");
const passwordMsg = document.getElementById("passwordMsg");
const togglePasswordBtn = document.getElementById("togglePassword");

const correctPassword = "BIBI";
const hints = [
  ":Huruf besar semua",
  ":B___",
  ":KAUUUU!!!",
  ":ada 4 patah perkataan",
  ":Boleh-boleh kau ndatau",
  ":B_B_",
  ":SERIUSLAH NESTAA!!"
];
let hintIndex = 0;

// ================================
// HELPER: Random color
// ================================
function randomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for(let i=0;i<6;i++){
    color += letters[Math.floor(Math.random()*16)];
  }
  return color;
}

// ================================
// HELPER: Animate button
// ================================
function animateButton(btn) {
  btn.style.transition = "all 0.3s ease";
  btn.style.transform = "scale(1.2) rotate(5deg)";
  btn.style.backgroundColor = randomColor();
  setTimeout(() => { btn.style.transform = "scale(1) rotate(0deg)"; }, 300);
}

// ================================
// HELPER: Show screen
// ================================
function showScreen(screenId){
  ['screen1','screen2','screen3','screen4'].forEach(id=>{
    document.getElementById(id).classList.remove('active');
  });
  document.getElementById(screenId).classList.add('active');
}

// ================================
// SCREEN 1 → SCREEN 2
// ================================
nextBtn.addEventListener("click", () => {
  animateButton(nextBtn);
  showScreen("screen2");
});

// ================================
// SCREEN 2 → Yes / No buttons
// ================================
noBtn.addEventListener("click", () => {
  animateButton(noBtn);

  const container = screen2;
  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;

  // Bergerak hanya di dalam container supaya tidak scroll
  const contRect = container.getBoundingClientRect();
  const x = Math.random() * (contRect.width - btnWidth - 10) + 5;
  const y = Math.random() * (contRect.height - btnHeight - 10) + 5;

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.zIndex = 1000;

  // Tambah 2–5 Yes tambahan **bebas di body**
  const jumlahYes = Math.floor(Math.random() * 4) + 2;
  for(let i=0;i<jumlahYes;i++){
    const extraYes = document.createElement("button");
    extraYes.innerText = "Yes";
    extraYes.className = "btn yes extraYes";
    extraYes.style.position = "absolute";

    const exWidth = 80;
    const exHeight = 40;

    // Random di seluruh viewport (bebas)
    const posX = Math.random() * (window.innerWidth - exWidth - 10) + 5;
    const posY = Math.random() * (window.innerHeight - exHeight - 10) + 5;

    extraYes.style.left = `${posX}px`;
    extraYes.style.top = `${posY}px`;
    extraYes.style.zIndex = 900;
    extraYes.onclick = goToPasswordScreen;

    document.body.appendChild(extraYes);
    animateButton(extraYes);
  }

  // Tambah teks pujuk **bebas di body**
  const msg = document.createElement("div");
  const phrases = [
    "Kenapa tidak?",
    "aruuuu jangan nga tekan No",
    "Tekan nga Yes",
    "Tambirang",
    "ama Nesta am",
    "SAYANG!!"
  ];
  msg.innerText = phrases[Math.floor(Math.random() * phrases.length)];
  msg.style.position = "absolute";
  msg.style.color = "#000000ff";
  msg.style.fontSize = "14px";
  msg.style.fontWeight = "bold";
  msg.style.transition = "opacity 1s ease";
  msg.style.zIndex = 800;

  const msgWidth = 150;
  const msgHeight = 30;
  const msgX = Math.random() * (window.innerWidth - msgWidth - 10) + 5;
  const msgY = Math.random() * (window.innerHeight - msgHeight - 10) + 5;

  msg.style.left = `${msgX}px`;
  msg.style.top = `${msgY}px`;

  document.body.appendChild(msg);

  // Fade out selepas 4 saat
  setTimeout(()=>{
    msg.style.opacity = 0;
    setTimeout(()=>msg.remove(),1000);
  },4000);
});

// Main Yes → terus ke screen3
mainYesBtn.addEventListener("click", () => {
  animateButton(mainYesBtn);
  goToPasswordScreen();
});

// ================================
// SCREEN 3 → Password
// ================================
togglePasswordBtn.addEventListener("click", ()=>{
  if(passwordInput.type==="password"){
    passwordInput.type="text";
    togglePasswordBtn.innerText="Hide";
  } else {
    passwordInput.type="password";
    togglePasswordBtn.innerText="Show";
  }
  animateButton(togglePasswordBtn);
});

passwordBtn.addEventListener("click", ()=>{
  animateButton(passwordBtn);

  if(passwordInput.value === correctPassword){
    passwordMsg.textContent = "Baru Ngam";
    passwordMsg.style.background = "#d1ffd6";
    passwordMsg.style.color = "#27a127";

    const nextBtnPass = document.createElement("button");
    nextBtnPass.className = "btn yes";
    nextBtnPass.id = "nextAfterPass";
    nextBtnPass.innerText = "Next";
    nextBtnPass.style.marginTop = "10px";
    nextBtnPass.onclick = ()=> showScreen("screen4");

    passwordMsg.appendChild(document.createElement("br"));
    passwordMsg.appendChild(nextBtnPass);

  } else {
    passwordMsg.textContent = "Salah yuu " + hints[hintIndex];
    passwordMsg.style.background = "#ffe5ec";
    passwordMsg.style.color = "#ff4d6d";
    hintIndex = (hintIndex + 1) % hints.length;
    passwordInput.value = "";
    passwordInput.focus();
  }
});

// ================================
// SCREEN 4 → Next ke main.html
// ================================
document.getElementById("finalNext").addEventListener("click", ()=>{
  animateButton(document.getElementById("finalNext"));
  window.location.href="main.html";
});

// ================================
// FUNCTION: Pergi ke Screen3 & bersihkan extraYes & teks
// ================================
function goToPasswordScreen(){
  document.querySelectorAll(".extraYes").forEach(btn => btn.remove());
  // Buang semua teks pujuk
  document.querySelectorAll("body > div").forEach(div=>{
    if(div.className==="extraMsg") div.remove();
  });
  showScreen("screen3");
  passwordInput.value = "";
  passwordMsg.textContent = "";
  hintIndex = 0;
}