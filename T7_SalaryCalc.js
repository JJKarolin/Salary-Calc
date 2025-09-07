// Salary Calculator;
console.log("3.SALARY CALCULATOR :");
Annual = 600000;WrkDays = 5;Hour = 8;
console.log("Working Days = " + WrkDays + " Days; " + "Working Hours Per Day = " + Hour + " Hours");
console.log("Annual Salary  : " + Annual + " /-");
console.log("Monthly Salary : " + Annual / 12 + " /-");
console.log("Weekly Salary  :" + Math.round(Annual / 52) + " /-");
Monthly = Annual / 52;  
console.log("Daily Salary   : "+ Math.round(Monthly / WrkDays)  + " /-"); 
Daily = Math.round(Monthly / WrkDays); 
console.log("Hourly Salary  : " + Daily / Hour + " /-"); 

 