
var arr = [99,function(x,y){
    console.log("function is called",x,y)
}]

var [data,fn] = arr
fn(10,20) //1



 arr[1](true,false) //2

