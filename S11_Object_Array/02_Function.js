
let product = {
      pname:"Iphone 18",

      getPrice : ()=>{
        return 89876
      },

      displayRating : function(){
        console.log("4.7")
      }
}

//  const priceValue= product.getPrice()
//  console.log(priceValue)

//product.displayRating()

// console.log()

function f1(f){
   f()
}


f1(product.displayRating)

