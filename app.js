// Chapter 1 - Alerts

alert("First Name: Muhammad");
alert("Last Name: Hussain");
alert("Email: example@email.com");
alert("Phone Number: 0300-1234567");
alert("Password: ********");

alert("You're learning JavaScript!");
alert("Welcome to my JavaScript practice file!");


// Chapter 2 - Variables for Strings

var studentName = "Ali Khan";

var greeting;
greeting = "Hello World!";

var teamName = "Code Warriors";
console.log("Team Name: " + teamName);

var bestMan = "Charlie";
bestMan = "David";
console.log("Best man is now: " + bestMan);


// Chapter 3 - Variables for Numbers

var caseQty;
caseQty = 144;
console.log("Case Quantity: " + caseQty);

var num = 9; 
console.log("Number + 5 = " + (num + 5));

var total = 5 + 10;
console.log("Sum of two numbers: " + total);

var merchTotal = 100;
var shipCharge = 10;
var orderTotal = merchTotal + shipCharge;
console.log("Order Total = " + orderTotal);

var price = 20;
price = price + 5;
console.log("New price: " + price);


// Assignment 4 - Legal & Illegal Variable Names

var firstName = "Ali", lastName = "Khan", age = 20;

var userName;
var $amount;
var _total;
var student1;
var myVariableName;

document.write("<h1>Rules for Naming JS Variables</h1>");
document.write("Variable names can only contain letters, numbers, $ and _.<br>");
document.write("They must begin with a letter, $ or _.<br>");
document.write("Variable names are case sensitive.<br>");
document.write("Variable names should not be JS keywords.<br><br>");


var output = "";

// Task 1 & 2
var a = 10;
var b = 5;
output += "a = " + a + ", b = " + b + "\n";
output += "Addition = " + (a + b) + "\n";
output += "Subtraction = " + (a - b) + "\n";
output += "Multiplication = " + (a * b) + "\n";
output += "Division = " + (a / b) + "\n";
output += "Modulus = " + (a % b) + "\n\n";


// Task 3
var num2 = 5;
output += "Task 3\n";
output += "Initial value: " + num2 + "\n";
num2++;
output += "After increment: " + num2 + "\n";
num2 += 7;
output += "After adding 7: " + num2 + "\n";
num2--;
output += "After decrement: " + num2 + "\n";
output += "Remainder when divided by 3: " + (num2 % 3) + "\n\n";


// Task 4
var ticketPrice = 600;
var quantity = 5;
var totalCost = ticketPrice * quantity;
output += "Task 4\n";
output += "Total cost of " + quantity + " tickets = " + totalCost + " PKR\n\n";


// Task 5
var table = 5;
output += "Task 5: Table of " + table + "\n";
for (var i = 1; i <= 10; i++) {
  output += table + " x " + i + " = " + (table * i) + "\n";
}
output += "\n";


// Task 6
var celsius = 25;
var fahrenheit = (celsius * 9 / 5) + 32;
output += "Task 6\n" + celsius + "°C = " + fahrenheit + "°F\n";
var f = 70;
var c = (f - 32) * 5 / 9;
output += f + "°F = " + c.toFixed(2) + "°C\n\n";


// Task 7
var item1 = 650;
var item2 = 100;
var q1 = 3;
var q2 = 7;
var ship = 100;
var totalOrder = (item1 * q1) + (item2 * q2) + ship;
output += "Task 7\n";
output += "Total cost = " + totalOrder + " PKR\n\n";


// Task 8
var totalMarks = 980;
var obtained = 804;
var percent = (obtained * 100) / totalMarks;
output += "Task 8\n";
output += "Percentage = " + percent + "%\n\n";


// Task 9
var usd = 10;
var riyal = 25;
var totalPKR = (usd * 104.80) + (riyal * 28);
output += "Task 9\n";
output += "Total in PKR = " + totalPKR + "\n\n";


// Task 10
var n = 5;
var result = ((n + 5) * 10) / 2;
output += "Task 10\n";
output += "Result = " + result + "\n\n";


// Task 11
var currentYear = 2025;
var birthYear = 2004;
var ageNow = currentYear - birthYear;
output += "Task 11\n";
output += "They are either " + (ageNow - 1) + " or " + ageNow + " years old\n\n";


// Task 12
var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;
output += "Task 12\n";
output += "Circumference = " + circumference + "\n";
output += "Area = " + area + "\n\n";


// Task 13
var snack = "Chips";
var currentAge = 15;
var maxAge = 65;
var perDay = 3;
var yearsLeft = maxAge - currentAge;
var totalSnacks = yearsLeft * 365 * perDay;
output += "Task 13\n";
output += "You will need " + totalSnacks + " " + snack + " to last till age " + maxAge + "\n";


// Show all output on page
document.getElementById("output").textContent = output;
