/** Author Carter Griepentrog
 * Project: GriepFit Website
 */

function valdidateInput(){
    let news_letter = document.getElementById("email").value; //To set the value
    if(news_letter.includes("@") && news_letter.includes(".")){
        alert("Thank you for subscribling!");
        console.log(news_letter);
        document.getElementById("email").value = "";
    }else{
        alert("Invalid Email! Please Try again")
    }
}
// To give an alert that the articles are not fully up
document.addEventListener("DOMContentLoaded", function(){
    const box = document.querySelectorAll(".article_boxing").forEach(function(box){
        box.addEventListener("click", function(){
            alert("This is currently not working");
        })
    })
})


// for store page
let cart = [];

function addToCart(name, price) {
            let existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ name, price, quantity: 1 });
            }
            updateCart();
}
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCart();
}
function updateCart() {
    let cartTable = document.getElementById("cart_items");
    cartTable.innerHTML = "";
    let grandTotal = 0;
    cart.forEach(item => {
    let total = item.price * item.quantity;
    grandTotal += total;

    let row = `<tr>
    <td>${item.name}</td>
    <td>$${item.price.toFixed(2)}</td>
    <td>${item.quantity}</td>
    <td>$${total.toFixed(2)}</td>
    <td><button onclick="removeFromCart('${item.name}')">X</button></td>
    </tr> `;
    cartTable.innerHTML += row;
    });
    document.getElementById("total").textContent = grandTotal.toFixed(2);
}
function CheckoutError(){
    alert('This feature is currently under work. \nPlease forgive any inconvenience that this might bring you.')
}