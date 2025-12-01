var fs = require("fs");
var text = fs.readFileSync("./input.txt", "utf-8");
var textByLine = text.split("\n")

let currentPosition = 50;
let zeroClicks = 0;
for (let i = 0; i < textByLine.length; i++) {
    const direction = textByLine[i].charAt(0);
    const movements = parseInt(textByLine[i].slice(1));
    const posWas = currentPosition;

    for(let j = 0; j < movements; j++){
        if(direction === "R"){ // Right
            currentPosition++;
            if(currentPosition == 100){
                currentPosition = 0;
            }
        }else{ // Left
            currentPosition--; 
            if(currentPosition == -1){
                currentPosition = 99;
            }
        }
        if(currentPosition == 0){
            zeroClicks++;
        }
    }

    console.log(` from[${posWas}] ${direction === "R" ? ">" : "<"} ${direction}${movements} ${direction === "R" ? ">" : "<"} to[${currentPosition}]`);
}
console.log(`zeroClicks: ${zeroClicks}`);