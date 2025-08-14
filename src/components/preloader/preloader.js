function preloaderStart() {
  let preloader = document.querySelector('.preloader'),
    preloader_video = document.querySelector('.hero__media video'),
    preloader__progress = document.querySelector('.preloader__progress'),
    progressElement = document.getElementById('progress'),
    page = document.querySelector('.page');

  // page.classList.add('loading')
  function updateProgress() {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        preloaderAfterLoad();
      }
      progressElement.textContent = Math.round(progress) + '%';
      if (document.readyState === 'complete' && Math.round(progress) >= 100) {
        preloaderAfterLoad();
      }
    }, 200);

  }

  function preloaderAfterLoad() {
    // Создаем таймлайн
    const preloaderTimeline = gsap.timeline();

// Добавляем анимации в таймлайн
    preloaderTimeline
      .to(preloader__progress, {
        opacity: 0,
        duration: 0.5,
        onStart: () => {
          window.scrollTo({
            top: 0,
            behavior: 'smooth',
          });
        },
      })
      .to(preloader_video, {
        duration: 0.8,
        onStart: () => {
          page.classList.remove('loading');
        },
      })
      .fromTo(header, {
        opacity: 0,
        y: 100,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        onComplete: () => {
          ScrollTrigger.refresh();
          scaleVideo();
        },
      }, '<')
      .fromTo('.hero__title .lineChild', {
        opacity: 0,
        y: 100,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,          // Задержка между анимациями строк (0.2 сек)
        ease: 'power2.out',    // Плавное замедление
      });
  }

  updateProgress();
}


// preloaderStart();

function preloaderNew() {
  document.addEventListener('DOMContentLoaded', function() {
    const digit1 = document.querySelector('.digit-1');
    const digit2 = document.querySelector('.digit-2');
    const digit3 = document.querySelector('.digit-3');

    // function splitTextIntoSpans(selector) {
    //   var element = document.querySelector(selector);
    //   if (element) {
    //     var text = element.innerText;
    //     var splitText = text
    //       .split("")
    //       .map((char) => `<span>${char}</span>`)
    //       .join("");
    //     element.innerHTML = splitText;
    //   }
    // }
    //
    // splitTextIntoSpans(".header h1");

    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 10; j++) {
        const div = document.createElement('div');
        div.className = 'num';
        div.textContent = j;
        digit3.appendChild(div);
      }
    }

    const finalDigit = document.createElement('div');
    finalDigit.className = 'num';
    finalDigit.textContent = '0';
    digit3.appendChild(finalDigit);

    function animate(digit, duration, delay = 1) {
      const numHeight = digit.querySelector('.num').clientHeight;
      const totalDistance =
        (digit.querySelectorAll('.num').length - 1) * numHeight;
      gsap.to(digit, {
        y: -totalDistance,
        duration: duration,
        delay: delay,
        ease: 'power2.inOut',
      });
    }

    animate(digit3, 5);
    animate(digit2, 6);
    animate(digit1, 2, 5);

    const preloaderTimeline = gsap.timeline();
    preloaderTimeline
      .to('.progress-bar', {
        width: '30%',
        duration: 2,
        ease: 'power4.inOut',
        delay: 7,
      })

      .to('.progress-bar', {
        width: '100%',
        opacity: 0,
        duration: 2,
        ease: 'power3.out',
        // delay: 8.5,
        onComplete: () => {
          gsap.set('.preloader', {
            display: 'none',
          });
        },
      }, '>')

      .to('.hero__bck .hero__bck_media', {
        clipPath: 'polygon(100% 0%, 0% 0%, 0% 100%, 100% 100%)',
        duration: 1,
        ease: 'power4.inOut',
        stagger: 0.25,
      }, '>')


      .fromTo('.hero__bck', {
        scale: .8,
      }, {
        scale: 1,
        duration: 3,
        // stagger: 0.25,
        ease: 'power4.inOut',
      }, '<')


      .fromTo(header, {
        opacity: 0,
        y: 100,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to('.hero__media video', {
            scale: 1.5,
            ease: 'power2.out',
          });
        },
      }, )
      .fromTo('.hero .container', {
        opacity: 0,
        y: 100,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
      }, '<')
      .fromTo('.hero__title .lineChild', {
        opacity: 0,
        y: 100,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
      });

  });

}

preloaderNew();
