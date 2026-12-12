// When true, the form only simulates sending. EmailJS is now configured, so this is false.
const DEMO_MODE = false;

const scaleFactor = 1 / 20;

function moveBackground(event) {
  const shapes = document.querySelectorAll('.shape');
  const x = event.clientX * scaleFactor;
  const y = event.clientY * scaleFactor;

  for (let i = 0; i < shapes.length; ++i) {
    const isOdd = i % 2 !== 0;
    const oddInteger = isOdd ? -1 : 1;
    shapes[i].style.transform = `translate(${x * oddInteger}px, ${y * oddInteger}px)`;
  }
}

let contrastToggle = false;
function toggleContrast() {
  contrastToggle = !contrastToggle;
  if (contrastToggle) {
    document.body.classList += ' dark-theme';
  } else {
    document.body.classList.remove('dark-theme');
  }
}

let isModalOpen = false;
function toggleModal() {
  isModalOpen = !isModalOpen;
  if (isModalOpen) {
    document.body.classList += ' modal--open';
  } else {
    document.body.classList.remove('modal--open');
  }
}

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector('.modal__overlay--loading');
  const success = document.querySelector('.modal__overlay--success');
  loading.classList += ' modal__overlay--visible';

  if (DEMO_MODE) {
    // No email is sent in demo mode: just plays the loading -> success flow.
    setTimeout(() => {
      loading.classList.remove('modal__overlay--visible');
      success.classList += ' modal__overlay--visible';
    }, 1000);
    return;
  }

  emailjs
    .sendForm(
      'service_53zyztj',
      'template_7eh8x0j',
      event.target,
      'Kzh5z6k4W9Tr7jBED'
    )
    .then(() => {
      loading.classList.remove('modal__overlay--visible');
      success.classList += ' modal__overlay--visible';
    })
    .catch(() => {
      loading.classList.remove('modal__overlay--visible');
      alert(
        'The email service is temporarily unavailable. Please contact me directly through LinkedIn.'
      );
    });
}
