var fs = require("fs");
var text = fs.readFileSync("./input.txt", "utf-8");
var ranges = text.split(",")

let answer = 0;
for (let i = 0; i < ranges.length; i++) {
    const range = ranges[i].split("-");
    const start = Number.parseInt(range[0]);
    const end = Number.parseInt(range[1]);
 
    // Foreach number in range
    console.log(`Checking range ${start} to ${end}`);
    for (let i = start; i <= end; i++) {
        const result = isSameNumberRepeatedMultipleTimes(i);
        if (result) {
           // console.log(`Found match: ${i}`);
            answer += result;
        }
    }
    console.log(`Range ${i} \t: ${start} - ${end}`);
}

console.log("Answer\t\t: " + answer);


function isSameNumberRepeatedMultipleTimes(number) {
  //  console.log(`Checking number ${number}`);
    const strNum = number.toString();
    for (let i = 0; i < strNum.length-1; i++) {
        //console.log(` Checking digit ${strNum.substring(0, i+1)}`);
        const numberToRepeat = strNum.substring(0, i+1);
        let timesToRepeat = 1;
        
        while(Number.parseInt(numberToRepeat.repeat(timesToRepeat)) <= number){
            if(Number.parseInt(numberToRepeat.repeat(timesToRepeat)) == number){
                return number;
            }
            timesToRepeat++;
        }

    }
    
    return false;

}