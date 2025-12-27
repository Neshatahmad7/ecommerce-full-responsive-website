


const slider = document.getElementById("slider");
const slides = slider.children;
let index = 0;
let direction = 1; // 1 = جلو، -1 = عقب
let isAnimating = false;
let intervalId = null;

// تابع برای محاسبه تعداد اسلایدهای قابل مشاهده
function visibleCount() {
  if (window.innerWidth <= 500) return 1;
  if (window.innerWidth <= 900) return 2;
  return 3;
}

// تابع برای محاسبه حداکثر index مجاز
function maxIndex() {
  const visible = visibleCount();
  const total = slides.length;
  return Math.max(0, total - visible);
}

// تابع اصلی حرکت اسلایدر
function moveSlider() {
  if (isAnimating) return;

  const visible = visibleCount();
  const maxIdx = maxIndex();

  // حرکت بر اساس جهت
  index += direction;

  // تغییر جهت در انتهای اسلایدها
  if (index >= maxIdx) {
    direction = -1; // تغییر جهت به عقب
    index = maxIdx; // تنظیم index روی آخرین موقعیت معتبر
  } else if (index <= 0) {
    direction = 1; // تغییر جهت به جلو
    index = 0; // تنظیم index روی اولین موقعیت
  }

  // محاسبه translateX بر اساس عرض هر اسلاید
  const slideWidth = 100 / visible; // درصد عرض هر اسلاید
  const translateValue = index * slideWidth;

  // اعمال انیمیشن
  isAnimating = true;
  slider.style.transition = 'transform 0.5s ease-in-out';
  slider.style.transform = `translateX(-${translateValue}%)`;

  // پایان انیمیشن
  setTimeout(() => {
    isAnimating = false;
  }, 500);
}

// تابع شروع اتوماتیک
function startAutoSlide() {
  if (intervalId) clearInterval(intervalId);
  intervalId = setInterval(moveSlider, 3000);
}

// تابع توقف اتوماتیک (اختیاری)
function stopAutoSlide() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

// تنظیم اولیه استایل‌ها
function initSlider() {
  const visible = visibleCount();

  // استایل‌های اصلی اسلایدر
  slider.style.display = 'flex';
  slider.style.transition = 'transform 0.5s ease-in-out';
  slider.style.transform = 'translateX(0%)';
  slider.style.width = '100%';

  // تنظیم عرض اسلایدها - بسیار مهم!
  const slideWidth = 100 / visible;
  Array.from(slides).forEach(slide => {
    slide.style.flex = `0 0 ${slideWidth}%`;
    slide.style.width = `${slideWidth}%`;
    slide.style.flexShrink = '0';
    slide.style.boxSizing = 'border-box';

    // اطمینان از نمایش کامل تصویر
    const img = slide.querySelector('img');
    if (img) {
      img.style.width = '100%';
      img.style.height = 'auto';
      img.style.objectFit = 'cover'; // یا 'contain' بسته به نیاز
    }
  });

  // شروع حرکت اتوماتیک
  startAutoSlide();
}

// رویدادهای تعاملی
function addInteractions() {
  // توقف هنگام هاور
  slider.addEventListener('mouseenter', stopAutoSlide);
  slider.addEventListener('mouseleave', startAutoSlide);

  // توقف هنگام تاچ (برای موبایل)
  slider.addEventListener('touchstart', stopAutoSlide);
  slider.addEventListener('touchend', () => setTimeout(startAutoSlide, 1000));

  // به‌روزرسانی هنگام تغییر سایز
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      const visible = visibleCount();
      const slideWidth = 100 / visible;

      // به‌روزرسانی عرض اسلایدها
      Array.from(slides).forEach(slide => {
        slide.style.flex = `0 0 ${slideWidth}%`;
        slide.style.width = `${slideWidth}%`;
      });

      // تنظیم مجدد موقعیت
      const maxIdx = maxIndex();
      if (index > maxIdx) index = maxIdx;
      if (index < 0) index = 0;

      // اعمال موقعیت جدید بدون انیمیشن
      slider.style.transition = 'none';
      slider.style.transform = `translateX(-${index * slideWidth}%)`;

      // بازگردانی transition بعد از تنظیم موقعیت
      setTimeout(() => {
        slider.style.transition = 'transform 0.5s ease-in-out';
      }, 50);
    }, 250);
  });
}

// راه‌اندازی اسلایدر
document.addEventListener('DOMContentLoaded', () => {
  // کمی تاخیر برای اطمینان از لود کامل DOM
  setTimeout(() => {
    initSlider();
    addInteractions();
  }, 100);
});

// توابع عمومی برای کنترل دستی (اختیاری)
window.sliderControls = {
  next: () => {
    const visible = visibleCount();
    const maxIdx = maxIndex();
    if (index < maxIdx) {
      index++;
      direction = 1;
      slider.style.transform = `translateX(-${index * (100 / visible)}%)`;
    }
  },
  prev: () => {
    if (index > 0) {
      index--;
      direction = -1;
      const visible = visibleCount();
      slider.style.transform = `translateX(-${index * (100 / visible)}%)`;
    }
  },
  pause: stopAutoSlide,
  play: startAutoSlide,
  goTo: (slideIndex) => {
    const visible = visibleCount();
    const maxIdx = maxIndex();
    if (slideIndex >= 0 && slideIndex <= maxIdx) {
      index = slideIndex;
      slider.style.transform = `translateX(-${index * (100 / visible)}%)`;
    }
  }
};

// new 


const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("show");
});




