'use strict';

// modal variables
const modal = document.querySelector('[data-modal]');
const modalCloseBtn = document.querySelector('[data-modal-close]');
const modalCloseOverlay = document.querySelector('[data-modal-overlay]');

// modal function
const modalCloseFunc = function () { modal.classList.add('closed') }

// modal eventListener
modalCloseOverlay.addEventListener('click', modalCloseFunc);
modalCloseBtn.addEventListener('click', modalCloseFunc);





// notification toast variables
const notificationToast = document.querySelector('[data-toast]');
const toastCloseBtn = document.querySelector('[data-toast-close]');

// notification toast eventListener
toastCloseBtn.addEventListener('click', function () {
  notificationToast.classList.add('closed');
});





// mobile menu variables
const mobileMenuOpenBtn = document.querySelectorAll('[data-mobile-menu-open-btn]');
const mobileMenu = document.querySelectorAll('[data-mobile-menu]');
const mobileMenuCloseBtn = document.querySelectorAll('[data-mobile-menu-close-btn]');
const overlay = document.querySelector('[data-overlay]');

for (let i = 0; i < mobileMenuOpenBtn.length; i++) {

  // mobile menu function
  const mobileMenuCloseFunc = function () {
    mobileMenu[i].classList.remove('active');
    overlay.classList.remove('active');
  }

  mobileMenuOpenBtn[i].addEventListener('click', function () {
    mobileMenu[i].classList.add('active');
    overlay.classList.add('active');
  });

  mobileMenuCloseBtn[i].addEventListener('click', mobileMenuCloseFunc);
  overlay.addEventListener('click', mobileMenuCloseFunc);

}





// accordion variables
const accordionBtn = document.querySelectorAll('[data-accordion-btn]');
const accordion = document.querySelectorAll('[data-accordion]');

for (let i = 0; i < accordionBtn.length; i++) {

  accordionBtn[i].addEventListener('click', function () {

    const clickedBtn = this.nextElementSibling.classList.contains('active');

    for (let i = 0; i < accordion.length; i++) {

      if (clickedBtn) break;

      if (accordion[i].classList.contains('active')) {

        accordion[i].classList.remove('active');
        accordionBtn[i].classList.remove('active');

      }

    }

    this.nextElementSibling.classList.toggle('active');
    this.classList.toggle('active');

  });

}
// SindhMart Functionality
document.addEventListener('DOMContentLoaded', () => {
    updateUserActions();
    updateProductLinks();
});

async function updateUserActions() {
    const userActions = document.querySelector('.header-user-actions');
    if (!userActions) return;

    const response = await fetch('/api/user');
    const data = await response.json();

    const personBtn = userActions.querySelector('.action-btn:first-child');
    const bagBtn = userActions.querySelector('.action-btn:last-child');
    
    // Update cart count
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const countSpan = bagBtn.querySelector('.count');
    if (countSpan) countSpan.textContent = cart.length;
    
    bagBtn.onclick = () => window.location.href = '/cart';

    if (data.loggedIn) {
        personBtn.innerHTML = `<ion-icon name="log-out-outline"></ion-icon>`;
        personBtn.title = `Logout (${data.user.username})`;
        personBtn.onclick = async () => {
            await fetch('/api/logout');
            window.location.reload();
        };
    } else {
        personBtn.onclick = () => window.location.href = '/login';
    }
}

function updateProductLinks() {
    // This function maps the static products in index.html to their detail pages
    // Based on the sample products.json I created
    const products = document.querySelectorAll('.product-grid .showcase');
    products.forEach((product, index) => {
        const id = index + 1; // Assuming IDs 1-6 match the order in index.html
        const titleLink = product.querySelector('.showcase-title');
        const imgLink = product.querySelector('.showcase-banner');
        const eyeBtn = product.querySelector('.btn-action [name="eye-outline"]')?.parentElement;
        const bagBtn = product.querySelector('.btn-action [name="bag-add-outline"]')?.parentElement;

        if (titleLink) titleLink.href = `/product/${id}`;
        if (imgLink) {
            imgLink.style.cursor = 'pointer';
            imgLink.onclick = () => window.location.href = `/product/${id}`;
        }
        if (eyeBtn) eyeBtn.onclick = (e) => {
            e.stopPropagation();
            window.location.href = `/product/${id}`;
        };
        if (bagBtn) bagBtn.onclick = async (e) => {
            e.stopPropagation();
            addToCart(id);
        };
    });
}

async function addToCart(id) {
    const userRes = await fetch('/api/user');
    const userData = await userRes.json();

    if (!userData.loggedIn) {
        alert('Please login to add items to cart');
        window.location.href = '/login';
        return;
    }

    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const response = await fetch(`/api/products/${id}`);
    const product = await response.json();
    
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Product added to cart!');
    updateUserActions();
}
