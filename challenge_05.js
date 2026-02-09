
    let s=[true, false, true, true, false, false, false, true, true, false, true, true, true, false, false];

    let present =0;
    let absent =0;

    for (i= 0; i<s.length; i++){
        if (s[i] == true){
            present ++;
        }else{
            absent++;
        }
    }

    console.log("Number of sheeps present: ",present);

    console.log("Number of sheeps absent: ",absent);

//or


    let sheeps=[true, false, true, true, false, false, false, true, true, false, true, true, true, false, false];

    let available = s.filter(sheep => sheep === true).length;
    let notAvailable = s.filter(sheep => sheep === false).length;

    console.log("Number of sheeps present: ",available);

    console.log("Number of sheeps absent: ",notAvailable);