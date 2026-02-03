let arr=[10,20,30,40,50]
let[,,...values]=arr
console.log(values)

function total(...price){
    console.log(price);
    console.log(price.reduce((acc, val) => acc+val));
}
total(20,30,40,50,80,90);

//spread:combing and copying
let arr1=[1,2]
let arr2=[3,4]
let arr3=[...arr1,...arr2]
console.log(arr3)

//array destructuring,get rest:rest operator