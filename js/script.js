const hamburgerBtn = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');

hamburgerBtn.addEventListener('click', () => {
  menu.classList.toggle('active');     
  hamburgerBtn.classList.toggle('active');
});


function connectModal(openId, modalId, closeId) {
  const openBtn = document.getElementById(openId);
  const modal = document.getElementById(modalId);
  const closeBtn = document.getElementById(closeId);

  openBtn.addEventListener('click', () => {
    modal.classList.toggle('active'); 
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.toggle('active');
  });
}

connectModal('open1', 'modal1', 'close1');
connectModal('open2', 'modal2', 'close2');
connectModal('open3', 'modal3', 'close3');
connectModal('open4', 'modal4', 'close4');
connectModal('open5', 'modal5', 'close5');

const closeVideoBtn = document.getElementById('close5');

closeVideoBtn.addEventListener('click', () => {
  const videoBox = document.querySelector('.video-box');
  videoBox.innerHTML = videoBox.innerHTML;
});


AOS.init({
  duration: 800,
  once: true
});
