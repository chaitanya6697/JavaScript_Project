const productsContainer = document.getElementById("productsContainer");
const Feedback = document.getElementById("feedback");
const cartContainer = document.getElementById("cartContainer");

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
  },
  {
    id: 2,
    name: "Phone",
    price: 40000,
  },
  {
    id: 3,
    name: "Tablet",
    price: 20000,
  },
  {
    id: 4,
    name: "SmartWatch",
    price: 5000,
  },
  {
    id: 5,
    name: "HeadPhones",
    price: 2000,
  },
];

const cart = [];

products.forEach(function (product) {
  /*   const productRow = `
  <div class="product-row"> 
  <p>${product.name} - Rs. ${product.price}</p>
 <button>Add to Cart</button>
 </div>
 `;
  productsContainer.insertAdjacentHTML("beforeend", productRow); */
  const { id, name, price } = product;
  const divElement = document.createElement("div");
  divElement.className = "product-row";
  divElement.innerHTML = ` 
 <p>${name} - Rs. ${price}</p>
 <button onclick ="addToCart(${id})">Add to Cart</button>`;
  productsContainer.appendChild(divElement);
});

function addToCart(id) {
  console.log("add to cart clicked", id);
  const productToAdd = products.find(function (product) {
    return product.id === id;
  });
  console.log(productToAdd);
  cart.push(productToAdd);
  console.log(cart);

  const { id: productId, name, price } = productToAdd;
  const cartItem = `
  <div class="product-row">
          <p>${name} - Rs. ${price}</p>
          <button>Remove</button>
        </div>`;

  cartContainer.insertAdjacentHTML("beforeend", cartItem);
}

/* 
Feedback.textContent = "nice";
 */
