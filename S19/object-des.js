
var obj = {
    id:101,
    uname:"shiva",
    gender:"male",
    status:false
}

// object destructuring
var {id,gender} = obj


console.log(id)


function myData(){

    console.log(gender)
}

myData()