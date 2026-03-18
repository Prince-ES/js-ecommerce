import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';//another syntax for exporting(while exporting the from the site, they have used this syntax for exporting so we also have to import from same syntax. their way of exporting: export default dayjs;. we can use it when we only want to export 1 thing. only one default export can be done from a file.
export const deliveryOptions = [{
  id: '1',
  deliverydays: 7,
  priceCents: 0
},{
  id: '2',
  deliverydays: 3,
  priceCents:499
},{
  id:'3',
  deliverydays: 1,
  priceCents: 999
}]

export function getDeliveryOption(deliveryOptionId) {
  let deliveryOption;
  deliveryOptions.forEach((Option)=>{
    if(Option.id === deliveryOptionId){
      deliveryOption = Option;
    }
  });

  return deliveryOption || deliveryOptions[0];
}

export function calculateDeliveryDate(deliveryOption){
  const today = dayjs();
  let deliveryDate = today.add(deliveryOption.deliverydays,'days');
  while(deliveryDate.format('dddd') === 'Saturday' || deliveryDate.format('dddd') === 'Sunday'){
    deliveryDate = deliveryDate.add(1,'days');
  }
  // if(deliveryDate.format('dddd') == 'Saturday' || deliveryDate.format('dddd') == 'sunday'){
  //  deliveryDate = deliveryDate.format('dddd') === 'Saturday' ? deliveryDate.add(2,'days'): deliveryDate.add(1,'days');
  // }//this one is also working.
  const dateString = deliveryDate.format('dddd, MMMM D');
  return dateString;
}