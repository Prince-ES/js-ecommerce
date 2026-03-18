import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
// import isSatSun from './15f.js';
import {isWeekend as isSatSun} from './15f.js';
const Today = dayjs();
//5 days from today
let deliveryDay = Today.add(5,'days');
console.log(deliveryDay.format('dddd, MMMM D'));
//1 month from today
 deliveryDay = Today.add(1,'months');
 console.log(deliveryDay.format('dddd, MMMM D'));
 //1 month before today
 deliveryDay = Today.subtract(1,'months');
 console.log(deliveryDay.format('dddd, MMMM D'));
 //day of the week format
 console.log(Today.format('dddd'));


 isSatSun(Today.format('dddd'));
 isSatSun(deliveryDay.subtract(1,'days').format('dddd'));
 isSatSun(deliveryDay.add(5,'days').format('dddd'));