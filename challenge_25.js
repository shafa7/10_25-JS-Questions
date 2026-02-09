var humanYearCatYearDogYear = function(humanYear){

    if(humanYear === 1){
        return [humanYear, 15, 15];
    }

    if(humanYear === 2){
        return [humanYear, 24, 24];
    }

    const excessYear = humanYear -2;
    const excessCatYear = excessYear * 4;
    const excessDogYear = excessYear * 5;

    return [humanYear, 24 + excessCatYear, 24 +excessDogYear]
}

console.log(humanYearCatYearDogYear(20))