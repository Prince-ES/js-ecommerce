//Exercise:1
const xhr = new XMLHttpRequest();

xhr.addEventListener('load',()=>{
  console.log(xhr.response);
})

xhr.open('GET','https://supersimplebackend.dev/greeting');
xhr.send();

//exercise:2
fetch('https://supersimplebackend.dev/greeting').then((response)=>{
  return response.text();
}).then((greeting)=>{
  console.log(greeting);
})

//Exercise:3
async function greet(){
 const value = await fetch('https://supersimplebackend.dev/greeting');
 const response = await value.text();
  console.log(response);
}

greet();

//Exercise:4
/*
async function greet2(){
  const response = await fetch('https://supersimplebackend.dev/greeting',{
    method:'POST',
    headers:{
      'content-type':'application/json'
    },
    body:JSON.stringify({
      name:"prince"
    })
  });

  const op = await response.text();

  console.log(op);
}

greet2();
*/

//Exercise: 5
/*
fetch('https://amazon.com').then(()=>{
  return response.json();
}).then((respoonse)=>{
  console.log(respoonse);
});
*/

//exercise: 6
/*
fetch('https://amazon.com').then(()=>{
  return response.json();
}).then((respoonse)=>{
  console.log(respoonse);
}).catch(()=>{
  console.log("cross origin reference sharing error");
})
  */

//exercise 7
async function greet3(){
  try{
  const response = await fetch('https://supersimplebackend.dev/greeting',{
    method: 'POST',
    headers:{
      'content-type':'application/json'
    }
  });

  if(response.status >= 400){
    throw response;
  }

  const text = await response.text();
  console.log(text);

  }catch(error){
    if(error.status === 400){
      console.log(await error.json());
    }else{
      console.log('Network error. Please try again later.');
    }
  }
}

greet3();

//rest of the exercise will be done in the project code.


