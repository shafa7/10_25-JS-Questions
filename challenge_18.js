// function strRepeat(n,str){
//     let initStr ="";

//     for(i=0; i<n; i++){
//         initStr = initStr + str;
//     }

//     return initStr
// }
// let str ="Shafa"

// let result = strRepeat(10,str)

// console.log(result);

function strRepeat(n,str){
    return str.repeat(n,str)
}

let n =4;
let str="m";

let result = strRepeat(n,str);

console.log(result)