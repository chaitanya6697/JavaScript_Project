const pickBtn = document.getElementById("pickNumber");
const resultBtn = document.getElementById("result");
const lotterysheetcontainer = document.getElementById("lotterySheetContainer");
const sound = new Audio("tap.wav");
const sound2 = new Audio("won.wav");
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
console.log(gifts.length);
pickBtn.addEventListener("click", function () {
  for (i = 1; i < 50; i++) {
    document.getElementById(i).classList.remove("winning-box");
  }
  resultBtn.textContent = "Please wait...";
  setTimeout(function () {
    /*  let randomNumber = Math.random() * 50;
    let appearedNum = Math.floor(randomNumber) + 1;
    console.log(gifts[appearedNum - 1]);
    const giftwon = gifts[appearedNum - 1];
    resultBtn.textContent = ` You have got ${appearedNum} and won ${giftwon} `;
    document.getElementById(appearedNum).classList.add("winning-box"); */
  }, 5000);

  let secondsCount = 0;
  const intervalId = setInterval(function () {
    sound.pause();
    sound.currentTime = 0;
    sound.play();
    secondsCount = secondsCount + 1;
    const randomBox = Math.floor(Math.random() * 50) + 1;
    console.log(randomBox);
    for (i = 1; i <= 50; i++) {
      if (i === randomBox) {
        document.getElementById(i).classList.add("highlight-box");
      } else {
        document.getElementById(i).classList.remove("highlight-box");
      }
    }

    if (secondsCount === 5) {
      let randomNumber = Math.random() * 50;
      let appearedNum = Math.floor(randomNumber) + 1;
      const giftwon = gifts[appearedNum - 1];
      resultBtn.textContent = ` You have got ${appearedNum} and won ${giftwon} `;
      sound2.play();
      document.getElementById(randomBox).classList.remove("highlight-box");
      document.getElementById(appearedNum).classList.add("winning-box");
      clearInterval(intervalId);
    }
  }, 1000);
});

gifts.forEach(function (value, i) {
  const boxElement = `<div class="box" id=${i + 1}>${i + 1}. ${value}</div> `;
  console.log(boxElement);
  lotterysheetcontainer.insertAdjacentHTML("beforeend", boxElement);
});
