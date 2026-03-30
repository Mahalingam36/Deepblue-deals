// SEARCH FUNCTION
document.getElementById("searchBar").addEventListener("keyup", function(){

let value = this.value.toLowerCase();
let cards = document.querySelectorAll(".card");

cards.forEach(card => {

let name = card.querySelector("h2").innerText.toLowerCase();

if(name.includes(value)){
card.style.display = "block";
}else{
card.style.display = "none";
}

});

});

function addToCart(btn){

let card = btn.parentElement;

let product = {
name: card.querySelector("h2").innerText,
price: card.querySelector("h4").innerText.replace("₹",""),
img: card.querySelector("img").src   // THIS must be valid URL
};

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push(product);

localStorage.setItem("cart", JSON.stringify(cart));

alert("Added to cart");
}
// ADD TO CART
let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.querySelectorAll(".add").forEach((btn, index) => {

btn.addEventListener("click", function(){

let card = btn.parentElement;

let name = card.querySelector("h2").innerText;
let price = card.querySelector("h4").innerText;
let img = card.querySelector("img").src;

cart.push({name, price, img});

localStorage.setItem("cart", JSON.stringify(cart));

alert("Added to cart");

});

});


// RENDER CART
function renderCart(){

let container = document.getElementById("cartItems");

if(!container) return;

container.innerHTML = "";

cart.forEach(item => {

container.innerHTML += `
<div>
<img src="${item.img}" width="80">
<h3>${item.name}</h3>
<p>Price: $${item.price}</p>
</div>
`;

});

}

renderCart();