let number = 5;

if (number < 6) {
    console.log("меньше"); 
} else{
    console.log('больше');
}

function twonumbers(a, b) {
    if (a === b) {
        return "равен"
    } else{
        return "не равен"
    }
}

// 1, 2, 3, 4

function IsEven(numbers) {
    if (number % 2 === 0) {
        return "чётный"
    } else{
        return "Не чётный"
    }
}

console.log(IsEven(8));
console.log(IsEven(11));
console.log(IsEven(1));
console.log(IsEven(2));

// 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,

let array = [];
for (let i = 1; i <= 100; i++) {
    // array.push(i);
    if (i % 2 === 0) {
        array.push(i);
    } else{
        console.log(undefined);
        
    }
}

console.log(array);

function evennumbers(array) {
    let result = [];

    for (let i = 0; i < array.length; i++) {
        if (array [i] % 2 === 0) {
            result.push(array[i]);
        }
    }

    return result
}

let numbersArr = [12, 3, 4, 10, 11];
let arraynumbers = [21, 23, 24, 25, 53];

console.log(evennumbers(numbersArr));
console.log(evennumbers(arraynumbers));

function findMaxNumber(array) {
    if (array.length === 0) {
        return "es empty"
    } else{
        return Math.max(...array)
    }
}

console.log(finMaxNumber([]))
console.log(finMaxNumber(numbersArr));














