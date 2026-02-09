function reverse(s){
    return s.split("").reverse().join("");
}

let s = "shafa";

const rev = reverse(s);

console.log(rev);

//or

function reverse(a){
    const splitStr = a.split("");

    const revArr = splitStr.reverse();

    const joinStr = revArr.join("");

    return joinStr;
}

let a = "shafa";

console.log(reverse(a));

