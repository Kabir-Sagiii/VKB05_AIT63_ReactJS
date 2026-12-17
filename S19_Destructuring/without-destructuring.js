
var data = [10,true,"hi",99,{city:"bhopal"},false]


function f1(){

    var x = data[3]   //99

    console.log(x) //99

}

f1()



function f2(x){

    console.log(x)
}

f2(data[4]) // {city:"bhopal"}