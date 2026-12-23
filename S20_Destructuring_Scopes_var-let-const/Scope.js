
var x = 10;



function f1(){
    var y = "hello"
    let password= "12345"

    function fn(){
         var uname="sachin"
         let mypassword = 9988767
         console.log(x,password)

         if(true){
            let x = 10; //BS

            x = 100;

            const y = 12; //BS
            // y = 120 invalid
            
            var status = true //FS
            status = false
         }

    }
    console.log(x,password)
    // console.log(mypassword) invalid
    // console.log(uname) invalid
}

  var obj = {
    num : x
  }

  f1()
//   console.log(y,password) invalid

console.log(x)