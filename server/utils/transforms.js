
const transformTaskForResponse = ({
    id,
    title,
    subject,
    status,
    priority,
    dueDate
}) => {
    return {
        id,
        title,
        subject,
        status,
        priority,
        dueDate,
        isCompleted: status === "completed"
    };
};

const transformTasksForResponse = (tasks) => {
    return tasks.map(task => transformTaskForResponse(task));
};

const transformStudentForResponse = ({
    id,
    name,
    email,
    enrolledSubjects
}) => {
    return {
        id,
        name,
        email,
        enrolledSubjects
    };
};

module.exports = {
    transformTaskForResponse,
    transformTasksForResponse,
    transformStudentForResponse
};
