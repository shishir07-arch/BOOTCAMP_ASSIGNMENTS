//student object
const student = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    enrolledSubjects: ["JavaScript", "React", "Node.js"],
    createdAt: new Date()
};

// console.log(student);
//tasks list? array?
const tasks = [
    {
        id: 1,
        title: "Complete JavaScript Assignment",
        subject: "JavaScript",
        status: "pending",
        priority: "high",
        dueDate: new Date("2026-12-10")//not a string
    },
    {
        id: 2,
        title: "Build React Components",
        subject: "React",
        status: "in-progress",
        priority: "medium",
        dueDate: new Date("2026-12-08")//not a string
    },
    {
        id: 3,
        title: "Learn Express.js",
        subject: "Node.js",
        status: "completed",
        priority: "low",
        dueDate: new Date("2026-12-01")//not a string
    }
];

function getTasksByStatus(tasks, status) {
    // Filter tasks based on the given status
    const filteredTasks = tasks.filter((task) => {
        return task.status === status;
    });

    return filteredTasks;
}

// console.log(getTasksByStatus(tasks, "pending"));
// console.log(getTasksByStatus(tasks, "completed"));
// console.log(getTasksByStatus(tasks, "in-progress"));

function getStudentSummary(student, tasks) {
    const pending = getTasksByStatus(tasks, "pending").length;
    const completed = getTasksByStatus(tasks, "completed").length;
    const inProgress = getTasksByStatus(tasks, "in-progress").length;

    return `Student: ${student.name} (${student.email})
    Enrolled in: ${student.enrolledSubjects.join(", ")}
    Total Tasks: ${tasks.length} | Pending: ${pending} | Completed: ${completed} | In-Progress: ${inProgress}`;
}

console.log(getStudentSummary(student, tasks));

module.exports = {
    student,
    tasks
};