// Define Variables:
// Variables are defined for the price and quantity of books and T-shirts, tax rate, and shipping fee

const booksPrice = 15;
const booksQuantity = 2;

const tShirtPrice = 10;
const tShirtQuantity = 4;
 
const taxRate = 0.08;
const shippingFee = 5;

const booksSubTotal = booksPrice * booksQuantity;
const tShirtSubTotal = tShirtPrice * tShirtQuantity;
const subTotal = booksSubTotal + tShirtSubTotal;

const taxAmount = subTotal * taxRate;
const totalCost = subTotal + taxAmount + shippingFee;

console.log(totalCost); 
