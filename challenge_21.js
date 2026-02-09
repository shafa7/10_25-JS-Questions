function mapping(arr){

    const result = arr.map((arrItem)=>{
        return arrItem * 2;
    })

    return result;
}

let arr = [2,4,1,3];

let final = mapping(arr);

console.log(final)