let openbtn = document.querySelector('.header__mb-open-burger-button');
let closebtn = document.querySelector('.header__mb-close-burger-button');
let menudiv = document.querySelector('.header__mb-div');
let easyBtn = document.querySelector('.easy__button');
let modal = document.querySelector('.modal');
let modalClose = document.querySelector('.modal__close');
let modalAccept = document.querySelector('.modal__button1');

openbtn.addEventListener("click", () => {
    menudiv.classList.toggle("active");
    openbtn.style.display = 'none'
    closebtn.style.display = 'block'
})
closebtn.addEventListener("click", () => {
    menudiv.classList.toggle("active");
    openbtn.style.display = 'block'
    closebtn.style.display = 'none'
})

const closeModal = () => {
  if (modal) {
    modal.classList.add('modal--hidden');
  }
};

if (easyBtn && modal) {
  easyBtn.addEventListener('click', () => {
    modal.classList.remove('modal--hidden');
  });
}

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modalAccept) {
  modalAccept.addEventListener('click', closeModal);
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}