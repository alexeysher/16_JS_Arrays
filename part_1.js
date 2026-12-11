const arr1 = [1, 2, 3, 4, 5]
console.log(arr1.length)

//создание нового массива
const arr2 =[]
const arr3 = new Array();
const arr4 = new Array(10,20,30);
console.log(arr4)
const arr5 = new Array(10);
console.log(arr5)
const arr6 = new Array([10]);
console.log(arr6)
const arr7 =Array.of(10);
console.log(arr7)
const arr8 = Array.of(...arr1);
console.log(arr8)
const arr9 = Array.from("arrays for group 67");
console.log(arr9)
const arr10 = Array.from({length: 4},
    (_, index) => index + 1);
console.log(arr10)
console.log(typeof arr10)
console.log(Array.isArray(arr10));//!!!!!!!!!!!!!!!!!
console.log(Array.isArray(1000));
//=================================
console.log(arr1[100])
console.log(undefined+1000)

// length(list)-1 => -1
console.log(arr1[-1])
console.log(arr1.at(-1))//обращение к последнему элементу массива
console.log(arr1[arr1.length-1])

const arr1_copy = [...arr1];
console.log(arr1_copy)
arr1_copy[0]=1000
console.log(arr1_copy)
console.log(arr1)
const users = [
    {name: "John", age: 25},
    {name: "Bob", age: 35},
]
let copy = [...users];
console.log(copy)
users[0].name = "Jan";
console.log(copy)
copy.push({name: "Oleg", age: 25});
console.log(copy)
console.log(users)
users.push({name: "John", age: 35});
console.log(copy)
console.log(users)
// let deepCopy = structuredClone(copy);// [new JohnObj, new BobObj]
// copy[0].name = "Oleg"
// console.log(copy)
// console.log(deepCopy)
// console.log(users)
