// function identity<T>(value: T): T {
//   return value;
// }

// identity<number>(10);
// identity<string>("Hello");


// function getFirst<T>(arr: T[]): T {
//   return arr[0];
// }

// getFirst<number>([1, 2, 3]);
// getFirst<string>(["A", "B"]);




// interface ApiResponse<T> {
//   data: T;
//   success: boolean;
// }

// let response: ApiResponse<string> = {
//   data: "OK",
//   success: true
// };


// function getLength<T extends { length: number }>(item: T): number {
//   return item.length;
// }

// getLength("Hello");
// getLength([1, 2, 3]);
