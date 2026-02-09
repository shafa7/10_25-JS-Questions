function isDivisible(a,x,y){
    let result1 = a/x;
    let result2 = a/y;

    console.log(result1);
    console.log(result2);

    if(result1 % 1 == 0 && result2 % 1 == 0){
        return true;
    }else{
        return false;
    }
}

console.log(isDivisible(9,2,3))

