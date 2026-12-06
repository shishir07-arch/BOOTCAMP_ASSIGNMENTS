
const { tasks } = require("./sampleData");

const createDatabase = () => {
    let taskList = tasks.map(task => Object.freeze({ ...task }));

    const addTask = (task) => {
        const newTask = Object.freeze({ ...task });
        taskList = [...taskList, newTask];
        return newTask;
    };

    const getTask = (id) => {
        return taskList.find(task => task.id === id);
    };

    const updateTask = (id, updates) => {
        taskList = taskList.map(task =>
            task.id === id
                ? Object.freeze({ ...task, ...updates, id: task.id })
                : task
        );
    };

    const deleteTask = (id) => {
        taskList = taskList.filter(task => task.id !== id);
    };

    const getAllTasks = ({ status, priority, subject, sortBy, limit } = {}) => {

        let filteredTasks = taskList.filter(task =>
            (!status || task.status === status) &&
            (!priority || task.priority === priority) &&
            (!subject || task.subject === subject)
        );

        if (sortBy) {
            filteredTasks = [...filteredTasks].sort((a, b) => {
                if (a[sortBy] > b[sortBy]) return 1;
                if (a[sortBy] < b[sortBy]) return -1;
                return 0;
            });
        }

        if (limit !== undefined) {
            filteredTasks = filteredTasks.slice(0, limit);
        }

        return filteredTasks;
    };

    return {
        addTask,
        getTask,
        updateTask,
        deleteTask,
        getAllTasks
    };
};

const db = createDatabase();

module.exports = db;
