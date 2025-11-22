// Переменные состояния загрузки
let pageLoaded = false;
let minTimePassed = false;

// Минимальное время показа прелоадера (5 секунд)
setTimeout(() => {
  minTimePassed = true;
  tryHide();
}, 5000);

// Событие полной загрузки страницы
window.addEventListener("load", () => {
  pageLoaded = true;
  tryHide();
});

// Функция скрытия прелоадера
function tryHide() {
  if (pageLoaded && minTimePassed) {
    const preloader = document.getElementById("preloader");
    const content = document.querySelector("main");
    
    // Плавное скрытие прелоадера
    preloader.style.opacity = "0";
    
    // Показываем основной контент
    content.style.opacity = "1";
    
    // Удаляем прелоадер из DOM после завершения анимации
    setTimeout(() => {
      preloader.style.display = "none";
    }, 500);
  }
}
