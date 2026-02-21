// 4.1
let anyArr = [1, "hi", true, null, { a: 1 }];
if (typeof document !== "undefined") document.write(anyArr.length + "<br>");

// 4.2
let arr = ['a', 'b', 'c'];
arr[3] = 'd';     // ახალი ელემენტი ინდექსით
arr[1] = 'x';     // რიგით მეორე ელემენტი ჩანაცვლება
console.log(arr);

// 4.3
let arr2 = [];
arr2.push('a', 'b', 'c');
console.log(arr2);

// 4.4
let arr3 = [1, 2, 3, 4, 5];
let key1 = 1;
let key2 = 2;
console.log(arr3[key1] + arr3[key2]);

// 4.5
let arr4 = ['a', 'b', 'c', 'd', 'e'];
delete arr4[1]; // რიგით მე-2
delete arr4[3]; // რიგით მე-4
console.log(arr4.length);
console.log(arr4);

// 4.6 (სორტირება)
let names = ['ხვიჩა', 'გოგა', 'მაკა', 'ანა', 'ინა'];
names.sort();
if (typeof document !== "undefined") document.write(names.join(", ") + "<br>");
names.reverse();
if (typeof document !== "undefined") document.write(names.join(", ") + "<br>");

// 4.6 (შეცდომა ბოლო ელემენტზე)
// შეცდომა: arr[arr.length] -> undefined, სწორი: arr[arr.length - 1]
let arr5 = [11, 22, 33, 44, 55];
console.log(arr5[arr5.length - 1]);

// 4.7 (შეცდომა მასივის შექმნაზე და ბრეკეტზე)
// შეცდომა: {10, 11, ...} არ არის მასივი; და console.log(arr.length]); ზედმეტი ]
let arr6 = [10, 11, 12, 13, 14];
console.log(arr6.length);

// 4.8 (შეცდომა lenght-ზე)
// სწორი არის length
let arr7 = [10, 11, 12, 13, 14];
console.log(arr7.length);

// 4.9
function getBlankArray() {
  return [];
}
console.log(getBlankArray());

// 4.10
function getNumOfComponents(components) {
  return components.length;
}
console.log(getNumOfComponents([1, 2, 3]));

// 4.11
const priceSum = (prices) => {
  let s = 0;
  for (let i = 0; i < prices.length; i++) s += prices[i];
  return s;
};
console.log(priceSum([10, 5, 7]));

// 4.12
function addBoll(toys) {
  toys.push("ბურთი");
  return toys;
}
let toys = ['ოვერბორდი', 'პაზლი', 'Lego'];
console.log(addBoll(toys));

// 4.13
function addToy(toy, toysArr) {
  toysArr.push(toy);
  return toysArr;
}
let toys2 = ['ოვერბორდი', 'პაზლი', 'Lego'];
let toy = 'Yo-yo';
console.log(addToy(toy, toys2));

// 4.14
function getLastToy(toysArr) {
  return toysArr[toysArr.length - 1];
}
let toys3 = ['ოვერბორდი', 'პაზლი', 'Lego', 'Yo-yo'];
console.log(getLastToy(toys3));