function points(gamesArray){
    let totalPoint = 0;

    for(let i=0; i<gamesArray.length; i++){
        const value = gamesArray[i];
        const parts = value.split(":");

        const x = Number(parts[0]);
        const y = Number(parts[1]);

        if(x>y){
            return totalPoint += 3;
        }
        else if(x===y){
            return totalPoint += 1;
        }
    }
    return totalPoint;
}

console.log(points(["3:1", "2:2", "0:1"]))