function getElementById(id){
    var name;
    switch(id){
        case 1:
            name = "Mercury"
            break;
        case 2:
            name = "Venus"
            break;
        case 3:
            name = "Earth"
            break;
        case 4:
            name = "Venus"
            break;
        case 5:
            name = "Jupiter"
            break;
        case 6:
            name = "Saturn"
            break;
        case 7:
            name = "Uranus"
            break;
        case 8:
            name = "Neptune"
            break;
    }

    return name;
}

const planet_1 = getElementById(1);
const planet_2 = getElementById(3);
const planet_3 = getElementById(5);

console.log(planet_1);
console.log(planet_2);
console.log(planet_3);