import { addToCart,cart,loadFromStorage, updateDeliveryOption } from "../../data/cart.js";
import { removeFromCart } from "../../data/cart.js";
import { renderOrderSummary } from "../../scripts/checkout/orderSummary.js";

describe('test suite: addToCart',()=>{

  beforeEach(()=>{
    spyOn(localStorage,'setItem');
  });
  it('adds an existing  product to the cart',() => {
    // spyOn(localStorage,'setItem');//using before hook so comment out.
    spyOn(localStorage,'getItem').and.callFake(()=>{//now we'll get this item in the cart by default when this case will be tested 
      return JSON.stringify([{
        productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity:1,
        deliveryOptionId: '1'
      }]);      
    });
      loadFromStorage();//this will give the cart value from above spyOn(mocked) localStorage getItem; 
      addToCart('15b6fc6f-327a-4ec4-896f-486349e85a3d');
      expect(cart.length).toEqual(1);
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
      expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
      expect(cart[0].quantity).toEqual(2);
      expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify(cart));//on clicking reaching addToCart function(atline 14) it is called with a product id, and add to cart function also saves the changes to local storage but we don't want this test to change our actual localStorage so we mocked the localStorage.setItem. so now when addToCart function calls saveToStorage. the savetoStorage function contains localStorage.setItem which sets cart to localStorage so when it is called the function uses localStorage.setItem from this block and adds the item to mocked storage. we were saving cart to localStorage so from this expect we are checking if we are really saving cart to setItem or not.
  });

  it('adds a new product to the cart',() => {
    // spyOn(localStorage,'setItem');//in the add to cart function, after adding the product to cart we were saving changes to localStorage and below in the test when we pass the product in addToCart function, we don't  want to save changes in main local storage so we used this.this will replace the set item with the fake version and later when the call will be made then it'll be added to this mock and will not affect the real localStorage. using beforeEach hook so comment outed.

    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([]);
    });

      loadFromStorage();

    addToCart(`e43638ce-6aa0-4b85-b27f-e1d07eb678c6`);
    expect(cart.length).toEqual(1);

    //we can check if addToCart calls setItem at some point
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);//this checks how many times the give method called. this only works if this method has been mocked with spyOn.
    expect(cart[0].productId).toEqual(`e43638ce-6aa0-4b85-b27f-e1d07eb678c6`);
    expect(cart[0].quantity).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify(cart));//on clicking reaching addToCart function(atline 14) it is called with a product id, and add to cart function also saves the changes to local storage but we don't want this test to change our actual localStorage so we mocked the localStorage.setItem. so now when addToCart function calls saveToStorage. the savetoStorage function contains localStorage.setItem which sets cart to localStorage so when it is called the function uses localStorage.setItem from this block and adds the item to mocked storage. we were saving cart to localStorage so from this expect we are checking if we are really saving cart to setItem or not.
  });
});

describe('test suite: removeFromCart',()=>{
  const productId1='e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  const productId3 = '83d4ca15-0f35-48f5-b7a3-1ea210004f2e';
  beforeEach(()=>{
    spyOn(localStorage,'setItem');
    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([{
        productId:productId1,
        quantity:2,
        deliveryOptionId:'1'
      },{
        productId:productId2,
        quantity:1,
        deliveryOptionId: '2'
      }]);      
    });
      loadFromStorage();
  });


  it('removes product from the cart',()=>{
      removeFromCart(productId1);
      expect(cart.length).toEqual(1);
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);

  });

  it('removes product that is not in the cart',()=>{
      removeFromCart(productId3);//removing a product that doesn't exist in cart should do nothing;
      expect(cart.length).toEqual(2);
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
  })
  
});

describe('test suite: updateDeliveryOption',()=>{
  const productId1='e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  const productId3 = '83d4ca15-0f35-48f5-b7a3-1ea210004f2e';

  beforeEach(()=>{
    spyOn(localStorage,'setItem');
    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([{
        productId:productId1,
        quantity:2,
        deliveryOptionId:'1'
      },{
        productId:productId2,
        quantity:1,
        deliveryOptionId: '2'
      }]);      
    });
      loadFromStorage();
  });
  it('updateDeliveryOption',()=>{

      updateDeliveryOption(productId1,3);
      expect(cart[0].deliveryOptionId).toEqual(3);
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
      expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify(cart));    

  });

  it('tests edge case',()=>{
    updateDeliveryOption(productId3,3);
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  })
});

