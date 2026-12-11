//push
const arr1 = [1, 2, 3, 4, 5]
console.log(arr1.length)
let length = arr1.push(10)
console.log(length)
length = arr1.push(15, 20, 45)
console.log(length)
console.log(arr1)
//unshift
length = arr1.unshift(10)
console.log(length)
console.log(arr1)
//pop
let temp = arr1.pop()
console.log(temp)
console.log(arr1)
//shift
temp = arr1.shift()
console.log(temp)
console.log(arr1)

//splice(start, deleteCount, ...items) => возвращает новый
// массив с удаленными
//элементами, меняет исходный массив

let removed = arr1.splice(5, 3)
console.log(removed)
console.log(arr1)
removed = arr1.splice(1, 0, 10, 20, 30)
console.log(removed)
console.log(arr1)
removed = arr1.splice(-1, 0, 10, 20, 30)
console.log(removed)
console.log(arr1)

//=======================
//includes
temp = arr1.includes(10)
console.log(temp)

temp = arr1.includes(10, 8)
console.log(temp)
//indexOf
temp = arr1.indexOf(10)
console.log(temp)
temp = arr1.indexOf(10, 5)
console.log(temp)
temp = arr1.indexOf(10, 8)
console.log(temp)
//find(callback, args)
let firstLarge =
    arr1.find((number,index,array)=>number>10);
console.log(firstLarge)
//findIndex
firstLarge =
    arr1.
    findIndex((number,
               index,array)=>number>100);
console.log(firstLarge)

//filter(callback, args)
const arr_new = arr1.filter((number)=>number%2===0)
console.log(arr_new)
console.log(arr1)

//some(callback, args)
let hasOdd = arr_new.
some((number,index,array)=>number%2)
console.log(hasOdd)
hasOdd = arr1.
some((number,index,array)=>number%2)
console.log(hasOdd)
//every
hasOdd = arr_new.
every((number,index,array)=>number%2===0)
console.log(hasOdd)
hasOdd = arr1.
every((number,index,array)=>number%2===0)
console.log(hasOdd)