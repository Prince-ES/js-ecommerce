import {orders} from'../data/order.js';
import { getProduct } from '../data/products.js';
import { loadProductsFetch } from '../data/products.js';

function getOrder(orderId){
  let matchingOrder = '';
  orders.forEach((order)=>{
    if(orderId === order.id){
      matchingOrder = order;
    }
  })
  return matchingOrder;
}

const time = new Date();

function otherTimes(encoded){
  let currTime = 0;
  currTime = new Date(encoded);
  return currTime;
}

function calcOrderDate(dateCode){
  const dateStr = dateCode;
  const date = new Date(dateStr);

  //get the day of the week and date
  const options = {weekday:'long',month:'long', day:'numeric'};
  const formattedDate = date.toLocaleDateString('en-US', options);
  return formattedDate;
}

loadProductsFetch().then(()=>{
  trackingPage();
});

function trackingPage(){
  const url = new URL(window.location.href);
  let orderId = url.searchParams.get('orderId');
  let prodId = url.searchParams.get('productId');
    

  const productInCart = getProduct(prodId);
  let product1 = '';
  const order = getOrder(orderId);
  order.products.forEach((product)=>{
    if(product.productId === prodId){
      product1 = product;
    }
  })

console.log();

  document.querySelector('.order-tracking').innerHTML = '';


  document.querySelector('.order-tracking').innerHTML =`        
    <a class="back-to-orders-link link-primary" href="orders.html">
      View all orders
    </a>

    <div class="delivery-date">
      Arriving on ${calcOrderDate(product1.estimatedDeliveryTime)}
    </div>

    <div class="product-info">
      ${productInCart.name}
    </div>

    <div class="product-info">
      quantity: ${product1.quantity}
    </div>

    <img class="product-image" src="${productInCart.image}">

    <div class="progress-labels-container">
      <div class="progress-label js-progress-label-1">
        Preparing
      </div>
      <div class="progress-label js-progress-label-2">
        Shipped
      </div>
      <div class="progress-label js-progress-label-3">
        Delivered
      </div>
    </div>

    <div class="progress-bar-container">
      <div class="progress-bar" style="width:${(((time.getTime())-(otherTimes(order.orderTime).getTime()))/((otherTimes(product1.estimatedDeliveryTime).getTime())-(otherTimes(order.orderTime).getTime())))*100}%"></div>
    </div>`;

    let progressBarPercentage = (((time.getTime())-(otherTimes(order.orderTime).getTime()))/((otherTimes(product1.estimatedDeliveryTime).getTime())-(otherTimes(order.orderTime).getTime())))*100;
    console.log(progressBarPercentage);
    document.querySelectorAll('.progress-label').forEach((item)=>{
      if(item.classList.contains('current-status')){
        item.classList.remove('current-status');
      }
    });
    if(progressBarPercentage > 0 && progressBarPercentage <= 49){
      // document.querySelectorAll('.progress-label').forEach((item)=>{
      //   if(item.classList.contains('current-status')){
      //     item.classList.remove('current-status');
      //   }
      // });
      document.querySelector('.js-progress-label-1').classList.add('current-status');
    }else if(progressBarPercentage > 49 && progressBarPercentage <= 99 ){
      // document.querySelectorAll('.progress-label').forEach((item)=>{
      //   if(item.classList.contains('current-status')){
      //     item.classList.remove('current-status');
      //   }

      // });
      document.querySelector('.js-progress-label-2').classList.add('current-status');
    }else if(progressBarPercentage >99){
      // document.querySelectorAll('.progress-label').forEach((item)=>{
      //   if(item.classList.contains('current-status')){
      //     item.classList.remove('current-status');
      //   }

      // });
      document.querySelector('.js-progress-label-3').classList.add('current-status');
    }
}


