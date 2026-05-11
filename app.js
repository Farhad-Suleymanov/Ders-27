console.log("Tapsiriq 1");

let arr2 = [6,34,2,34,67,11,34,66,99,42];
let maxNumber = Math.max(...arr2);
console.log("Massiv:",arr2);
console.log("En boyuk eded:", maxNumber);

console.log("Tapsiriq 2");
let arr = [1,2,3,4,5];
let arrCopy = []
for (let i = 0; i<arr.length; i++){
    arrCopy.push(arr[i]*2)
}
console.log(arr,"-original massiv");
console.log(arrCopy,"-yeni massiv");
