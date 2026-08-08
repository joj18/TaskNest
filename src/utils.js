export function getPriorityClass(priority) {
    return `priority-${priority.toLowerCase()}`;
}

export function getStatusClass(status) {
    if (status === "In Progress") {
        return "status-progress";
    }

    if (status === "Completed") {
        return "status-completed";
    }

    return "status-pending";
}

export function formatDate(date) {
    const formattedDate = new Date(
        `${date}T00:00:00`
    );

    return formattedDate.toLocaleDateString(
        "en-US",
        {
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );
}

export function validateTaskTitle(title) {
    const titleRegex =
        /^[A-Za-z0-9][A-Za-z0-9\s.,!?()'&-]{2,79}$/;

    return titleRegex.test(
        title.trim()
    );
}

export function saveTasks(tasks) {
    localStorage.setItem(
        "tasknest_react_tasks",
        JSON.stringify(tasks)
    );
}

export function loadTasks(defaultTasks) {
    try {
        const saved =
            localStorage.getItem(
                "tasknest_react_tasks"
            );

        if (!saved) {
            return defaultTasks;
        }

        const tasks = JSON.parse(saved);

        return Array.isArray(tasks)
            ? tasks
            : defaultTasks;

    } catch (error) {
        console.error(
            "Could not load tasks:",
            error
        );

        return defaultTasks;
    }
}