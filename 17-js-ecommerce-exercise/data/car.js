class Car{
  #brand;
  #model;
  #speed = 0;
  isTrunkOpen;
  constructor(carsType){
    this.brand = carsType.brand;
    this.model = carsType.model;
  }

  displayInfo(){
    console.log(`${this.brand},${this.model}`);
    console.log(this.speed);
    console.log(this.isTrunkOpen);
  }

  go(){
    if (this.isTrunkOpen){
      return;
    }
    if(this.speed != 200){
      this.speed += 5;
    }
  }

  brake(){
    if(this.speed != 0){
     this.speed-=5;
    }
  }

  openTrunk(){
    this.isTrunkOpen = true;
  }

  closeTrunk(){
    this.isTrunkOpen = false;
  }

}

class RaceCar extends Car{
  acceleration;
  topSpeed = 300;
  
  constructor (raceCars){
    super(raceCars);
    this.acceleration = raceCars.acceleration;   
    this.isTrunkOpen = false; 
  }

  go(){
    if(this.speed + this.acceleration <= this.topSpeed){//if we've made the speed property private in Car class and a property which is private is only accessible in it's class so to use the speed property from the parent class, we'll need to make it public again. OOP is less popular in javaScript because it is missing some features of OOP, like "protected" property. it can be accessed inside a class and it's child classes.
    this.speed += this.acceleration;
    }
  }
  brake(){
    if(this.speed > 0){
      this.speed -= this.acceleration;
    }
  }
  openTrunk(){
   return;
  }
    
  closeTrunk(){
    return;
  }
}

const car1 = new Car({brand:'Toyota',model: 'carolla'});
const car2 = new Car({brand: 'Tesla', model:'Model 3'});
console.log(car1.displayInfo());//check if expected reference error or something else to be done.
console.log(car2.displayInfo());
car1.go();
car2.go();
car1.go();
car1.brake();
car1.brake();
car1.brake();
console.log(car1.speed);
console.log(car2.speed);

car1.isTrunkOpen  = false;
car2.isTrunkOpen = false;
car1.go();
car2.go();
console.log(car1.speed);
console.log(car2.speed);
console.log(car1,car2);

const race = new RaceCar({brand: 'McLaren', model: 'F1', acceleration:20});

console.log(race);
race.go();
race.go();
race.openTrunk();
race.go();
race.brake();
console.log(race);
