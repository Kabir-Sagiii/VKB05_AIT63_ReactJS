
var data = [1,2,3,4,5] // [1,2]

var info = [
    {name:"P1",rating:4.5,brand:"Apple"},
    {name:"P2",rating:4.1,brand:"Samsung"},
    {name:"P3",rating:3.5,brand:"Apple"}
]

const filteredData = info.filter(function(element,index){
           const result = element.rating > 4 && element.brand=="Apple"
    return result
})

// const filteredData = data.filter(function(element,index){
//            const result = element > 3
//     return result
// })


// console.log(data)

console.log(filteredData)