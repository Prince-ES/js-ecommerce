import {formatCurrency} from'./utils/money.js';
import {loadProducts, loadProductsFetch} from '../data/products.js';
import { getProduct } from '../data/products.js';
import {cart, addToCart} from '../data/cart.js';
import { orders } from '../data/order.js';
import { saveToStorage } from '../data/order.js';

function updateCartQuantity(){
  let cartQuantity = 0;
  // cart.forEach((cartItem)=> {
  //   cartQuantity += cartItem.quantity;
  // })
  orders.forEach((order)=>{
    order.products.forEach((product)=>{
      cartQuantity += product.quantity;
    })
  })
  document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
}


function calcOrderDate(dateCode){
  const dateStr = dateCode;
  const date = new Date(dateStr);

  //get the day of the week and date
  const options = {month:'long', day:'numeric'};
  const formattedDate = date.toLocaleDateString('en-US', options);
  return formattedDate;
}

export function getOrder(orderId){
  let matchingOrder = '';
  orders.forEach((order)=>{
    if(orderId === order.id){
      matchingOrder = order;
    }
  })
  return matchingOrder;
}

// new Promise((resolve)=>{
//   loadProducts(()=>{
//     resolve();
//   })
// }).then(()=>{
//   renderOrdersGrid();
// })

loadProductsFetch().then(()=>{
  renderOrdersGrid();
});

function renderOrdersGrid(){ 

  document.querySelector('.orders-grid').innerHTML = '';//if not reseted then when this whole function is called after buy again button, it'll contain all the previous elements and new elements with new size.

  updateCartQuantity(); 
  let ordersGrid = '';
  
  
  orders.forEach((order)=>{
    let allOrdersHTML = ``;
    allOrdersHTML = `
    <div class="order-container-${order.id}">            
      <div class="order-header">
        <div class="order-header-left-section">
          <div class="order-date">
            <div class="order-header-label">Order Placed:</div>
            <div>${calcOrderDate(order.orderTime)}</div>
          </div>
          <div class="order-total">
            <div class="order-header-label">Total:</div>
            <div>$${formatCurrency(order.totalCostCents)}</div>
          </div>
        </div>

        <div class="order-header-right-section">
          <div class="order-header-label">Order ID:</div>
          <div>${order.id}</div>
        </div>
      </div>
    </div>`;

    document.querySelector('.orders-grid').innerHTML += allOrdersHTML;
    // console.log(order.products[productIndex].productId);
    
    // console.log(product);
    order.products.forEach((singleProduct)=>{
      const product = getProduct(singleProduct.productId);//how to access products.
     
      ordersGrid += ` 
      <div class="order-details-grid">
        <div class="product-image-container">
          <img src="${product.image}">
        </div>

        <div class="product-details">
          <div class="product-name">
            ${product.name}
          </div>
          <div class="product-delivery-date">
            Arriving on: ${calcOrderDate(singleProduct.estimatedDeliveryTime)}
          </div>
          <div class="product-quantity">
            Quantity: ${singleProduct.quantity}
          </div>
          <button class="buy-again-button button-primary js-buy-again-button" data-product-id="${singleProduct.productId}"; data-order-id="${order.id}">
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
          </button>
        </div>

        <div class="product-actions js-product-actions">
          <a href="tracking.html?orderId=${order.id}&productId=${product.id}">
            <button class="track-package-button button-secondary js-track-package-button"; data-order-id="${order.id}"; data-product-id="${product.id}">
              Track package
            </button>
          </a>
        </div>
      </div>`
    });
    document.querySelector(`.order-container-${order.id}`).innerHTML += ordersGrid; 
    ordersGrid = '';   
    
  });

  document.querySelectorAll('.js-buy-again-button').forEach((buyAgain)=>{
    buyAgain.addEventListener('click',()=>{
      console.log('hello');
      const prodId = buyAgain.dataset.productId;
      const orderId = buyAgain.dataset.orderId;
      console.log(prodId);
      const order = getOrder(orderId);
      order.products.forEach((product)=>{
       if(prodId === product.productId ){
          product.quantity++;
       }
      })
      addToCart(prodId);      
      updateCartQuantity();
      saveToStorage();
      renderOrdersGrid()
      // window.location.href = 'orders.html';//bad user experience, lost of where we were on page etc. are the cons.
    })
  });
  console.log(orders);

  // document.querySelectorAll('.js-track-package-button')
  // .forEach((order)=>{
  //   order.addEventListener('click',()=>{
  //     const orderId = order.dataset.orderId;
  //     const proId = order.dataset.productId;
  //     // window.localStorage.href = `tracking.html?orderId:${orderId}&${proId}`;
  //   })
  // })
}

