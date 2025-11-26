//Declare the variables
let studentName = "George"
let score = 800
//Expressions
let maxScore = 100;
let percentange = (score/maxScore)*100
let grade;
if (score > maxScore) {
    console.log("Anomaly detected: Score exceeds maximum score!");
    grade = "Invalid";
}

else if(percentange>=90) {
grade = "A";    
}
else if(percentange>=70) {
    grade = "B"
}
else if(percentange>=50) {
    grade = "C"
}
else if(percentange>100){
    grade = "Error"
}
else {
    grade = "F"
}

console.log(studentName)
console.log(score +"%")
console.log("Grade is " + grade)
