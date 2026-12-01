// =========================================================
//        JavaScript Assignment - Chapter 6 to 10
// =========================================================

// Ye function kisi bhi question ke output box mein result likhta hai
function show(id, text) {
  document.getElementById(id).innerHTML = text;
}


// =========================================================
//             ASSIGNMENT # 6-8 : MATH EXPRESSIONS
// =========================================================

// ---------- Question 1 ----------
function ch6q1() {
  var a = 10;
  var result = "Result:<br>";
  result += "The value of a is: " + a + "<br>";
  result += "......................................<br><br>";

  result += "The value of ++a is: " + ++a + "<br>";
  result += "Now the value of a is: " + a + "<br><br>";

  result += "The value of a++ is: " + a++ + "<br>";
  result += "Now the value of a is: " + a + "<br><br>";

  result += "The value of --a is: " + --a + "<br>";
  result += "Now the value of a is: " + a + "<br><br>";

  result += "The value of a-- is: " + a-- + "<br>";
  result += "Now the value of a is: " + a;

  show("ch6q1", result);
}

// ---------- Question 2 ----------
function ch6q2() {
  var a = 2, b = 1;
  var result = --a - --b + ++b + b--;

  // --a                   -> a = 1, value 1
  // --a - --b             -> b = 0, 1 - 0 = 1
  // --a - --b + ++b       -> b = 1, 1 + 1 = 2
  // --a - --b + ++b + b-- -> b-- pehle 1 deta hai (phir b = 0), 2 + 1 = 3

  show("ch6q2",
    "a is " + a + "<br>" +
    "b is " + b + "<br>" +
    "result is " + result + "<br><br>" +
    "<b>Explanation:</b><br>" +
    "--a &rarr; a = 1<br>" +
    "--a - --b &rarr; b = 0, so 1 - 0 = 1<br>" +
    "--a - --b + ++b &rarr; b = 1, so 1 + 1 = 2<br>" +
    "--a - --b + ++b + b-- &rarr; b-- gives 1 (then b = 0), so 2 + 1 = 3"
  );
}

// ---------- Question 3 ----------
function ch6q3() {
  var userName = prompt("Enter your name:");
  alert("Hello " + userName + "! Welcome.");
  show("ch6q3", "<b>Hello " + userName + "! Welcome.</b>");
}

// ---------- Question 5 ----------
function ch6q5() {
  var num = prompt("Enter a number:");

  if (num === null || num === "") {
    num = 5;
  }
  num = Number(num);

  var table = "<b>Multiplication Table of " + num + "</b><br>";
  for (var i = 1; i <= 10; i++) {
    table += num + " x " + i + " = " + num * i + "<br>";
  }
  show("ch6q5", table);
}

// ---------- Question 6 ----------
function ch6q6() {
  // a) teen subjects ke naam
  var sub1 = prompt("Enter first subject name:");
  var sub2 = prompt("Enter second subject name:");
  var sub3 = prompt("Enter third subject name:");

  // b) har subject ke total marks
  var totalMarks = 100;

  // c) pehle subject ke obtained marks
  var marks1 = Number(prompt("Enter obtained marks of " + sub1 + ":"));

  // d) baqi 2 subjects ke obtained marks
  var marks2 = Number(prompt("Enter obtained marks of " + sub2 + ":"));
  var marks3 = Number(prompt("Enter obtained marks of " + sub3 + ":"));

  // e) total aur percentage
  var grandTotal = totalMarks * 3;
  var obtained = marks1 + marks2 + marks3;
  var percentage = (obtained / grandTotal) * 100;

  var table = "<table>";
  table += "<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>";
  table += "<tr><td>" + sub1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td><td>" + marks1 + "%</td></tr>";
  table += "<tr><td>" + sub2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td><td>" + marks2 + "%</td></tr>";
  table += "<tr><td>" + sub3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td><td>" + marks3 + "%</td></tr>";
  table += "<tr><th></th><th>" + grandTotal + "</th><th>" + obtained + "</th><th>" + percentage.toFixed(2) + "%</th></tr>";
  table += "</table>";

  show("ch6q6", table);
}


// =========================================================
//   ASSIGNMENT # 9-10 : USER INPUT & CONDITIONAL STATEMENT
// =========================================================

// ---------- Question 1 ----------
function ch9q1() {
  var city = prompt("Enter your city name:");

  if (city === "Karachi") {
    alert("Welcome to city of lights");
    show("ch9q1", "Welcome to city of lights");
  } else {
    show("ch9q1", "You entered: " + city);
  }
}

// ---------- Question 2 ----------
function ch9q2() {
  var gender = prompt("Enter your gender (male/female):");

  if (gender === "male") {
    alert("Good Morning Sir.");
    show("ch9q2", "Good Morning Sir.");
  } else if (gender === "female") {
    alert("Good Morning Ma'am.");
    show("ch9q2", "Good Morning Ma'am.");
  } else {
    alert("Please enter male or female");
  }
}

// ---------- Question 3 ----------
function ch9q3() {
  var signal = prompt("Enter traffic signal color (red/yellow/green):");
  var message;

  if (signal === "red") {
    message = "Must Stop";
  } else if (signal === "yellow") {
    message = "Ready to move";
  } else if (signal === "green") {
    message = "Move now";
  } else {
    message = "Invalid color";
  }

  alert(message);
  show("ch9q3", message);
}

// ---------- Question 4 ----------
function ch9q4() {
  var fuel = Number(prompt("Enter remaining fuel in litres:"));

  if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
    show("ch9q4", "Please refill the fuel in your car");
  } else {
    show("ch9q4", "Fuel is enough: " + fuel + " litres");
  }
}

// ---------- Question 5 ----------
function ch9q5() {
  var record = "";

  // a) Alert AAYEGA: ++a pehle 5 banata hai, 5 === 5 true
  var a = 4;
  if (++a === 5) {
    alert("given condition for variable a is true");
    record += "a. Alert shown: given condition for variable a is true<br>";
  }

  // b) Alert NAHI aayega: b++ pehle 82 compare karta hai, 82 === 83 false
  var b = 82;
  if (b++ === 83) {
    alert("given condition for variable b is true");
  } else {
    record += "b. Alert NOT shown<br>";
  }

  // c) Sirf condition 2 aur condition 4 ke alert aayenge
  var c = 12;
  if (c++ === 13) {      // 12 === 13 false, phir c = 13
    alert("condition 1 is true");
  }
  if (c === 13) {        // 13 === 13 true
    alert("condition 2 is true");
    record += "c. Alert shown: condition 2 is true<br>";
  }
  if (++c < 14) {        // c = 14, 14 < 14 false
    alert("condition 3 is true");
  }
  if (c === 14) {        // 14 === 14 true
    alert("condition 4 is true");
    record += "c. Alert shown: condition 4 is true<br>";
  }

  // d) Alert AAYEGA: 22000 === 22000 true
  var materialCost = 20000;
  var laborCost = 2000;
  var totalCost = materialCost + laborCost;
  if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
    record += "d. Alert shown: The cost equals<br>";
  }

  // e) Sirf "True" ka alert aayega
  if (true) {
    alert("True");
    record += "e. Alert shown: True (False is NOT shown)<br>";
  }
  if (false) {
    alert("False");
  }

  // f) Alert AAYEGA: "r" alphabet mein "t" se pehle aata hai
  if ("car" < "cat") {
    alert("car is smaller than cat");
    record += "f. Alert shown: car is smaller than cat<br>";
  }

  show("ch9q5", "<b>Recorded Outputs:</b><br>" + record);
}

// ---------- Question 6 ----------
function ch9q6() {
  var totalMarks = Number(prompt("Enter total marks:"));
  var sub1 = Number(prompt("Enter marks of subject 1:"));
  var sub2 = Number(prompt("Enter marks of subject 2:"));
  var sub3 = Number(prompt("Enter marks of subject 3:"));

  var obtained = sub1 + sub2 + sub3;
  var percentage = (obtained / totalMarks) * 100;
  var grade;
  var remarks;

  if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
  } else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
  } else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
  } else {
    grade = "Fail";
    remarks = "Sorry";
  }

  show("ch9q6",
    "<h3>Marks Sheet</h3>" +
    "Total marks : " + totalMarks + "<br>" +
    "Marks obtained : " + obtained + "<br>" +
    "Percentage : " + percentage.toFixed(2) + "%<br>" +
    "Grade : " + grade + "<br>" +
    "Remarks : " + remarks
  );
}

// ---------- Question 7 ----------
function ch9q7() {
  var secretNumber = 7;
  var guess = Number(prompt("Guess the secret number (1 to 10):"));
  var message;

  if (guess === secretNumber) {
    message = "Bingo! Correct answer";
  } else if (guess + 1 === secretNumber) {
    message = "Close enough to the correct answer";
  } else {
    message = "Wrong guess, try again";
  }

  alert(message);
  show("ch9q7", message);
}

// ---------- Question 8 ----------
function ch9q8() {
  var num = Number(prompt("Enter a number:"));

  if (num % 3 === 0) {
    alert(num + " is divisible by 3");
    show("ch9q8", num + " is divisible by 3");
  } else {
    show("ch9q8", num + " is not divisible by 3");
  }
}

// ---------- Question 9 ----------
function ch9q9() {
  var num = Number(prompt("Enter a number:"));
  var message;

  if (num % 2 === 0) {
    message = num + " is an even number";
  } else {
    message = num + " is an odd number";
  }

  alert(message);
  show("ch9q9", message);
}

// ---------- Question 10 ----------
function ch9q10() {
  var T = Number(prompt("Enter temperature:"));
  var message;

  if (T > 40) {
    message = "It is too hot outside.";
  } else if (T > 30) {
    message = "The Weather today is Normal.";
  } else if (T > 20) {
    message = "Today's Weather is cool.";
  } else if (T > 10) {
    message = "OMG! Today's weather is so Cool.";
  } else {
    message = "It is very cold today.";
  }

  alert(message);
  show("ch9q10", message);
}

// ---------- Question 11 ----------
function ch9q11() {
  var num1 = Number(prompt("Enter first number:"));
  var num2 = Number(prompt("Enter second number:"));
  var op = prompt("Enter operation (+, -, *, /, %):");
  var result;

  if (op === "+") {
    result = num1 + num2;
  } else if (op === "-") {
    result = num1 - num2;
  } else if (op === "*") {
    result = num1 * num2;
  } else if (op === "/") {
    result = num1 / num2;
  } else if (op === "%") {
    result = num1 % num2;
  } else {
    result = "Invalid operation";
  }

  alert("Result: " + result);
  show("ch9q11", num1 + " " + op + " " + num2 + " = " + result);
}
