import { addToCart,loadFromStorage } from "../../data/cart.js";
import {cart} from "../../data/cart-class.js";

describe('test suite: addToCart',()=>{
  it('adds an existing  product to the cart',() => {
    spyOn(localStorage,'setItem');
    // console.log(JSON.parse(localStorage.getItem('cart-oop')));
    cart.cartItems = [{
      productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity:1,
      deliveryOptionId: '1'
    }]
      // loadFromStorage();//this will give the cart value from above spyOn localStorage getItem;
      cart.addToCart('15b6fc6f-327a-4ec4-896f-486349e85a3d',1);//inside this function when the save to storage is called. inside save to storage there is a localStorage.setIem which we also have in this block so this one will be used. and hence out main localStorage will not get affected.
      expect(cart.cartItems.length).toEqual(1);
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
      expect(localStorage.setItem).toHaveBeenCalledWith('cart-oop',JSON.stringify(cart.cartItems));    

      expect(cart.cartItems[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
      expect(cart.cartItems[0].quantity).toEqual(2);
  });

  it('adds a new product to the cart',() => {
    spyOn(localStorage,'setItem');//in the add to cart function, after adding the product to cart we were saving changes to localStorage and below in the test when we pass the product, we don't actually want to save changes in local storage so we used this.this will replace the set item with the fake version and later when the call will be made then it'll be added to this mock and will not affect the real localStorage.

    cart.cartItems = [];

      // loadFromStorage();

    cart.addToCart(`e43638ce-6aa0-4b85-b27f-e1d07eb678c6`,1);
    expect(cart.cartItems.length).toEqual(1);

    //we can check if addToCart calls setItem at some point
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);//this checks how many times the give method called. this only works if this method has been mocked with spyOn.
    expect(cart.cartItems[0].productId).toEqual(`e43638ce-6aa0-4b85-b27f-e1d07eb678c6`);
    expect(cart.cartItems[0].quantity).toEqual(1);
  });
})
