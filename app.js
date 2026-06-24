const cartBtn = document.querySelector(".cart");
const cartSidebar = document.querySelector(".cart-sidebar");
const closeCartBtn = document.querySelector(".close-cart");
const burgerBtn = document.querySelector(".burger");
const menuSidebar = document.querySelector(".menu-sidebar");
const closeMenuBtn = document.querySelector(".close-menu");
const cartItemTotal = document.querySelector(".noi");
const cartPriceTotal = document.querySelector(".total-amount");
const cartContent = document.querySelector(".cart-content");
const clearCartBtn = document.querySelector(".clear-cart .btn"); 
const overlay = document.querySelector(".overlay");

let Cart = [];
let ButtonsDom = [];

cartBtn.addEventListener("click", showCart);
closeCartBtn.addEventListener("click", hideCart);

function showCart() {
  cartSidebar.classList.add("show-cart");
  overlay.classList.remove("none");
}

function hideCart() {
  cartSidebar.classList.remove("show-cart");
  overlay.classList.add("none");
}

burgerBtn.addEventListener("click", function () {
  menuSidebar.classList.add("show-menu");
  overlay.classList.remove("none");
});

closeMenuBtn.addEventListener("click", function () {
  menuSidebar.classList.remove("show-menu");
  overlay.classList.add("none");
});

class Product {
  async getProduct() {
    try {
      const response = await fetch("products.json");
      const data = await response.json();
      let products = data.items;
      products = products.map((item) => {
        const { title, price } = item.fields;
        const { id } = item.sys;
        const image = item.fields.image.fields.file.url;
        return { title, price, id, image };
      });
      return products;
    } catch (error) {
      console.error("Gagal memuat data produk:", error);
    }
  }
}

class UI {
  displayProducts(products) {
    let result = "";
    products.forEach((product) => {
      result += `
        <div class="product-card">
          <div class="product-img-container">
            <img src="${product.image}" alt="${product.title}">
          </div>
          <div class="product-info">
            <div class="product-name">${product.title}</div>
            <div class="product-footer">
              <div class="product-pricing">$${product.price}</div>
              <button class="add-to-cart" data-id="${product.id}">
                <i class="fas fa-cart-plus"></i> Add to Cart
              </button>
            </div>
          </div>
        </div>
      `;
    });
    document.querySelector(".product").innerHTML = result;
  }

  getButtons() {
    const btns = document.querySelectorAll(".add-to-cart");
    ButtonsDom = Array.from(btns);

    ButtonsDom.forEach((btn) => {
      let id = btn.dataset.id;
      let inCart = Cart.find((item) => item.id === id);

      if (inCart) {
        btn.innerHTML = `<i class="fas fa-check"></i> In Cart`;
        btn.disabled = true;
        btn.style.pointerEvents = "none";
      }

      btn.addEventListener("click", (e) => {
        e.currentTarget.innerHTML = `<i class="fas fa-check"></i> In Cart`;
        e.currentTarget.disabled = true;
        e.currentTarget.style.pointerEvents = "none";

        let cartItem = { ...Storage.getStorageProduct(id), amount: 1 };
        Cart.push(cartItem);

        Storage.saveCart(Cart);
        this.setCartValues(Cart);
        this.addCartItem(cartItem);
        showCart();
      });
    });
  }

  setCartValues(cart) {
    let tempTotal = 0;
    let itemTotal = 0;
    cart.map((item) => {
      tempTotal += item.price * item.amount;
      itemTotal += item.amount;
    });
    cartItemTotal.innerHTML = itemTotal;
    cartPriceTotal.innerHTML = parseFloat(tempTotal.toFixed(2));
  }

  addCartItem(cartItem) {
    let cartItemUi = document.createElement("div");
    cartItemUi.classList.add("cart-product-item");
    cartItemUi.innerHTML = `
      <img src="${cartItem.image}" alt="${cartItem.title}">
      <div class="cart-product-info">
        <h4>${cartItem.title}</h4>
        <h5>$${cartItem.price}</h5>
        <span class="cart-product-remove" data-id="${cartItem.id}">remove</span>
      </div>
      <div class="quantity-control">
        <i class="fas fa-chevron-up add-amount" data-id="${cartItem.id}"></i>
        <span class="no-of-items">${cartItem.amount}</span>
        <i class="fas fa-chevron-down reduce-amount" data-id="${cartItem.id}"></i>
      </div>
    `;
    cartContent.append(cartItemUi);
  }

  setupApp() {
    Cart = Storage.getCart();
    this.setCartValues(Cart);
    Cart.forEach((item) => this.addCartItem(item));
  }

  cartLogic() {
    clearCartBtn.addEventListener("click", () => this.clearCart());

    cartContent.addEventListener("click", (event) => {
      let targetElement = event.target;
      let id = targetElement.dataset.id;

      if (targetElement.classList.contains("cart-product-remove")) {
        this.removeItem(id);
        cartContent.removeChild(targetElement.parentElement.parentElement);
      } else if (targetElement.classList.contains("add-amount")) {
        let item = Cart.find((product) => product.id === id);
        item.amount++;
        Storage.saveCart(Cart);
        this.setCartValues(Cart);
        targetElement.nextElementSibling.innerHTML = item.amount;
      } else if (targetElement.classList.contains("reduce-amount")) {
        let item = Cart.find((product) => product.id === id);
        item.amount--;

        if (item.amount > 0) {
          Storage.saveCart(Cart);
          this.setCartValues(Cart);
          targetElement.previousElementSibling.innerHTML = item.amount;
        } else {
          this.removeItem(id);
          cartContent.removeChild(targetElement.parentElement.parentElement);
        }
      }
    });
  }

  clearCart() {
    let cartItemsIds = Cart.map((item) => item.id);
    cartItemsIds.forEach((id) => this.removeItem(id));
    while (cartContent.firstChild) {
      cartContent.removeChild(cartContent.firstChild);
    }
    hideCart();
  }

  removeItem(id) {
    Cart = Cart.filter((item) => item.id !== id);
    this.setCartValues(Cart);
    Storage.saveCart(Cart);

    let button = ButtonsDom.find((btn) => btn.dataset.id === id);
    if (button) {
      button.disabled = false;
      button.style.pointerEvents = "auto";
      button.innerHTML = `<i class="fas fa-cart-plus"></i> Add to Cart`;
    }
  }
}

class Storage {
  static saveProducts(products) {
    localStorage.setItem("products", JSON.stringify(products));
  }

  static getStorageProduct(id) {
    let products = JSON.parse(localStorage.getItem("products"));
    return products.find((product) => product.id === id);
  }

  static saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  static getCart() {
    return localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [];
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const ui = new UI();
  const product = new Product();

  ui.setupApp();

  product
    .getProduct()
    .then((products) => {
      ui.displayProducts(products);
      Storage.saveProducts(products);
    })
    .then(() => {
      ui.getButtons();
      ui.cartLogic();
    });
});
