var order = {}
var price = 0;
var priceGrid = {
    "Pepperoni": 1,
    "Sausage": 1,
    "Mushrooms": 1,
    "Olives": 1,
    "BlackOlives": 1,
    "Bacon": 2,
    "Pineapple": 1,
    "Corn": 1,
    "Shrimp": 3,
    "ExtraCheese": 2,
    "ExtraSauce": 1
}

function validate() { // This validates that the user has selected what we want
    var zip = parseInt(document.getElementById("zipInput").value);
    if (zip != 98272) {
        alert("We cannot deliver outside of the 98272 zip code. Please enter a valid zip code.");
        return false;
    }

    var toppings = document.getElementsByName("topping");
    var toppingsSelected = [];
    for (var i = 0; i < toppings.length; i++) {
        if (toppings[i].checked) {
            toppingsSelected.push(toppings[i].value);
        }
    }

    if (toppingsSelected.length > 5) {
        alert("You can only select a maximum of 5 toppings.");
        return false;
    }

    return true;
}

function handleOrder() {
    order.size = document.getElementById("sizeInput").value;
    order.crust = document.getElementById("crustInput").value;
    price = parseInt(order.size);;

    var sauces = document.getElementsByName("sauce");
    for (var i = 0; i < sauces.length; i++){
        if (sauces[i].checked) {
            order.sauce = sauces[i].value;
            break;
        }
    }

    var toppings = document.getElementsByName("topping");
    order.toppings = []; // This never clears what was in it before if multiple orders are places
    for (var i = 0; i < toppings.length; i++) {
        if (toppings[i].checked) {
            order.toppings.push(toppings[i].value);
            price += priceGrid[toppings[i].value];
        }
    }

    var extras = document.getElementsByName("extra");
    order.extras = [];
    for (var i = 0; i < extras.length; i++) {
        if (extras[i].checked) {
            order.extras.push(extras[i].value);
            price += priceGrid[extras[i].value];
        }
    }

    order.zip = document.getElementById("zipInput").value;

    if (validate()) {
        alert(writeInvoice());
    }
}

function writeInvoice() {
    var invoice = "Invoice:\n";
    invoice += "Size: " + order.size + "\n";
    invoice += "Crust: " + order.crust + "\n";
    invoice += "Sauce: " + order.sauce + "\n";
    invoice += "Toppings: " + order.toppings.join(", ") + "\n";
    invoice += "Extras: " + order.extras.join(", ") + "\n";
    invoice += "Zip Code: " + order.zip + "\n";
    invoice += "Total Price: $" + price;

    return invoice;
}