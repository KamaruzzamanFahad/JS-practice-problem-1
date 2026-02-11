function calculateGrade(Marks) {
    if (Marks >= 80 && Marks <= 100) console.log("A+");
    else if (Marks >= 70) console.log("A");
    else if (Marks >= 60) console.log("A-");
    else if (Marks >= 50) console.log("B");
    else if (Marks >= 40) console.log("C");
    else if (Marks >= 33) console.log("D");
    else console.log("F");
}
calculateGrade(82);

function checkoddEven(nambur) {
    if (nambur % 2 == 0) console.log("Even");
    else console.log("Odd");
}
checkoddEven(13);

function Sort_Numbar() {
    let list = [5, 2, 19, 1, 15, 8, 20, 3, 11, 7, 4, 6, 9, 10, 12, 14, 13, 16, 17, 18];
    list.sort((a, b) => a - b);
    console.log(list);
}
Sort_Numbar();

function leapYear_check(yeAr) {
    if ((yeAr % 4 === 0 && yeAr % 100 !== 0) || (yeAr % 400 === 0)) {
        console.log("Leap Year");
    } else {
        console.log("Not Leap Year");
    }
}
leapYear_check(2026);

function find_3and5_vagshesh() {
    let result_ans = [];
    for (let i = 1; i <= 50; i++) {
        if (i % 3 === 0 && i % 5 === 0) result_ans.push(i);
    }
    console.log(result_ans);
}
find_3and5_vagshesh();

var friends = ["rahim", "karim", "abdul", "sadsd", "heroAlom"];
function bigggest_frnd(Bondhu) {
    let bigName = Bondhu[0];
    for (let i = 0; i < Bondhu.length; i++) {
        if (Bondhu[i].length > bigName.length) {
            bigName = Bondhu[i];
        }
    }
    console.log(bigName);
}
bigggest_frnd(friends);

var numbers = [1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10];
function duplicate_bad(sonkha) {
    let un_ique = [...new Set(sonkha)];
    console.log(un_ique);
}
duplicate_bad(numbers);

function maximum_num(arr) {
    let boro_sonkha = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > boro_sonkha) boro_sonkha = arr[i];
    }
    console.log(boro_sonkha);
}
maximum_num(numbers);