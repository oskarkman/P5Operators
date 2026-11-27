// 1. Convert km/h to m/s
let speedKmh = 72;
speedKmh /= 3.6;
console.log(speedKmh);

// 2. Convert minutes to seconds
let minutesInput = 3;
minutesInput *= 60;
console.log(minutesInput);

// 3. Divide two numbers
let divisionNumber1 = 11;
let divisionNumber2 = 4;
let divisionResult = divisionNumber1;
divisionResult /= divisionNumber2;
console.log(divisionResult);

// 4. Calculate remainder using modulo
let moduloNumber1 = 11;
let moduloNumber2 = 4;
let moduloResult = moduloNumber1 % moduloNumber2;
console.log(moduloResult);

// 5. Calculate the area of a circle
let radius = 2;
let circleArea = Math.PI * radius ** 2;
console.log(circleArea);

// 6. Calculate the negation of a number
let positiveNumber = 11;
let negativeNumber = -positiveNumber;
console.log(negativeNumber);

// 7. Calculate BMI
let weightKg = 70;
let heightMeters = 1.82;
let bmi = weightKg / (heightMeters ** 2);
console.log(bmi);

// 8. Calculate the hypotenuse of a right triangle
let sideA = 3;
let sideB = 4;
let hypotenuse = Math.sqrt(sideA ** 2 + sideB ** 2);
console.log(hypotenuse);

// 9. Convert seconds to minutes and remaining seconds
let totalSeconds = 111;
let minutes = Math.floor(totalSeconds / 60);
let remainingSeconds = totalSeconds % 60;
console.log(minutes + " minute(s) and " + remainingSeconds + " second(s)");
