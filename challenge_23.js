function arrayPlusArray(arr1, arr2){
    let sum = 0;

    for(i=0;i<arr1.length;i++){
        const arrValue1 = arr1[i];
        const arrValue2 = arr2[i];

        const arrValue = arrValue1 + arrValue2;

        sum = sum + arrValue;
    }
    return sum;
}

arr1 =[1,2,3]
 arr2 = [2,3,4]

console.log(arrayPlusArray(arr1, arr2));