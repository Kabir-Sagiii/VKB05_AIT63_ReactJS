
function fnArgument(x){

    // console.log(x);
    x()
    // x()
    // x()
}

function f1(){
    console.log("hello i am f1 function")
}

// fnArgument(10)
// fnArgument("hello")
// fnArgument(true)
// fnArgument(null)

fnArgument(f1)// callback function

fnArgument(function f2(){
    console.log("f2 is called")
})

fnArgument(function(){
    console.log("anonymous is called")
})