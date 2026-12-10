
let user = {
name:{

        firstName:"Viraj",
        lastName:"Patel"
    },
age:21,
address : {
        city:{
            cityName:"hyderabad",
            cityId:1
        },
        state:"TS",
        country:"India"
    }
}

//  console.log(user.name.firstName)
// console.log(user)
// console.log("")

//  user.name.title="MR"

//  console.log(user)

//  console.log(user.address.city)

 console.log(user.address.city.cityId) //1

 console.log(user["address"]["city"]["cityName"]) // hyderabad