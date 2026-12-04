/* =====================================================
   ABUBAKAR PORTFOLIO
   Main JavaScript
===================================================== */


/* =====================================================
   1. MOBILE NAVIGATION
===================================================== */

const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {

  menuButton.addEventListener('click', () => {

    const isOpen = navigation.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(isOpen));

    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );

  });


  // Close menu after clicking a navigation link

  navigation.querySelectorAll('a').forEach((link) => {

    link.addEventListener('click', () => {

      navigation.classList.remove('open');

      menuButton.setAttribute('aria-expanded', 'false');

      menuButton.setAttribute(
        'aria-label',
        'Open navigation menu'
      );

    });

  });


  // Close menu using Escape key

  document.addEventListener('keydown', (event) => {

    if (event.key === 'Escape') {

      navigation.classList.remove('open');

      menuButton.setAttribute('aria-expanded', 'false');

      menuButton.setAttribute(
        'aria-label',
        'Open navigation menu'
      );

    }

  });

}


/* =====================================================
   2. PROFILE IMAGE HANDLING
===================================================== */

const profileImage = document.querySelector('#profile-image');

const placeholder = document.querySelector('#photo-placeholder');


if (profileImage && placeholder) {

  // Hide placeholder when image loads

  const handleImageLoad = () => {

    placeholder.style.display = 'none';

    profileImage.style.display = 'block';

  };


  // Show placeholder if image fails

  const handleImageError = () => {

    profileImage.style.display = 'none';

    placeholder.style.display = 'block';

  };


  profileImage.addEventListener('load', handleImageLoad);

  profileImage.addEventListener('error', handleImageError);


  // Handle image already loaded before JS execution

  if (profileImage.complete) {

    if (profileImage.naturalWidth > 0) {

      handleImageLoad();

    } else {

      handleImageError();

    }

  }

}


/* =====================================================
   3. SCROLL REVEAL ANIMATION
===================================================== */

const revealElements = document.querySelectorAll('.reveal');


if ('IntersectionObserver' in window) {

  const revealObserver = new IntersectionObserver(

    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add('show');

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12
    }

  );


  revealElements.forEach((element) => {

    revealObserver.observe(element);

  });

} else {

  // Fallback for older browsers

  revealElements.forEach((element) => {

    element.classList.add('show');

  });

}


/* =====================================================
   4. AUTOMATIC FOOTER YEAR
===================================================== */

const yearElement = document.querySelector('#year');

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


/* =====================================================
   END OF PORTFOLIO JAVASCRIPT
===================================================== */
