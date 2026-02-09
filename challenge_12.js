function avgArray(arr){

    const count = arr.length;
    let sum = 0;

    for(let i = 0 ; i < count; i++){
        sum = sum + arr[i];
    }
   
    return sum/ count;

}

arr = [2,5,1,7,4,3]

round = Math.floor(avgArray(arr))

console.log(round);