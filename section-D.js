// section D - coding problem


// 31 number answer

function isEven(num){
   return num % 2 ===0;
}
isEven(26)

console.log(isEven(4))
console.log(isEven(3))


// 32 number answer

function sumArray(arr){
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        sum += arr[i]
    }
    return sum
}

console.log(sumArray([1,3,4,5,7]))


// 33 number answer

function countEven(arr){
    let count = 0;
    for(let i = 0; i<arr.length; i++){
        if(arr[i]% 2 === 0 ){
            count++
        }
    }
    return count;
}

console.log(countEven([1,2,3,4,5,6]))

// 34 number answer

function maxNumber(arr){
    let max = arr[0]
    for(let i = 0; i<arr.length; i++){
        if(arr[i] > max ){
            max = arr[i]
        }
    }
    return max;
}

console.log(maxNumber([2,3,5,7,8,9]))


