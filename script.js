// number 1
function fullname (){
    console.log("ernest boateng")
}
fullname()

// number 2

function fullname(){
    let firstName = "ernest"
let lastName = "boateng"
    console.log(firstName+ " " +lastName)
}
fullname()

// number 3
function addNumbers(){
    let firstnum = 6
    let secondnum = 5
    let sum = firstnum + secondnum
    console.log(sum)
}
addNumbers()

// number 4
function areaofrectangle(){
    let length = 5
    let breadth = 4
    let area = length*breadth
    console.log(area)
}
areaofrectangle()

// number 5
function PerimeterofRectangle(){
    let length = 6
    let width = 5
    perimeter = 2*(length+width)
    console.log(perimeter)
}
PerimeterofRectangle()

// number 6
function volumeOfRectPrism(){
    let length = 6
    let width = 5
    let height = 9
    volume = length * width * height
    console.log(volume)
}
volumeOfRectPrism()

// number 7
function areaOfCircle(){
    let pi = 3.142
    let radius = 6
    let area = pi * radius * radius
    console.log(area)
}
areaOfCircle()

// number 8
function circumofcircle(){
    let pi = 3.142
    let r = 6
    circumference = 2 * pi * r
    console.log(circumference)
}
circumofcircle()

// number 9
function density(){
    mass = 6
    volume = 2
    let density = mass/volume
    console.log(density)
}
density()

// number 10
function speed(){
    let distance = 60
    let time = 20
    let speed = distance/ time
    console.log(speed)
}
speed()

// number 11
function weight(){
    let mass = 80
    let gravity = 9.81
    let weight = mass * gravity
    console.log(weight)
}
weight()

// number 12 
function convertCelsiusToFahrenheit(){
    let oC = 37
    let oF = (oC * 9/5)+32
    console.log(oF)
}
convertCelsiusToFahrenheit()

// number 13
function calculateBMI(weight, height) {
    const bmi = weight / (height * height);

    if (bmi < 18.5) {
        return "Underweight";
    } 
    else if (bmi >= 18.5 && bmi <= 24.9) {
        return "Normal weight";
    } 
    else if (bmi >= 25 && bmi <= 29.9) {
        return "Overweight";
    } 
    else if (bmi >= 30) {
        return "Obese";
    }
}

console.log(calculateBMI(70, 1.75));


// number 14
function checkSeason(month) {
    month = month.toLowerCase().trim();

    const autumn = ["september", "october", "november"];
    const winter = ["december", "january", "february"];
    const spring = ["march", "april", "may"];
    const summer = ["june", "july", "august"];

    if (autumn.includes(month)) return "Autumn";
    if (winter.includes(month)) return "Winter";
    if (spring.includes(month)) return "Spring";
    if (summer.includes(month)) return "Summer";

    return "Invalid month";
}
console.log(checkSeason("March"));
