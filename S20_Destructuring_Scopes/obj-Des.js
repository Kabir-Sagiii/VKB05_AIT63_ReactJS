
var obj = {
    name:{
        firstName:"Lokesh",
        lastName:"Patil"
    },
    gender:"male",
    address :{
        city:{
            cityName:"gurugram",
            pincode:987654
        },
        state:"Haryana"
    }
}


var {name:{firstName,lastName},gender,address:{city:{
    pincode
},state}} = obj

console.log(firstName,gender,pincode)

// var {name:username,gender,city} = obj

// console.log(username)