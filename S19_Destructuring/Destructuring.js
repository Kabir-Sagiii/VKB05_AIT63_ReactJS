
var data = [10,true,"hi",99,{city:"bhopal"},false];

//Array Destructuring
let [x1,,x2,,,x3] = data


function f1(){

    var x =  x1  //99

    console.log(x,x2,x3) //99 h1

}

f1()



function f2(x){

    console.log(x)
}

f2(x2) // {city:"bhopal"}