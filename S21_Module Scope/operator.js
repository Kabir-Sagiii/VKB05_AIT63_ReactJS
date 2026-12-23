var x = 30;
function f1(){
    console.log("f1 is called")
    console.log("f1 is executed")
}

function f2(){
    console.log("f2 is called")
    console.log("f2 is executed")
}

x > 20 ? f1() : f2();


// And Operator ( Logical operator)

// f && t = f

//t && f = f

//f && f = f

//t && t = t