const gifts = [
  "₹100 cash",
  "Toy Car",
  "Chocolate Bar",
  "₹500 cash",
  "Smart Phone Cover",
  "Book",
  "HeadPhones",
  "₹50 cash",
  "Gift Voucher",
  "Watch",
  "Teddy Bear",
  "Bluetooth Speaker",
  "Movie Ticket",
  "₹200 cash",
  "Puzzel Game",
  "Perfume",
  "Sun-glasses",
  "₹1000 cash",
  "Board Game",
  "Fitness Band",
  "Digital Clock",
  "Lamp",
  "Shopping Voucher",
  "Laptop Bag",
  "Wireless Mouse",
  "Travel Mug",
  "Notebook Set",
  "Gaming Mouse Pad",
  "₹250 cash",
  "KeyChain",
  "Water Bottle",
  "Portable Charger",
  "Desk Organizer",
  "Cooking Set",
  "Action Figure",
  "₹300 cash",
  "Travel Pillow",
  "Mini Backpack",
  "Personalized Mug",
  "Gaming Controller",
  "Camera Strap",
  "Toy Robot",
  "₹750 cash",
  "Sports Equipment",
  "Pen Set",
  "Bluetooth Earbuds",
  "Digital Photo Frame",
  "Wallet",
  "Back Pack",
  "Gift Hamper",
];
gifts.forEach(function (value) {
  console.log(value);
});
const result = gifts.map(function (value) {
  console.log(value.toUpperCase());
});

const studentMarks = [83, 65, 78, 96, 79, 63, 85];
let totalSum = 0;
studentMarks.forEach(function (marks) {
  totalSum = totalSum + marks;
});
console.log(totalSum);

const totalMarks = studentMarks.reduce(function (totalSum, curr, i, arr) {
  console.log(totalSum, curr, i);
  return totalSum + curr;
}, 0);
console.log(totalMarks);

gifts.reduce(function (updatedArr, cur, i) {
  console.log(updatedArr, cur);
  updatedArr.push(cur);
  return updatedArr;
}, []);
