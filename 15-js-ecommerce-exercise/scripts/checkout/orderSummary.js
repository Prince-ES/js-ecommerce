import {cart,removeFromCart,updateDeliveryOption} from '../../data/cart.js';
import {products,getProduct} from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';

import {deliveryOptions} from '../../data/delivery-options.js';
import {getDeliveryOption} from '../../data/delivery-options.js';
import { renderPaymentSummary } from './paymentSummary.js';
import { updateCartQuantity } from '../../data/cart.js';
import { saveToStorage } from '../../data/cart.js';
// const today = dayjs();//this will give an object which contains today's date.
// const deliveryDate = today.add(7,'days');//this .add method will take two input. the first tells from which no. to increas and the 2nd which is a string tells what to increase.
//console.log(deliveryDate);//this will print an object which will have the day after 7 place from today ex(today = sunday then the output will be sunday as today is included.)
// console.log(deliveryDate.format('dddd, MMMM D'));//the format is specified in the documentation. dddd will tell days name(full) then MMMM ( months full name) then D (1-31);
import { calculateDeliveryDate } from '../../data/delivery-options.js';

export function renderOrderSummary(){
let cartSummaryHTML = '';

cart.forEach((cartItem)=>{
  const productId = cartItem.productId;

  const matchingProduct = getProduct(productId);

  const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
  
  cartSummaryHTML +=`
    <div class="cart-item-container js-cart-item-container-${productId}">
      <div class="delivery-date">
        Delivery date: ${calculateDeliveryDate(deliveryOption)}
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${matchingProduct.image}">

        <div class="cart-item-details">
          <div class="product-name">
            ${matchingProduct.name}
          </div>
          <div class="product-price">
            $${formatCurrency(matchingProduct.priceCents)}
          </div>
          <div class="product-quantity">
            <span>
              Quantity: <span class="quantity-label">${cartItem.quantity}</span>
            </span>
            <span class="update-quantity-link link-primary" data-product-id = "${productId}">
              Update
            </span>
            <input type="text" class="update-cart-input js-update-cart-input-${productId}">
            <span class="save-link " data-product-id="${productId}">Save</span>
            <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingProduct.id}">
              Delete
            </span>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-options-title">
            Choose a delivery option:
          </div>
          
          ${deliveryOptionsHTML(matchingProduct,cartItem)}
        </div>
      </div>
    </div>
  `
});

document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;


function deliveryOptionsHTML(matchingProduct,cartItem){
  let html = '';
  deliveryOptions.forEach((deliveryOption)=>{

    const priceString = deliveryOption.priceCents === 0? 'Free' : `$${formatCurrency(deliveryOption.priceCents)} -`;

    const isChecked = deliveryOption.id === cartItem.deliveryOptionId;


 html += `<div class="delivery-option js-delivery-option"
          data-product-id="${matchingProduct.id}"
          data-delivery-option-id="${deliveryOption.id}">
    <input  type="radio"
      ${isChecked ? 'checked':''}
      class="delivery-option-input"
      name="delivery-option-${matchingProduct.id}">
    <div>
      <div class="delivery-option-date">
        ${calculateDeliveryDate(deliveryOption)}
      </div>
      <div class="delivery-option-price">
        ${priceString} Shipping
      </div>
    </div>
  </div>
  `;
})

return html;
}

document.querySelector('.js-return-to-home-link').innerHTML = `${updateCartQuantity()} items`;

document.querySelectorAll('.js-delete-link')
  .forEach((link)=>{
    link.addEventListener('click',()=>{
      const productId = link.dataset.productId;//wherever also declared same variable has limited scope hence no error on declaring again.
      removeFromCart(productId);

      renderOrderSummary();

     renderPaymentSummary();
    });
  });

  document.querySelectorAll('.js-delivery-option').forEach((element)=>{
    element.addEventListener('click',()=>{
      const {productId,deliveryOptionId} = element.dataset;
      updateDeliveryOption(productId,deliveryOptionId);
      renderOrderSummary();
      renderPaymentSummary();
    });
  });



  document.querySelectorAll('.update-quantity-link').forEach((updateElement)=>{
    updateElement.addEventListener('click',()=>{
      const {productId} = updateElement.dataset;
      document.querySelector(`.js-cart-item-container-${productId}`).classList.add('isToggled');
    })
  });

  document.querySelectorAll('.save-link').forEach((saveElement)=>{
    saveElement.addEventListener('click',()=>{
      const {productId} = saveElement.dataset;
      cart.forEach((item)=>{
        if(item.productId === productId){
          item.quantity = Number(document.querySelector(`.js-update-cart-input-${productId}`).value);
          document.querySelector('.quantity-label').innerHTML = item.quantity;
          saveToStorage();
          renderOrderSummary();
          renderPaymentSummary();
        }
      });
      document.querySelector(`.js-cart-item-container-${productId}`).classList.remove('isToggled');
    })
  });

}

