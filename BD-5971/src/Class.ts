// class Person {
//   name: string;
//   age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }

//   greet(): void {
//     console.log(`Hello, my name is ${this.name}`);
//   }
// }

// const p1 = new Person("Kishor", 23);
// p1.greet();




// class User {
//   public username: string;

//   constructor(username: string) {
//     this.username = username;
//   }
// }




// class BankAccount {
//   private balance: number;

//   constructor(balance: number) {
//     this.balance = balance;
//   }

//   getBalance(): number {
//     return this.balance;
//   }
// }

// const acc = new BankAccount(1000);



// class Animal {
//   protected type: string;

//   constructor(type: string) {
//     this.type = type;
//   }
// }

// class Dog extends Animal {
//   bark() {
//     console.log(this.type);
//   }
// }



// //  short constructor

// class Student {
//   constructor(
//     public name: string,
//     private rollNo: number
//   ) {}

//   getRollNo(): number {
//     return this.rollNo;
//   }
// }


// // Inheritance (extends)

// class Person {
//   name: string;

//   constructor(name: string) {
//     this.name = name;
//   }
// }

// class Developer extends Person {
//   skill: string;

//   constructor(name: string, skill: string) {
//     super(name);
//     this.skill = skill;
//   }

//   code(): void {
//     console.log(`${this.name} codes in ${this.skill}`);
//   }
// }
