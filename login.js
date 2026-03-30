// SIGNUP
function signup(){

let name = document.getElementById("name").value;
let email = document.getElementById("signupEmail").value;
let password = document.getElementById("signupPassword").value;
let phone = document.getElementById("phone").value;

if(name === "" || email === "" || password === "" || phone === ""){
alert("Fill all fields");
return;
}

let user = {
name: name,
email: email,
password: password,
phone: phone
};

localStorage.setItem("user", JSON.stringify(user));

document.getElementById("msg").innerText = "Signup Successful";
}
// LOGIN
function login(){

let email = document.getElementById("loginEmail").value;
let password = document.getElementById("loginPassword").value;

let storedUser = JSON.parse(localStorage.getItem("user"));

if(!storedUser){
document.getElementById("msg").innerText = "No user found";
return;
}

if(email === storedUser.email && password === storedUser.password){

document.getElementById("msg").style.color="green";
document.getElementById("msg").innerText = "Login Successful";

// redirect
setTimeout(()=>{
window.location.href="e-comhome.html";
},1000);

}else{
document.getElementById("msg").innerText = "Invalid credentials";
}

}

// RESET PASSWORD
function resetPassword(){

let email = document.getElementById("resetEmail").value;
let newPass = document.getElementById("newPassword").value;

let storedUser = JSON.parse(localStorage.getItem("user"));

if(storedUser && storedUser.email === email){

storedUser.password = newPass;
localStorage.setItem("user", JSON.stringify(storedUser));

document.getElementById("msg").style.color="green";
document.getElementById("msg").innerText = "Password Updated";

}else{
document.getElementById("msg").innerText = "Email not found";
}

}