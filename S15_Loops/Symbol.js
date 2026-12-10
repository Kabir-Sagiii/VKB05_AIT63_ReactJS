
 
  const x =Symbol(123);

  const y = Symbol(123)

  console.log( x===y)

  var obj1 = {

    [x] :101,
    [y]:"cdsvdjbv"
  }

  console.log(obj1[x])