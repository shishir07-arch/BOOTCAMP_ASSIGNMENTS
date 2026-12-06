const {
    transformTaskForResponse,
    transformTasksForResponse,
    transformStudentForResponse
} = require("./transforms");

const { student, tasks } = require("../data/sampleData");

// Test single task
console.log("Single Task:");
console.log(transformTaskForResponse(tasks[0]));

// Test multiple tasks
console.log("All Tasks:");
console.log(transformTasksForResponse(tasks));

// Test student
console.log("Student:");
console.log(transformStudentForResponse(student));