let text = "apple"

let vowel ="aeiou"

let count = 0;

for(let char of text.toLowerCase()){
    if(vowel.includes(char)){
        count++;
    }
}

console.log(count);

// or

let t= "elephant";
let ct = 0;

for(let i=0;i<t.length; i++){
    let c =t[i].toLowerCase();

    if(c=="a" || c=="e" || c=="i" || c== "o" || c=="u"){
        ct++;
    }
}


console.log(ct)