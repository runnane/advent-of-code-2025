var fs = require("fs");
var text = fs.readFileSync("./input.txt", "utf-8");
var ranges = text.split(",")

let answer = 0;
for (let i = 0; i < ranges.length; i++) {
    const range = ranges[i].split("-");
    const start = Number.parseInt(range[0]);
    const end = Number.parseInt(range[1]);
 
    // Foreach number in range
    for (let i = start; i <= end; i++) {
        const result = splitNumberInTwo(i);
        if (result) {
            answer += result;
        }
    }
    console.log(`Range ${i} \t: ${start} - ${end}`);
}

console.log("Answer\t\t: " + answer);


function splitNumberInTwo(number) {
    const strNum = number.toString();
    const mid = Math.ceil(strNum.length / 2);
    const part1 = Number.parseInt(strNum.slice(0, mid));
    const part2 = Number.parseInt(strNum.slice(mid));
    if(part1 == part2){
       // console.log(`Found match: ${number} (2x ${part1})`);
        return Number.parseInt(number);
    }
    return null;
}