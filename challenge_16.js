function addPositive(arr){
    let sum = 0;

    for(i=0; i<arr.length;i++){
        if(arr[i]>0){
            sum = sum + arr[i];
        }
    }

    return sum;
}

arr = [1,4,6,2,4,32,3,22]

result = addPositive(arr);

console.log(result)