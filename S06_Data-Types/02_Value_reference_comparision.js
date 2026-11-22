
var x = 10;

var y = x;

console.log(x,y); // 10,10

y = 20;

console.log(x,y) //10,20


var user1 = {
    name:"sagar"
}

var user2 = user1

console.log(user1) //name:"sagar"
console.log(user2) //name:sagar

console.log("---------------------------------- ")

user2.name = "rohan"

console.log(user1) // name:"rohan" or name:"sagar"
console.log(user2) // name:"rohan" or name:"sagar"

