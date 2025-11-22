// Переменные состояния загрузки
let pageLoaded = false;
let minTimePassed = false;

// === ДИНАМИЧЕСКАЯ ГЕНЕРАЦИЯ ЗВЕЗД ===
function createStars() {
  const container = document.getElementById('stars-container');
  const totalStars = 150; // Общее количество звезд
  const maxDelay = 2000; // Максимальная задержка появления звезд (2 секунды)
  
  for (let i = 0; i < totalStars; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    
    // Случайная позиция
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    
    // Случайный размер (1-3px)
    const size = Math.random() * 2 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    
    // Случайная задержка мерцания
    const twinkleDelay = Math.random() * 3;
    star.style.animationDelay = twinkleDelay + 's';
    
    // Останавливаем анимацию до появления звезды
    star.style.animationPlayState = 'paused';
    star.style.opacity = '0';
    
    container.appendChild(star);
    
    // Постепенное появление звезд
    const appearDelay = (i / totalStars) * maxDelay;
    setTimeout(() => {
      star.style.transition = 'opacity 0.5s ease';
      star.style.opacity = '1';
      
      // Запускаем мерцание после появления
      setTimeout(() => {
        star.style.animationPlayState = 'running';
      }, 500);
    }, appearDelay);
  }
}

// Запускаем генерацию звезд сразу при загрузке скрипта
createStars();

// Минимальное время показа прелоадера (3 секунды)
setTimeout(() => {
  minTimePassed = true;
  tryHide();
}, 3000);

// Событие полной загрузки страницы
window.addEventListener("load", () => {
  pageLoaded = true;
  tryHide();
});

// Функция скрытия прелоадера и показа основного контента
function tryHide() {
  if (pageLoaded && minTimePassed) {
    const preloader = document.getElementById("preloader");
    const mainContent = document.getElementById("main-content");
    const starsContainer = document.getElementById("stars-container");
    
    // Плавное скрытие прелоадера
    preloader.style.opacity = "0";
    
    // Показ основного контента после завершения анимации
    setTimeout(() => {
      preloader.style.display = "none";
      starsContainer.style.display = "none";
      mainContent.style.opacity = "1";
    }, 500);
  }
}
