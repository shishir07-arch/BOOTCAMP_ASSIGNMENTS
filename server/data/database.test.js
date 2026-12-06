const db = require("./database");

// Get all tasks
console.log("Initial tasks:", db.getAllTasks());

// Add a task
db.addTask({
    id: "task-004",
    title: "Learn Express",
    subject: "Backend",
    status: "pending",
    priority: "high"
});

// Get one task
console.log("Added task:", db.getTask("task-004"));

// Update a task
db.updateTask("task-004", { status: "completed" });
console.log("Updated task:", db.getTask("task-004"));

// Delete a task
db.deleteTask("task-004");
console.log("After deletion:", db.getTask("task-004"));

// Test filtering
console.log("Pending tasks:", db.getAllTasks({ status: "pending" }));

// Test sorting
console.log("Sorted tasks:", db.getAllTasks({ sortBy: "title" }));

// Test limit
console.log("Limited tasks:", db.getAllTasks({ limit: 2 }));