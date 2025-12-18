document.addEventListener('DOMContentLoaded', () => {
    const heroSwiper = new Swiper('.hero__slider', {
        loop: false,
        slidesPerView: 1,
        spaceBetween: 0,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        speed: 800,
        allowTouchMove: true,
        pagination: {
            el: '.hero__slider-pagination',
            clickable: true,
        },
        on: {
            slideChangeTransitionStart: function () {
                updateSlidesOffset(this);
            }
        }
    });

    function updateSlidesOffset(swiperInstance) {
        const slides = swiperInstance.slides;
        const activeIndex = swiperInstance.activeIndex;

        slides.forEach((slide, index) => {
            if (index > activeIndex) {
                const relativeIndex = index - activeIndex;
                const offset = relativeIndex * -920;
                slide.style.transform = `translateX(${offset}px)`;
                slide.style.zIndex = -index;
            } else {
                slide.style.transform = `translateX(0px)`;
                slide.style.zIndex = 0;
            }
        });
    }
    updateSlidesOffset(heroSwiper);
});

const reviewsSlider = new Swiper('.reviews__slider', {
    loop: false,
    slidesPerView: 1,
    spaceBetween: 20,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    speed: 800,
    allowTouchMove: true,
    navigation: {
        nextEl: '.reviews__slider-next',
        prevEl: '.reviews__slider-prev',
    },
    pagination: {
            el: '.reviews__slider-pagination',
            clickable: true,
        },
    breakpoints: {
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        }
    }
});




$(document).ready(function () {
    $('.faq__item-title').on('click', function () {
        let parent = $(this).closest('.faq__item');
        let content = parent.find('.faq__item-descr');
        if (parent.hasClass('active')) {
            parent.removeClass('active');
            content.stop(true, true).slideUp(300);
        } else {
            $('.faq__item.active').removeClass('active')
                .find('.faq__item-descr').slideUp(300);

            parent.addClass('active');
            content.stop(true, true).slideDown(300);
        }
    });
});




document.addEventListener('DOMContentLoaded', () => {
    const popup = document.querySelector('.popup');
    const popupInner = document.querySelector('.popup__inner');
    const openButtons = document.querySelectorAll('.popup-open');
    const closeButton = document.querySelector('.popup__close');
    const couponBlock = document.querySelector('.popup__coupon');
    const couponHiddenInput = document.querySelector('#coupon-input');

    openButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const couponValue = btn.getAttribute('data-coupon');

            if (couponValue) {
                couponBlock.style.display = 'flex';
                couponHiddenInput.value = couponValue;
            } else {
                couponBlock.style.display = 'none';
                couponHiddenInput.value = 'No';
            }

            popup.classList.add('show');
        });
    });

    closeButton.addEventListener('click', () => {
        popup.classList.remove('show');
    });

    popup.addEventListener('click', (e) => {
        if (!popupInner.contains(e.target)) {
            popup.classList.remove('show');
        }
    });
});


document.addEventListener('DOMContentLoaded', () => {
  const phoneInputs = document.querySelectorAll('input[type="tel"]');
  phoneInputs.forEach(input => {
    IMask(input, {
      mask: '+1 (000) 000-00-00',
      lazy: false
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('.header__menu');
    const headerInner = document.querySelector('.header__inner');
    const headerTopInner = document.querySelector('.header__top-inner');

    function moveMenu() {
        if (window.innerWidth < 769) {
            if (!headerTopInner.contains(menu)) {
                headerTopInner.appendChild(menu);
            }
        } else {
            if (!headerInner.contains(menu)) {
                headerInner.insertBefore(menu, headerInner.querySelector('.header__btn'));
            }
        }
    }
    moveMenu();
    window.addEventListener('resize', moveMenu);
});




document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  const burger = document.querySelector('.header__burger');
  const closeBtn = document.querySelector('.header__top-close');
  if (!header || !burger || !closeBtn) return;
  burger.addEventListener('click', () => {
    header.classList.add('show-menu');
  });
  closeBtn.addEventListener('click', () => {
    header.classList.remove('show-menu');
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const parentLinks = document.querySelectorAll(
    '.menu-item-has-children > a'
  );
  parentLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const menuItem = link.closest('.menu-item-has-children');
      if (!e.target.classList.contains('menu-link-text')) {
        e.preventDefault();
        menuItem.classList.toggle('is-active');
      }
    });
  });
});
