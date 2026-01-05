interface User {
  name: string;
  age: number;
}

let user: User = {
  name: "Kishor",
  age: 23
};


interface Employee {
  id: number;
  role?: string;
}

let emp1: Employee = { id: 1 };


interface Car {
  readonly brand: string;
  year: number;
}

let car: Car = {
  brand: "BMW",
  year: 2024
};



interface Person {
  name: string;
}

interface Developer extends Person {
  skills: string[];
}

let dev: Developer = {
  name: "Kishor",
  skills: ["JS", "TS"]
};
