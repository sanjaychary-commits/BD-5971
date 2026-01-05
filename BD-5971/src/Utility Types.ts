interface Point {
  x: number;
  y: number;
}

let pointPart: Partial<Point> = {}; 
pointPart.x = 10;


interface Car {
  make: string;
  model: string;
  mileage?: number;
}

let myCar: Required<Car> = {
  make: 'Ford',
  model: 'Focus',
  mileage: 12000 
};