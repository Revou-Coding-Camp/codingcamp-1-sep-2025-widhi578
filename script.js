/* ========= GLOBAL HELPERS ========= */
function $(sel){ return document.querySelector(sel); }
function $all(sel){ return document.querySelectorAll(sel); }

/* ========== SET YEAR ========= */
const yearEls = document.querySelectorAll('#year, #yearProfile');
yearEls.forEach(el => el && (el.textContent = new Date().getFullYear()));

/* ========== NAME (Welcome) ========= */
// Ambil nama dari localStorage. Jika belum ada, minta via prompt sekali.
function getStoredName(){
  return localStorage.getItem('visitor_name') || '';
}
function setStoredName(name){
  localStorage.setItem('visitor_name', name);
  updateWelcomeName();
}
function updateWelcomeName(){
  const name = getStoredName();
  const els = document.querySelectorAll('#guestName, #welcomeText');
  if(name){
    // update teks yang menampilkan nama
    const guestNameEl = $('#guestName');
    if(guestNameEl) guestNameEl.textContent = name;
    // jika ada elemen welcomeText yang berformat lain, biarkan
  } else {
    if($('#guestName')) $('#guestName').textContent = 'Pengunjung';
  }
}
updateWelcomeName();

// tombol untuk mengatur nama (ada di tiap halaman)
const setNameBtns = document.querySelectorAll('#setNameBtn, #setNameBtnTop');
setNameBtns.forEach(btn => {
  btn && btn.addEventListener('click', () => {
    const current = getStoredName();
    const name = prompt('Masukkan nama Anda:', current || '');
    if(name !== null){
      const trimmed = name.trim();
      if(trimmed.length === 0){
        localStorage.removeItem('visitor_name');
      } else {
        setStoredName(trimmed);
      }
    }
  });
});

/* ========== MOBILE MENU (sederhana) ========= */
const toggleBtns = document.querySelectorAll('#toggleMenu, #toggleMenuTop');
toggleBtns.forEach(btn => {
  btn && btn.addEventListener('click', () => {
    const nav = document.querySelector('.nav-links');
    if(nav) nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  });
});

/* ========== TIME ========= */
function updateTime(){
  const now = new Date();
  const el = document.getElementById('currentTime');
  if(el) el.textContent = now.toLocaleString();
}
setInterval(updateTime, 1000);
updateTime();

/* ========== FORM VALIDATION & OUTPUT ========= */
const form = document.getElementById('messageForm');
if(form){
  form.addEventListener('submit', function(e){
    e.preventDefault();
    // ambil nilai
    const nameEl = document.getElementById('name');
    const emailEl = document.getElementById('email');
    const phoneEl = document.getElementById('phone');
    const msgEl = document.getElementById('messageText');

    const name = nameEl ? nameEl.value.trim() : '';
    const email = emailEl ? emailEl.value.trim() : '';
    const phone = phoneEl ? phoneEl.value.trim() : '';
    const message = msgEl ? msgEl.value.trim() : '';

    // Validasi sederhana
    if(!name || !email || !phone || !message){
      alert('Harap isi semua field sebelum mengirim.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
      alert('Format email tidak valid.');
      return;
    }
    const phonePattern = /^[0-9+\-()\s]{6,20}$/;
    if(!phonePattern.test(phone)){
      alert('Nomor HP tampak tidak valid (gunakan angka).');
      return;
    }

    // Simpan nama ke localStorage supaya welcome update (sesuai alur kerja)
    setStoredName(name);

    // Tampilkan nilai di area output
    const outName = document.getElementById('outName');
    const outEmail = document.getElementById('outEmail');
    const outPhone = document.getElementById('outPhone');
    const outMessage = document.getElementById('outMessage');

    if(outName) outName.textContent = name;
    if(outEmail) outEmail.textContent = email;
    if(outPhone) outPhone.textContent = phone;
    if(outMessage) outMessage.textContent = message;

    // Reset form but keep name stored (so welcome persists)
    form.reset();

    // Focus ke output (accessible)
    const outputBox = document.getElementById('outputBox');
    if(outputBox) outputBox.scrollIntoView({ behavior: 'smooth' });
  });
}

/* ========== SMALL UX: show saved name in inputs if present ========= */
document.addEventListener('DOMContentLoaded', () => {
  const stored = getStoredName();
  if(stored){
    const nameInput = document.getElementById('name');
    if(nameInput) nameInput.value = stored;
  }
});
