// // 1. Custom Date Formatter
// function myDateFormat(d){
//     let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
//     let months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
//     return days[d.getDay()] + ", " + d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
// }
// console.log("1:", myDateFormat(new Date("2025-08-09")));

// const { use } = require("react");


// // 2. Elapsed Time in Minutes
// let t1 = new Date("2025-05-01 10:00");
// let t2 = new Date("2025-05-01 12:30");
// let mins = (t2 - t1) / 60000;
// console.log("2:", mins + " mins");


// // 3. Age Calculator (years, months, days)
// function myAge(bday){
//     let bd = new Date(bday);
//     let now = new Date();
//     let y = now.getFullYear() - bd.getFullYear();
//     let m = now.getMonth() - bd.getMonth();
//     let d = now.getDate() - bd.getDate();

//     if(d < 0){
//         m--;
//         d += 30;
//     }
//     if(m < 0){
//         y--;
//         m += 12;
//     }
//     return y+" years "+m+" months "+d+" days";
// }
// console.log("3:", myAge("2000-05-10"));


// // 4. First day of current month
// let now1 = new Date();
// let firstDay = new Date(now1.getFullYear(), now1.getMonth(), 1);
// console.log("4:", firstDay);


// // 5. Last day of current month
// function lastDay(){
//     let d = new Date();
//     return new Date(d.getFullYear(), d.getMonth()+1, 0).getDate();
// }
// console.log("5:", lastDay());


// // 6. Human Friendly Time Ago
// function timeAgo(t){
//     let diff = (Date.now() - new Date(t)) / 1000;
//     if(diff < 60) return "Just now";
//     if(diff < 3600) return Math.floor(diff/60)+" minutes ago";
//     if(diff < 86400) return Math.floor(diff/3600)+" hours ago";
//     return Math.floor(diff/86400)+" days ago";
// }
// console.log("6:", timeAgo("2025-02-01 10:00"));


// // 7. Countdown Timer (quick version)
// function countdown(fut){
//     let f = new Date(fut);
//     let n = new Date();
//     let s = (f - n) / 1000;

//     let d = Math.floor(s/86400);
//     let h = Math.floor((s%86400)/3600);
//     let m = Math.floor((s%3600)/60);
//     let ss = Math.floor(s%60);

//     return d+"d "+h+"h "+m+"m "+ss+"s";
// }
// console.log("7:", countdown("2026-01-01"));


// // 8. Time difference hours & minutes
// function difff(a,b){
//     let q = new Date(b) - new Date(a);
//     let h = Math.floor(q/3600000);
//     let m = Math.floor((q%3600000)/60000);
//     return h+" hours "+m+" minutes";
// }
// console.log("8:", difff("2025-03-01 10:00", "2025-03-01 13:25"));


// // 9. Weekend or Weekday
// function weekOrNot(d){
//     let dd = new Date(d).getDay();
//     if(dd == 0 || dd == 6) return "Weekend";
//     return "Weekday";
// }
// console.log("9:", weekOrNot("2025-08-09"));


// // 10. Compare birthdays
// function older(a,b){
//     let aa = new Date(a);
//     let bb = new Date(b);
//     if(aa < bb){
//         return "Person 1 older";
//     } else {
//         return "Person 2 older";
//     }
// }
// console.log("10:", older("1990-05-10", "1995-03-20"));


// // 11. Recurring Alarm Checker
// function alarm(daytime){
//     let now = new Date();
//     let parts = daytime.split(" ");
//     let day = parts[0];
//     let time = parts[1];

//     let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
//     let nowDay = days[now.getDay()];

//     let nowTime = now.getHours().toString().padStart(2, "0") + ":" +
//                   now.getMinutes().toString().padStart(2, "0");

//     return (nowDay == day && nowTime == time) ? "ALARM!!!" : "no alarm";
// }
// console.log("11:", alarm("Monday 08:00"));


// // 12. Date Validator
// function checkDate(d){
//     let x = new Date(d);
//     if(isNaN(x)) return "invalid";
//     return "valid";
// }
// console.log("12:", checkDate("2025-13-01"));


// // 13. Relative Date Formatter
// function relative(d){
//     let now = new Date();
//     let dd = new Date(d);
//     let diff = (now - dd) / 86400000;

//     if(diff < 1){
//         return "Today at " + dd.getHours() + ":" + dd.getMinutes();
//     }
//     if(diff < 2){
//         return "Yesterday at " + dd.getHours() + ":" + dd.getMinutes();
//     }
//     return Math.floor(diff) + " days ago";
// }
// console.log("13:", relative("2025-02-13 15:45"));


// // 14. Next 7 days
// let arr = [];
// let ddd = new Date();
// for(let i=0;i<7;i++){
//     let x = new Date();
//     x.setDate(ddd.getDate()+i);
//     arr.push( x.getDate()+"-"+(x.getMonth()+1)+"-"+x.getFullYear() );
// }
// console.log("14:", arr);


// // 15. Time slot generator (9AM–5PM)
// function slots(d){
//     let x = [];
//     let start = 9*60;
//     let end = 17*60;
//     for(let i=start;i<end;i+=30){
//         let hh = Math.floor(i/60);
//         let mm = i%60;
//         x.push(hh+":"+mm.toString().padStart(2,"0"));
//     }
//     return x;
// }
// console.log("15:", slots("2025-09-01"));


// // 16. All dates in current month
// function allDates(){
//     let now = new Date();
//     let y = now.getFullYear();
//     let m = now.getMonth();
//     let last = new Date(y,m+1,0).getDate();
//     let ar = [];
//     for(let i=1;i<=last;i++){
//         ar.push(i+"-"+(m+1)+"-"+y);
//     }
//     return ar;
// }
// console.log("16:", allDates());


// // 17. Convert UTC to local
// function utcToLocal(u){
//     return new Date(u).toString();
// }
// console.log("17:", utcToLocal("2025-01-01T12:00:00Z"));


// // 18. Execution time
// let st = Date.now();
// for(let i=0;i<500000;i++){}
// let et = Date.now();
// console.log("18:", (et-st)+" ms");


// // 19. ISO date (YYYY-MM-DD)
// let n2 = new Date();
// let yyy = n2.getFullYear();
// let mmm = (n2.getMonth()+1).toString().padStart(2,"0");
// let ddd2 = n2.getDate().toString().padStart(2,"0");
// console.log("19:", yyy+"-"+mmm+"-"+ddd2);


// // 20. Days in any month
// function daysInMonth(m,y){
//     return new Date(y,m,0).getDate();
// }
// console.log("20:", daysInMonth(2,2024)); // Feb 2024 leap year





// const names = {
//     Name: "John",
//     email: "abdulghafoor@gmail.com",
//     age : 24,
//     greetuser : function(){
//         console.log(`Hello  ${this.firstName}  ${this.lastname} your email is   ${this.email}   and you are   ${this.age}   years old.`);
//     }
// }

// delete names.Name;
// names.firstName = "abdul";
// names.lastname = "ghafoor";
// console.log(names.greetuser());
// console.log(names);



let username =document.querySelector("#name");
let useremail =document.querySelector("#email");
let userage =document.querySelector("#age");
let usercity =document.querySelector("#city");
let print = document.querySelector("#result");
function submitform(){
    const userdetails = {
     name :username.value,
     email : useremail.value,
     age : userage.value,
     city : usercity.value,
    
    }
    print.innerHTML = `<li>${userdetails.name}</li> <li> ${userdetails.email}</li> <li> ${userdetails.age}</li> <li> ${userdetails.city}</li> `

 console.log(userdetails);
username.value = "";
useremail.value = "";
userage.value = "";
usercity.value = "";

}
//  console.log(userdetails);

