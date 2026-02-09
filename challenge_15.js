function removeChar(str){

    lengthOfStr = str.length;

    return str.substr(1, lengthOfStr - 2);
}


    str = "Butterfly";

let result = removeChar(str);

console.log(result)