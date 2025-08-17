// let today = new Date();
// console.log("Date:",today);

// let students = ["swaroop","ntr","pspk"];
// students.push("Sita");
// console.log(students)
// students.unshift("Amit");
// console.log(students)
// students.splice(2,1,"Raj");
// console.log(students)
// students.pop("msd")
// console.log("Looping through students: ");
// console.log("While loop -  Roll Number:");
// let rn = 101;
// while(rn<=103){
//     console.log("Roll: ",rn)
//     rn++;
// }
// let fn=0
// do{
//     console.log("Hostel Floor: ",fn);
//     fn++;
//   }while(fn<=5)
let studentMap = new Map();
 studentMap.set("101",{name:"swaroop",dept:"CSE"}); 
 studentMap.set("102",{name:"charan",dept:"ECE"});
 studentMap.set("103",{name:"pawan",dept:"MECh"});
 console.log("student 101:",studentMap.get("101"));