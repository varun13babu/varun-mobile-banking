let loginBtn =
document.getElementById("loginBtn");

loginBtn.onclick = function(){

let acc =
document.getElementById("acc").value;

if(acc==""){

alert("Enter Account Number");

return;

}

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

alert("LOGIN SUCCESS");

document.querySelector(".login").style.display =
"none";

document.querySelector(".profile").style.display =
"block";

document.querySelector(".balance").style.display =
"block";

document.querySelector(".services").style.display =
"block";

document.querySelector(".profile h2").innerText =
"Name: " + d.name;

document.querySelector(".balance h1").innerText =
"₹" + d.balance;

};

let buttons =
document.querySelectorAll(".services button");

buttons[0].onclick = function(){

let acc =
document.getElementById("acc").value;

let d =
JSON.parse(
localStorage.getItem(acc)
);

if(
!d.history
||
d.history.length==0
){

alert("No Transactions");

return;

}

alert(
"📘 PASSBOOK\n\n"+
d.history.join("\n")
);

};

buttons[1].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

if(!d.atmIssued){

alert("❌ ATM NOT ACTIVE");

return;

}

alert(

"🏧 ATM DETAILS\n\n" +

"Card: " + d.atmDetails.card +

"\n\nEXP: " + d.atmDetails.exp

);

};

buttons[2].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

if(!d.creditCard){

alert("❌ CREDIT CARD NOT ACTIVE");

return;

}

alert(

"💳 CREDIT CARD\n\n" +

"Card: " + d.creditDetails.card +

"\n\nEXP: " + d.creditDetails.exp

);

};

buttons[3].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

if(
!d.history
||
d.history.length==0
){

alert("No Transactions");

return;

}

alert(

"📜 STATEMENT\n\n" +

d.history.join("\n")

);

};

buttons[4].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

alert(

"👤 PROFILE\n\n" +

"NAME: " + d.name +

"\n\n📱 MOBILE: " + d.mobile +

"\n\n🆔 AADHAAR: " + d.aadhaar +

"\n\n🪪 PAN: " + d.pan

);

};

buttons[5].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

if(!d.loan){

alert("❌ NO ACTIVE LOAN");

return;

}

alert(

"🏦 LOAN DETAILS\n\n" +

"Amount: ₹" + d.loan.amount +

"\n\nEMI: ₹" + d.loan.emi +

"\n\nStatus: ACTIVE"

);

};

buttons[6].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

alert(

"🔒 ACCOUNT STATUS\n\n" +

(d.frozen

?

"🚫 FROZEN"

:

"✅ ACTIVE")

);

};

buttons[7].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

let ok =
d.aadhaar &&
d.pan;

alert(

"🆔 KYC STATUS\n\n" +

(
ok

?

"✅ VERIFIED"

:

"❌ PENDING"

)

);

};

buttons[8].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert(

"❌ ACCOUNT NOT FOUND"

);

return;

}

alert(

"✅ ACCOUNT EXISTS"

);

};

buttons[9].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

if(!d.atmIssued){

alert("❌ ATM NOT ISSUED");

return;

}

alert(

"🔐 ATM PIN\n\n" +

(
d.atmPin

||

"NOT GENERATED"

)

);

};

buttons[10].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

let atm =
"❌ NOT ISSUED";

if(d.atmIssued){

atm =
d.atmBlocked

?

"🚫 BLOCKED"

:

"✅ ACTIVE";

}

let cc =
"❌ NOT ISSUED";

if(d.creditCard){

cc =
d.creditBlocked

?

"🚫 BLOCKED"

:

"✅ ACTIVE";

}

alert(

"🛡 CARD CONTROL\n\n" +

"🏧 ATM: " + atm +

"\n\n💳 CREDIT: " + cc

);

};

buttons[11].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

let out = [];

if(d.history){

d.history.forEach(function(x){

if(
x.includes("to")
){

out.push(x);

}

});

}

if(out.length==0){

alert("❌ NO BENEFICIARY");

return;

}

alert(

"👥 BENEFICIARY\n\n" +

out.join("\n")

);

};

buttons[12].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

alert(

"📱 MOBILE NUMBER\n\n" +

(
d.mobile

||

"NOT UPDATED"

)

);

};

buttons[13].onclick = function(){

let acc =
document.getElementById("acc").value;

let data =
localStorage.getItem(acc);

if(data==null){

alert("Account Not Found");

return;

}

let d =
JSON.parse(data);

alert(

"🧾 ACCOUNT SUMMARY\n\n" +

"👤 NAME: " + d.name +

"\n\n💰 BALANCE: ₹" + d.balance +

"\n\n📱 MOBILE: " + (d.mobile || "N/A") +

"\n\n🏧 ATM: " +

(d.atmIssued ? "ACTIVE" : "NOT ACTIVE") +

"\n\n💳 CREDIT CARD: " +

(d.creditCard ? "ACTIVE" : "NOT ACTIVE") +

"\n\n🏦 LOAN: " +

(d.loan ? "ACTIVE" : "NO LOAN")

);

};

buttons[14].onclick = function(){

let from =
document.getElementById("acc").value;

let to =
prompt(
"Receiver Account Number"
);

let amount =
Number(
prompt("Amount")
);

let sender =
JSON.parse(
localStorage.getItem(from)
);

let receiver =
JSON.parse(
localStorage.getItem(to)
);

if(
!sender
||
!receiver
){

alert(
"Account Not Found"
);

return;

}

if(
sender.balance < amount
){

alert(
"Low Balance"
);

return;

}

sender.balance -= amount;

receiver.balance += amount;

if(!sender.history)
sender.history=[];

if(!receiver.history)
receiver.history=[];

sender.history.push(
"Sent ₹"+amount+" to "+to
);

receiver.history.push(
"Received ₹"+amount+" from "+from
);

localStorage.setItem(
from,
JSON.stringify(sender)
);

localStorage.setItem(
to,
JSON.stringify(receiver)
);

document.querySelector(
".balance h1"
).innerText =
"₹"+sender.balance;

alert(
"✅ SENT ₹"+amount
);

};

buttons[15].onclick = function(){

document.querySelector(".login").style.display =
"block";

document.querySelector(".profile").style.display =
"none";

document.querySelector(".balance").style.display =
"none";

document.querySelector(".services").style.display =
"none";

document.getElementById("acc").value = "";

alert("👋 LOGOUT SUCCESS");

};