// Asif Ali

// JAVASCRIPT ASSINGMENTS
// Chapter 1
// Task 1
alert ("Asif Ali\nWelcome to My Website");

// Task 2
alert ("Error! Please enter a valid password.");

// Task 3
alert ("Welcome to JS Land...\nHappy Coding!");

// Task 4 Skipped

// Task 5
alert ("Hello... I can run JS through my web browser's console.");


// Chapter 2
// Task 1
var username = "abc";

// Task 2
var Myname = "Asif Ali";

// Task 3
var message = "Hello World!";
alert (message);

// Task 4
var studentname = prompt ("Enter Your Name");
var studentage = prompt ("Enter Your Age");
var course = prompt ("Enter Your Course Name");

alert("Student Name is : \n" + studentname);
alert("Student Age is : \n" + studentage + " year's old.");
alert("Certified \n" + course);

// Task 5
alert ("PIZZA\nPIZZ\nPIZ\nPI\nP");

// Task 6
var email = "asif.1101.javed@gmail.com";
alert ("My Email Address is : " + email);

// task 7
var book = "A smarter way to learn JavaScript.";
alert ("I am trying to learn from the book " + book);

// Task 8
document.write("<h1>Yah! I can write HTML content through JavaScript.</h1>");

// Task 9
var end = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert (end);


// Chapter 3
// Task 1
var age = 14;
alert("I am " + age + " year's old.");

// Task 3
var birthyear = 2011;
document.write("<h1>My birth year is " + birthyear + "</h1>");
document.write("<h1>Data type of my declared variable is " + typeof birthyear + "</h1>");

// Task 4
var visitorname = prompt("Enter Visitor's Name");
var productquantity = prompt("Enter Product Quantity");
var productname = prompt("Enter Product Name");
document.write("<h1>" + visitorname + " Ordered " + productquantity 
+ " " +  productname + " on ShopNow Clothing Store.</h1>");

// Task 5
var name = "Asif", age = 14, city = "Hyderabad";

// Legal Viriables

var myName;
var _age;
var $price;
var user1;
var my_variable;

// Illegal Variables

// var 1name;      // cannot be start with a number
// var my-name;    // dash is not allowed
// var var;        // by default keyword
// var user name;  // space is not allowed 
// var @value;     // special character not allowed

var title  = "<h1> Rules for naming JS variables </h1>";
document.write(title);

var rules = "<h2> a) Variable names can only contain letters, numbers, $ and _. <br>Example: $my_1stVariable <br><br>b) Variables must begin with a letter, $ or _. <br> Example: $name, _name or name <br><br>c) Variable names are case sensitive <br><br> d) Variable names should not be JS reserved keywords</h2> ";
document.write(rules);

// Chapter 5
// Task 1
var userInput1 = +prompt("Enter 1st number");
var userInput2 = +prompt("Enter 2nd number");

var res = userInput1+userInput2
document.write("<h1>Sum of " + userInput1 +" & " + userInput2 + " : " + res +"</h1>");

// Task 2
var res = userInput1-userInput2
document.write("<h1>Sub of " + userInput1 +" & " + userInput2 + " : " + res +"</h1>");

var res = userInput1*userInput2
document.write("<h1>Multi of " + userInput1 + " & " + userInput2 + " : " + res +"</h1>");

var res = userInput1/userInput2
document.write("<h1>Divide of " + userInput1 + " & " + userInput2 + " : " + res +"</h1>");

// Task 3
var myNum;
document.write("<h1>Value after variable declaration is: " + myNum + "</h1>");myNum = 5;
document.write("<h1>Initial value: " + myNum + "</h1>");myNum++;
document.write("<h1>Value after increment is: " + myNum + "</h1>");myNum = myNum + 7;
document.write("<h1>Value after addition is: " + myNum + "</h1>");myNum--;
document.write("<h1>Value after decrement is: " + myNum + "</h1>");
var remainder = myNum % 3;
document.write("<h1>The remainder is : " + remainder);

// task 4
var ticketPrice = 600;
var totalCost = ticketPrice*5;
document.write("Cost of one movie ticket is " + ticketPrice + " PKR <br>");
document.write("Total cost to buy 5 tickets is " + totalCost + " PKR");

// Task 5
var t1 = " <h2> 4 x 1 = 4" + "</h2>";
var t2 = " <h2> 4 x 2 = 8" + "</h2>";
var t3 = " <h2> 4 x 3 = 12" + "</h2>";
var t4 = " <h2> 4 x 4 = 16" + "</h2>";
var t5 = " <h2> 4 x 5 = 20" + "</h2>";
var t6 = " <h2> 4 x 6 = 24" + "</h2>";
var t7 = " <h2> 4 x 7 = 28" + "</h2>";
var t8 = " <h2> 4 x 8 = 32" + "</h2>";
var t9 = " <h2> 4 x 9 = 36" + "</h2>";
var t10 = " <h2> 4 x 10 = 40" + "</h2>";
document.write(t1, t2, t3, t4, t5, t6, t7, t8, t9, t10);

// Task 6
var temp = "<h1>25<sup>0</sup>C is 77<sup>o</sup>F</h1>";
var far = "<h1>70<sup>0</sup>F is 21.11111111111111<sup>o</sup>C</h1>";
document.write(temp, far);

// Task 7
var shopc = "<h1> Shopping Cart</h1> <br> <br> <br>"
var shop = "Price of item 1 is 650<br>Quantity of item 1 is 3<br>Price of item 2 is 100<br><Quantity of item 2 is 7<br>Shipping Charges 100 <br> <br> Total cost of your order is 2750";
document.write(shopc, shop); 


// Task 8
var ms = "<h1>Marks Sheet</h1><br>";
var tmp = "Total Marks: 980 <br> Marks obtained: 804<br> Percentage: 82.0408163265306% <br>";
document.write(ms, tmp);

// Task 9
var curr = "<h1> Currency in PKR</h1> <br>";
var tc = "Total Currency in PKR : 1748<br>";
document.write(curr , tc + "<br>");

// Task 10
var myNumber = 10;
var total = (myNumber + 5 * 10) / 2;
document.write("<h1>The result is: " + total + "</h1>" );

// Task 11
var currentYear = 2026;
var birthYear = 1995;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write("<h1>They are either " + age2 + " or " + age1 + " years old.</h1>");

// Task 12
var geo = "<h1>The Geometrizer</h1>";
var radius = 10; 
var pi = 3.142;
var circumference = 2 * pi * radius;
document.write("<h1>The circumference is " + circumference + "</h1>");
var area = pi * (radius ** 2);
document.write("<h1>The area is " + area + "</h1>");

// Task 13
var lsc = "The Lifetime Supply Calculator";
var fav = "Lays Chips";
var cur = 14;
var max = 65;
var amo = 2;
var snacks = 120;
document.write("<h1>" + isc + "</h1>");
document.write("<h2> Favourite Snack : " + fav + " <br> " + " Current Age : " + cur + " <br> " + " Estimated Maximum Age : " + max + " <br> " + " Amount of snacks per day : " + amo + " <br> " + " You will need " + snacks + " to last you until the ripe old age of " + max + "</h2>");