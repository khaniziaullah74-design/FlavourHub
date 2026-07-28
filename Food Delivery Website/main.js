var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const themeBtn = document.querySelector(".theme-btn");
const themeIcon = themeBtn.querySelector("i");
const closeBtn = document.querySelector('.close-btn');
const cardList = document.querySelector('.card-list')
const cartList = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total'); 
const cartValue = document.querySelector('.cart-value');
const hamburger  = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const bars = document.querySelector('.fa-bars');


cartIcon.addEventListener("click", (e) => {
  e.preventDefault();
  cartTab.classList.add("cart-tab-active");
});

closeBtn.addEventListener("click", (e) => {
  e.preventDefault();
  cartTab.classList.remove("cart-tab-active");
});

hamburger.addEventListener('click', (e) => {
  e.preventDefault();
  mobileMenu.classList.toggle('mobile-menu-active');
});
hamburger.addEventListener('click', (e) => {
  e.preventDefault();
  bars.classList.toggle('fa-bars');
  bars.classList.toggle('fa-xmark');
})


// Load saved theme
if(localStorage.getItem("theme") === "dark"){
    document.documentElement.classList.add("dark-theme");
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
}

themeBtn.addEventListener("click",(e)=>{
    e.preventDefault();

    document.documentElement.classList.toggle("dark-theme");

    if(document.documentElement.classList.contains("dark-theme")){

        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");

        localStorage.setItem("theme","dark");

    }else{

        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");

        localStorage.setItem("theme","light");

    }

});

    



let productList = [];
let cartProduct = []; 

const updateTotals = () => {
  let totalPrice = 0;
  let totalQuantity = 0;


  document.querySelectorAll('.item').forEach(item => {

    const quantity = parseInt(item.querySelector('.quantity-value').textContent);
    const price = parseFloat(item.querySelector('.item-total').textContent.replace('$',''));
    totalPrice += price;
    totalQuantity += quantity;
  })

  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
  cartValue.textContent = totalQuantity;
}

const showCards = (products = productList) => {

    cardList.innerHTML = "";

    products.forEach(product => {

        const orderCard = document.createElement("div");

        orderCard.classList.add("order-card");

        orderCard.innerHTML = `
            <div class="card-image">
                <img src="${product.image}">
            </div>

            <h4>${product.name}</h4>
             <p>${product.category}</p>
            <h4 class="price">${product.price}</h4>

            <a href="#" class="btn card-btn">
                Add to Cart
            </a>
        `;

        cardList.appendChild(orderCard);

        orderCard.querySelector(".card-btn").addEventListener("click",(e)=>{
            e.preventDefault();
            addToCart(product);
        });

    });

}


const addToCart = (product) => {

  const existingProduct = cartProduct.find(item => item.id === product.id);

if (existingProduct) {

    const cartItems = document.querySelectorAll(".item");

    cartItems.forEach(item => {

        if (item.dataset.id == product.id) {

            const quantityValue = item.querySelector(".quantity-value");
            const itemTotal = item.querySelector(".item-total");

            let quantity = parseInt(quantityValue.textContent);
            quantity++;

            quantityValue.textContent = quantity;

            const price = parseFloat(product.price.replace("$", ""));
            itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;

        }

    });

    updateTotals();
    return;
}

  cartProduct.push(product);

  let price = parseFloat(product.price.replace('$',''))
  let quantity = 1;

const cartItem = document.createElement("div");
cartItem.classList.add("item");
cartItem.dataset.id = product.id;


  cartItem.innerHTML = `
     <div class="item-image">
                <img src="${product.image}" >
              </div>
              <div class="detail">
                <h4>${product.name}</h4>
                <h4 class="item-total">${product.price}</h4>
              </div>
              <div class="flex ">
                <a href="#" class="quantity-btn minus">
                  <i class="fa-solid fa-minus"></i>
                </a>
                <h4 class="quantity-value">1</h4>
                <a href="#" class="quantity-btn plus">
                  <i class="fa-solid fa-plus"></i>
                </a>
              </div>
    `;

  cartList.appendChild(cartItem);
  updateTotals();


    const plusBtn = cartItem.querySelector('.plus');
    const quantityValue = cartItem.querySelector('.quantity-value');
    const itemTotal = cartItem.querySelector('.item-total');
    const minusBtn = cartItem.querySelector('.minus');



  plusBtn.addEventListener('click', (e) => {
  e.preventDefault();
  quantity++;
  quantityValue.textContent = quantity;
  itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
  updateTotals();
});

minusBtn.addEventListener('click', (e) => {
  e.preventDefault();

  let quantity = parseInt(quantityValue.textContent);

  if (quantity > 1) {

      quantity--;

      quantityValue.textContent = quantity;
      itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;

      updateTotals();

  } else {

      cartItem.classList.add("slide-out");

      setTimeout(() => {
          cartItem.remove();
          cartProduct = cartProduct.filter(item => item.id !== product.id);
          updateTotals();
      }, 300);

  }
});
}
const initApp = () => {
  fetch('./products.json').then
    (response => response.json()).then
    (data => {
      productList = data;
      showCards();
    })
}
initApp();


const searchInput = document.getElementById("search");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    const filteredProducts = productList.filter(product =>

        product.name.toLowerCase().includes(value) ||
         (product.category && product.category.toLowerCase().includes(value))

    );

    showCards(filteredProducts);

});