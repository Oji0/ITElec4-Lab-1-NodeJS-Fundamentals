const {hasPassingGrade} = require('./utils.js');

const studentName = "Prince";
const grades = [89, 91, 85, 81, 85];

const studentDetails = {
    Major: "Information Technology",
    Year: 4
};

const calculateAverage = (grades) => {
  const total = grades.reduce((sum, grade) => sum + grade, 0);
  return total / grades.length;
};

const average = calculateAverage(grades);

console.log("Student: " + studentName);
console.log("Major: " + studentDetails.Major);
console.log("Year: " + studentDetails.Year);
console.log("Grades: " + grades);
console.log("Average Grade: " + average.toFixed(2));

console.log("---");

if (average >= 75) {
    console.log("Congratulations! You have a passing average.");
  } else {
    console.log("Your need to imrove your average grade.");
  }
