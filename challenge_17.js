// function performOp(operation, value1, value2){
//     let result = 0;

//     switch(operation){
//         case '+':
//             result = value1 + value2;
//             break;
//         case '-':
//             result = value1 - value2;
//             break;
//         case '*':
//             result = value1 * value2;
//             break;
//         case '/':
//             result = value1 / value2;
//             break;
//     }

//     return result;
// }

// let final1 = performOp('+', 2, 8);
// let final2 = performOp('-', 13, 2);
// let final3 = performOp('*', 6, 2);
// let final4 = performOp('/', 26, 2);

// console.log(final1);
// console.log(final2);
// console.log(final3);
// console.log(final4);


//or


function performOperation(operation, value1, value2){
    return eval(value1 + operation + value2)
}

let hehe = performOperation('+', 12, 3)

console.log(hehe)
