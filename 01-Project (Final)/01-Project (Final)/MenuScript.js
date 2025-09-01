//* Search function
const search = document.querySelector(".search-box input"),
      items = document.querySelectorAll(".photoitem");
      fTypeHide = document.querySelectorAll(".foodType");
      buttHide = document.querySelectorAll(".menuMenu .buttonGrid button");

// search.addEventListener("keyup", e =>{   // to search only when pressing enter
search.addEventListener("keyup", () =>{
    // if(e.key == "Enter"){
        fTypeHide.forEach(item =>{item.style.display = "none";})
        buttHide.forEach(item =>{item.style.display = "none";})
        
        let searchValue = search.value,
            value = searchValue.toLowerCase();
            items.forEach(item =>{
                const TITLE = item.dataset.title.toLowerCase();
                if(TITLE.includes(value)){ //matching search value with item title
                    return item.style.display = "block";
                }
                item.style.display = "none";
         });
    // }
});

// To reshow all elements
search.addEventListener("keyup", () =>{
    
    if(search.value != "") return;
    fTypeHide.forEach(item =>{item.style.display = "block";})
    buttHide.forEach(item =>{item.style.display = "block";})
    items.forEach(item =>{
        item.style.display = "block";
    })
})


//* Show Hide Cart on Button Click
var div = document.getElementById('cart');
var display = 0; //0 -> hidden, 1 -> shown (hidden as a default value)

function HideShow(){ //? function of the button
    if(display == 0)
    {
        div.style.display = 'block';
        display = 1;
    }
    else
    {
        div.style.display = 'none';
        display = 0;
    }
}

//* Cart Manipulations
//? add new element to cart
const cartSpan = document.querySelector('.cartLink span');
const listCartHTML = document.querySelector('.listCart');
const totalBill = document.getElementById('totalBill');

const products = [];
const prices = [];
const quantity = [];

let totalQuantity = 0;
let totSum = 0;

function addToCart(button)
{
    let pos = -1;
    
    products.forEach((item, index) =>{
        if(item === button.getAttribute('data-name')){ // if element already in cart return its index (to change the quantity)
            pos = index;
        }
    });
    
    if(pos == -1){ // element not in cart
        products.push(button.getAttribute('data-name'));
        prices.push(button.getAttribute('data-price'));
        quantity.push(1);

        updateCart();
    }
    else{ // element in cart
        quantity[pos] = quantity[pos]+1;
        updateCart();
    }


}

//? Updating the cart and bill
const updateCart = () => {
    listCartHTML.innerHTML = '';
    totalQuantity = 0;
    totSum = 0;

    products.forEach((item, index) =>{
        let newItem = document.createElement('div');

        listCartHTML.appendChild(newItem);
        newItem.innerHTML = `
            <div class="gridContainer">
                <div class="name">
                    ${item}
                </div>
                <div class="totalPrice">
                    ${prices[index]}$
                </div>
                <button class="minus" onclick="decreaseQtty(this)" data-name="${item}">-</button>
                <span class="quantity">${quantity[index]}</span>
                <button class="plus" onclick="increaseQtty(this)" data-name="${item}">+</button>
            </div>
        `;

        totalQuantity = totalQuantity + parseInt(quantity[index]);
        totSum = totSum + parseFloat(prices[index])*parseInt(quantity[index]);
    });

    if(products.length == 0) // if empty cart remove the number of items
    {
        cartSpan.style.display = "none";
    }
    else{
        cartSpan.style.display = "flex";
    }


    totalBill.textContent = totSum + " $"; // update the total bill

    cartSpan.innerText = totalQuantity; // increase number of items "logo"
}

//? decreasing quantity using button
function decreaseQtty(button){
    products.forEach((item, index) =>{
        if(item === button.getAttribute('data-name')){
            if(quantity[index] > 1){ // if quantity > 1 we decrease he quantity
                quantity[index]=quantity[index]-1;
            }
            else{ // if quantity = 1 (or less) remove item from cart
                products.splice(index, 1);
                prices.splice(index, 1);
                quantity.splice(index, 1);
            }
        }
    });
    updateCart();
}

//? increasing quantity using button
function increaseQtty(button){
    products.forEach((item, index) =>{
        if(item === button.getAttribute('data-name')){
            quantity[index]=quantity[index]+1;
            
        }
    });
    updateCart();
}


//* Check Out Button + Submitting
const form = document.getElementById("submitForm");
 
//? Prevent form submission on button click
document.getElementById("submit-btn").addEventListener("click", function (event) {
    event.preventDefault();
});

//? Checking Out
function checkOut() {
    const fullName = document.getElementById('fullName').value.trim();
    const phoneNumber = document.getElementById('phoneNumber').value.trim();
    const address = document.getElementById('address').value.trim();

    // Check if any of the required fields is empty
    if (!fullName || !phoneNumber || !address) {
      alert('Please fill in all required fields.');
      return;
    }

    // if card payment selected check if card info is empty or not
    var cardRadio = document.querySelector('input[value="Card"]');

    if (cardRadio.checked) {
        const cardNumber = document.getElementById('cardNumber').value.trim();
        const cardExpiry = document.getElementById('cardExpiry').value.trim();
        const cardCVV = document.getElementById('cardCVV').value.trim();

        if (!cardNumber || !cardExpiry || !cardCVV) {
            alert('Please fill in all required fields.');
            return;
          }
    }

    // if cart is empty
    if(products.length == 0){
        alert('Your cart is empty.');
        return;
    }

    alert('Your delivery is on the way.');

    // Emptying cart
    products.splice(0, (products.length));
    prices.splice(0, (prices.length));
    quantity.splice(0, (quantity.length));
    
    updateCart();

    
    form.submit(); // Submit form
}

//* Making Sure that Phone Number, Card Number and CVV are NUMBERs
function isNumberKey(evt) {
    var charCode = (evt.which) ? evt.which : evt.keyCode
    if (charCode > 31 && (charCode < 48 || charCode > 57))
        return false;
    return true;
}

//* Making Sure that card expiry date is Numbers and / only
function isNumberKeyMonth(evt) {
    var charCode = (evt.which) ? evt.which : evt.keyCode

    if (charCode == 47 || (charCode >= 48 && charCode <= 57))
        return true;

    return false;
}


//* Remove Card info if Cash Selected
function showCardInfo(radio) {
    var cardCode = document.getElementById('card');
    
    if (radio.value === 'Card') { // user wants to pay by card
        cardCode.innerHTML = ''; // removing the code inside div card

        // updating the code inside div card
        cardCode.innerHTML = `
            <div class="input-container">
                <input type="text" id="cardNumber" onkeypress="return isNumberKey(event)" required>
                <label for="cardNumber" class="label">Card Number*</label>
                <div class="underline"></div>
            </div>

            <div class="gridContainer">
                <div class="input-container">
                <input type="text" id="cardExpiry" placeholder="MM/YYYY" onkeypress="return isNumberKeyMonth(event)" required>
                <label for="cardExpiry" class="label">Expiry Date*</label>
                <div class="underline"></div>
                </div>
                <div class="input-container">
                <input type="text" id="cardCVV" onkeypress="return isNumberKey(event)" required>
                <label for="cardCVV" class="label">CVV*</label>
                <div class="underline"></div>
                </div>
            </div>
        `;
    } else if (radio.value === 'Cash') { // user want to pay by cash
        cardCode.innerHTML = ''; // removing the code inside div card
    }

    
}

