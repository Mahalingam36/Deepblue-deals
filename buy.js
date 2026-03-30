// LOAD SELECTED PRODUCT
let item = JSON.parse(localStorage.getItem("buyItem"));

if(item){

let price = parseInt(item.price.toString().replace("₹","")) || 0;

document.getElementById("buyContainer").innerHTML = `
<div class="buy-box">
    <img src="${item.img}" width="200">
    <h2>${item.name}</h2>
    <h3>₹${price}</h3>
</div>
`;

document.getElementById("totalPrice").innerText = "Total: ₹" + price;

}


// PAYMENT SELECTION
let radios = document.querySelectorAll("input[name='payment']");

radios.forEach(radio => {
radio.addEventListener("change", function(){

document.getElementById("upiSection").classList.add("hidden");
document.getElementById("cardSection").classList.add("hidden");

if(this.value === "upi"){
document.getElementById("upiSection").classList.remove("hidden");
}

if(this.value === "card"){
document.getElementById("cardSection").classList.remove("hidden");
}

});
});


// UPI PAYMENT (dynamic amount)
function payUPI(){

let item = JSON.parse(localStorage.getItem("buyItem"));
let amount = item ? item.price : 0;

let upiLink = `upi://pay?pa=demo@upi&pn=MyShop&am=${amount}&cu=INR`;

window.location.href = upiLink;

setTimeout(()=>{
alert("If UPI app not opened, install Paytm / GPay / PhonePe");
},2000);
}


// FORM VALIDATION
document.querySelector("form").addEventListener("submit", function(e){

let selected = document.querySelector("input[name='payment']:checked");

if(!selected){
alert("Select payment method");
e.preventDefault();
return;
}

if(selected.value === "card"){

let card = document.getElementById("cardNumber").value;
let cvv = document.getElementById("cvv").value;

if(card === "" || cvv === ""){
alert("Enter card details");
e.preventDefault();
return;
}

}

});