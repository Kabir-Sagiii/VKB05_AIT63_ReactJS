
var data = [10,20,30,40,50,60]

const [a] = data;

//destructuring


console.log(data[2],a) // 30

function f1(){
    console.log(data[4],a) //50
}

f1()


function f2(x){
    console.log(x,a) //20
}

f2(data[1])