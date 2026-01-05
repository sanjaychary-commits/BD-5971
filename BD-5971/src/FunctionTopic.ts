function add(a: number, b: number): number {
  return a + b;
}

console.log(add(10, 20));

// void
function logMessage(): void {
  console.log("Hello");
}

// never
function throwError(msg: string): never {
  throw new Error(msg);
}

// Type Alias
type User = {
  name: string;
  age: number;
};

let user: User = {
  name: "Kishor",
  age: 23
};


type Shape = "circle" | "square";

function getShape(shape: Shape) {
  switch (shape) {
    case "circle":
      return "Circle";
    case "square":
      return "Square";
    default:
      const check: never = shape;
      return check;
  }
}


function greet(name: string): string {
  return "Hello " + name;
}

console.log(greet("Kishor"));



// const add = (a: number, b: number): number => {
//   return a + b;
// };

// console.log(add(10, 20));


// Optional Parameters
function printName(name: string, age?: number): void {
  console.log(name, age);
}

printName("Kishor");
printName("Kishor", 23);



function welcome(name: string = "Guest"): void {
  console.log("Welcome", name);
}

welcome();
welcome("Kishor");



// function display(value: number | string): void {
//   console.log(value);
// }

// display(100);
// display("Hundred");



// function printUser(user: { name: string; age: number }): void {
//   console.log(user.name, user.age);
// }

// printUser({ name: "Kishor", age: 23 });



// type User = {
//   name: string;
//   age: number;
// };

// function showUser(user: User): void {
//   console.log(user.name);
// }

// showUser({ name: "Kishor", age: 23 });
