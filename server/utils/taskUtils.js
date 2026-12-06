
//filter tasks using a criteria function
const filterTasks = (tasks, criteria) => {
    if (!Array.isArray(tasks) || typeof criteria !== "function") {
        throw new Error("Invalid input");
    }

    return tasks.filter(criteria);
};


//sort tasks by a given key
const sortTasks = (tasks, key, order = "asc") => {
    if (!Array.isArray(tasks)) {
        throw new Error("Tasks must be an array");
    }

    if (!["priority", "dueDate", "title"].includes(key)) {
        throw new Error("Invalid sort key");
    }

    if (order !== "asc" && order !== "desc") {
        throw new Error("Invalid sort order");
    }

    const priorityOrder = {
        high: 1,
        medium: 2,
        low: 3
    };

    return tasks.slice().sort((a, b) => {
        let valueA = a[key];
        let valueB = b[key];

        if (key === "priority") {
            valueA = priorityOrder[valueA];
            valueB = priorityOrder[valueB];
        }

        if (key === "title") {
            return order === "asc"
                ? valueA.localeCompare(valueB)
                : valueB.localeCompare(valueA);
        }

        return order === "asc"
            ? valueA - valueB
            : valueB - valueA;
    });
};


//generate sequential task IDs using a closure
const createTaskIdGenerator = () => {
    let count = 0;

    return () => {
        count++;
        return `task-${String(count).padStart(3, "0")}`;
    };
};


//calculate task statistics
const taskStats = (tasks) => {
    if (!Array.isArray(tasks)) {
        throw new Error("Tasks must be an array");
    }

    const stats = {
        status: {
            pending: 0,
            completed: 0,
            "in-progress": 0
        },
        priority: {
            high: 0,
            medium: 0,
            low: 0
        }
    };

    tasks.forEach(task => {
        if (stats.status[task.status] !== undefined) {
            stats.status[task.status]++;
        }

        if (stats.priority[task.priority] !== undefined) {
            stats.priority[task.priority]++;
        }
    });

    return stats;
};


//format task
const formatTaskForDisplay = (task) => {
    if (!task || !task.title) {
        throw new Error("Invalid task");
    }

    return `Task: ${task.title} | Subject: ${task.subject} | Status: ${task.status} | Priority: ${task.priority} | Due: ${task.dueDate}`;
};


const addTask = (task) => {

}

//export
module.exports = {
    filterTasks,
    sortTasks,
    createTaskIdGenerator,
    taskStats,
    formatTaskForDisplay
};
