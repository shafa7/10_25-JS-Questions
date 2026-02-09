function century(year){
    //  if(year<100){
    //     return 1;
    //  }

    //  const numToStr = year.toString().substr(0,2);

    //  if(year % 100 == 0){
    //     return Number(numToStr);
    //  }else{
    //     return Number(numToStr) + 1;
    //  }

    return Math.ceil(year/100);
}

console.log(century(2004))