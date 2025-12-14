var fs = require("fs");
var text = fs.readFileSync("./input.txt", "utf-8");
var banks = text.split("\n")
let answer = 0;
for (let i = 0; i < banks.length; i++) {
    // const magicNumber = findJoltageInBatteryBank(banks[i]);
    let arr = banks[i].split("").map(Number);
    const idx1 = findIndexOfHighestNumber(arr.slice(0, -1));
    const idx2 = findIndexOfHighestNumber(arr.slice(idx1+1));
    console.log(`${banks[i]} has [${idx1},${idx2}] ${arr[idx1]}${arr[idx1+idx2+1]}`);
    console.log(" ".repeat(idx1) + "^" + " ".repeat(idx2) + "^");

    //console.log("");
    answer += Number.parseInt(`${arr[idx1]}${arr[idx1+idx2+1]}`);

    //  answer += magicNumber;
}
console.log(`Answer\t\t: ${answer}`);


function findIndexOfHighestNumber(arr) {
    let highestNumber = -1;
    let index = -1;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > highestNumber) {
            highestNumber = arr[i];
            index = i;
        }
    }
    return index;
}