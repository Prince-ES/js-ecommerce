import {Product,Clothing,Appliance,products} from '../../data/products.js';

const normProduct = new Product({
  id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
  image: "images/products/athletic-cotton-socks-6-pairs.jpg",
  name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
  rating: {
    stars: 4.5,
    count: 87
  },
  priceCents: 1090,
  keywords: [
    "socks",
    "sports",
    "apparel"
  ]
});

const inheritedClothingProduct = new Clothing( {
  id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
  image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
  name: "Adults Plain Cotton T-Shirt - 2 Pack",
  rating: {
    stars: 4.5,
    count: 56
  },
  priceCents: 799,
  keywords: [
    "tshirts",
    "apparel",
    "mens"
  ],
  type: "clothing",
  sizeChartLink: "images/clothing-size-chart.png"
});

const inheritedApplianceProduct = new Appliance({
  id: "54e0eccd-8f36-462b-b68a-8182611d9add",
  image: "images/products/black-2-slot-toaster.jpg",
  name: "2 Slot Toaster - Black",
  rating: {
    stars: 5,
    count: 2197
  },
  priceCents: 1899,
  keywords: [
    "toaster",
    "kitchen",
    "appliances"
  ],
  type : 'appliance',
  instructionsLink: "images/appliance-instructions.png",
  warrantyLink:"images/appliance-warranty.png"
});

describe('test suite: tests for normal classes',()=>{

  it('tests if the Product class works correctly',()=>{
    expect(normProduct.extraInfoHTML()).toEqual('');
    expect(normProduct.id).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
  });

});

describe('test suite: tests for inherited classes',()=>{
  it('tests clothing : inherited class',()=>{
    expect(inheritedClothingProduct.sizeChartLink).toEqual("images/clothing-size-chart.png");
    expect(inheritedClothingProduct.extraInfoHTML()).toEqual(`
      <a href="${inheritedClothingProduct.sizeChartLink}" target ="blank">Size chart</a>`);
  });

  it('tests Appliance: inherited class',()=>{
    expect(inheritedApplianceProduct.instructionsLink).toEqual('images/appliance-instructions.png');
    expect(inheritedApplianceProduct.warrantyLink).toEqual('images/appliance-warranty.png');
    expect(inheritedApplianceProduct.extraInfoHTML()).toEqual(`<a href="${inheritedApplianceProduct.instructionsLink}" target ="blank">Instructions</a>
      <a href="${inheritedApplianceProduct.warrantyLink}" target ="blank">Warranty</a>`);
  });
});


// describe('test suite: tests for Clothing class',()=>{
  
// })