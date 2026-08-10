import React, { useEffect, useState } from "react";
import {
    Link,
    NavLink,
    Outlet,
    Route,
    Routes,
    useNavigate,
    useParams
} from "react-router-dom";

const initialTasks = [
    {
        id: 1,
        title: "Study JavaScript",
        description: "Review arrays, objects, and functions.",
        dueDate: "2026-08-10",
        priority: "High",
        status: "In Progress"
    },
    {
        id: 2,
        title: "Finish school project",
        description: "Complete the first project draft.",
        dueDate: "2026-08-12",
        priority: "High",
        status: "Pending"
    },
    {
        id: 3,
        title: "Read a chapter",
        description: "Read and summarize one chapter.",
        dueDate: "2026-08-14",
        priority: "Low",
        status: "Pending"
    },
    {
        id: 4,
        title: "Practice coding",
        description: "Build a small JavaScript exercise.",
        dueDate: "2026-08-16",
        priority: "Medium",
        status: "Completed"
    },
    {
        id: 5,
        title: "Organize notes",
        description: "Sort notes by subject.",
        dueDate: "2026-08-18",
        priority: "Medium",
        status: "Pending"
    }
];

function Layout() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <>
            <header className="react-header">
                <div>
                    <p className="eyebrow">
                        REACT TASK MANAGER
                    </p>

                    <h1>TaskNest</h1>

                    <p>
                        Manage your tasks with React.
                    </p>
                </div>

                <button
                    className="menu-toggle"
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                >
                    ☰
                </button>

                <nav className={`react-nav ${menuOpen ? "menu-open" : ""}`}>
                    <NavLink to="/" onClick={() => setMenuOpen(false)}>
                        Home
                    </NavLink>

                    <NavLink to="/tasks" onClick={() => setMenuOpen(false)}>
                        Tasks
                    </NavLink>

                    <NavLink to="/about" onClick={() => setMenuOpen(false)}>
                        About
                    </NavLink>
                </nav>
            </header>

            <main className="react-container">
                <Outlet />
            </main>
        </>
    );
}

function Home() {
    return (
        <section className="react-panel">
            <h2>Welcome to TaskNest</h2>

            <p>
                TaskNest helps you organize your
                tasks, deadlines, priorities, and
                progress.
            </p>

            <Link
                className="primary react-link"
                to="/tasks"
            >
                View My Tasks
            </Link>
        </section>
    );
}

function TaskForm({
    task,
    onSave,
    onCancel
}) {
    const [title, setTitle] =
        useState(task?.title || "");

    const [description, setDescription] =
        useState(task?.description || "");

    const [dueDate, setDueDate] =
        useState(task?.dueDate || "");

    const [priority, setPriority] =
        useState(task?.priority || "Medium");

    const [status, setStatus] =
        useState(task?.status || "Pending");

    const [titleError, setTitleError] =
        useState("");

    const [dateError, setDateError] =
        useState("");

    const validateTitle = (value) => {
        if (!value.trim()) {
            return "Title is required.";
        }

        if (value.trim().length < 3) {
            return "Title must be at least 3 characters.";
        }

        if (value.trim().length > 80) {
            return "Title must not exceed 80 characters.";
        }

        const titleRegex =
            /^[A-Za-z0-9][A-Za-z0-9\s.,!?()'&-]*$/;

        if (!titleRegex.test(value.trim())) {
            return "Title contains invalid characters.";
        }

        return "";
    };

    const validateDate = (value) => {
        if (!value) {
            return "Due date is required.";
        }

        const selectedDate = new Date(
            `${value}T00:00:00`
        );

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            return "Due date cannot be in the past.";
        }

        return "";
    };

    const handleTitleChange = (event) => {
        const value = event.target.value;

        setTitle(value);
        setTitleError(validateTitle(value));
    };

    const handleDateChange = (event) => {
        const value = event.target.value;

        setDueDate(value);
        setDateError(validateDate(value));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const titleValidation =
            validateTitle(title);

        const dateValidation =
            validateDate(dueDate);

        setTitleError(titleValidation);
        setDateError(dateValidation);

        if (
            titleValidation ||
            dateValidation
        ) {
            return;
        }

        const newTask = {
            id: task
                ? task.id
                : Date.now(),
            title: title.trim(),
            description: description.trim(),
            dueDate,
            priority,
            status
        };

        onSave(newTask);
    };

    return (
        <form
            className="react-panel task-form"
            onSubmit={handleSubmit}
        >
            <h2>
                {task ? "Edit Task" : "Add Task"}
            </h2>

            <div className="form-group">
                <label htmlFor="react-title">
                    Title
                </label>

                <input
                    id="react-title"
                    type="text"
                    value={title}
                    onChange={handleTitleChange}
                    placeholder="Enter task title"
                />

                {titleError && (
                    <p className="form-error">
                        {titleError}
                    </p>
                )}
            </div>

            <div className="form-group">
                <label htmlFor="react-description">
                    Description
                </label>

                <textarea
                    id="react-description"
                    value={description}
                    onChange={(event) =>
                        setDescription(
                            event.target.value
                        )
                    }
                    placeholder="Enter task description"
                    rows="4"
                />
            </div>

            <div className="form-group">
                <label htmlFor="react-date">
                    Due Date
                </label>

                <input
                    id="react-date"
                    type="date"
                    value={dueDate}
                    onChange={handleDateChange}
                />

                {dateError && (
                    <p className="form-error">
                        {dateError}
                    </p>
                )}
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="react-priority">
                        Priority
                    </label>

                    <select
                        id="react-priority"
                        value={priority}
                        onChange={(event) =>
                            setPriority(
                                event.target.value
                            )
                        }
                    >
                        <option value="Low">
                            Low
                        </option>

                        <option value="Medium">
                            Medium
                        </option>

                        <option value="High">
                            High
                        </option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="react-status">
                        Status
                    </label>

                    <select
                        id="react-status"
                        value={status}
                        onChange={(event) =>
                            setStatus(
                                event.target.value
                            )
                        }
                    >
                        <option value="Pending">
                            Pending
                        </option>

                        <option value="In Progress">
                            In Progress
                        </option>

                        <option value="Completed">
                            Completed
                        </option>
                    </select>
                </div>
            </div>

            <div className="task-actions">
                <button
                    className="primary"
                    type="submit"
                >
                    {task
                        ? "Save Changes"
                        : "Add Task"}
                </button>

                {task && (
                    <button
                        className="delete-btn"
                        type="button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

function TaskCard({
    task,
    onDelete,
    onComplete,
    onEdit
}) {
    return (
        <article className={`react-task-card priority-${task.priority.toLowerCase()}`}>
            <h3>{task.title}</h3>

            <p className="task-description">
                {task.description ||
                    "No description."}
            </p>

            <div className="task-info">
                <span className="badge">
                    📅 {task.dueDate}
                </span>

                <span className="badge">
                    ⭐ {task.priority}
                </span>

                <span className="badge">
                    📌 {task.status}
                </span>
            </div>

            <div className="task-actions">
                <Link
                    className="edit-btn"
                    to={`/tasks/${task.id}`}
                >
                    View
                </Link>

                <button
                    className="edit-btn"
                    type="button"
                    onClick={() =>
                        onEdit(task)
                    }
                >
                    Edit
                </button>

                {task.status !== "Completed" && (
                    <button
                        className="primary"
                        type="button"
                        onClick={() =>
                            onComplete(task.id)
                        }
                    >
                        Complete
                    </button>
                )}

                <button
                    className="delete-btn"
                    type="button"
                    onClick={() =>
                        onDelete(task.id)
                    }
                >
                    Delete
                </button>
            </div>
        </article>
    );
}

function Tasks() {
    const [tasks, setTasks] = useState(() => {
        const saved =
            localStorage.getItem(
                "tasknest_react_tasks"
            );

        if (!saved) {
            return initialTasks;
        }

        try {
            return JSON.parse(saved);
        } catch {
            return initialTasks;
        }
    });

    const [search, setSearch] =
        useState("");

    const [status, setStatus] =
        useState("All");

    const [priority, setPriority] =
        useState("All");

    const [editingTask, setEditingTask] =
        useState(null);

    useEffect(() => {
        localStorage.setItem(
            "tasknest_react_tasks",
            JSON.stringify(tasks)
        );
    }, [tasks]);

    const addOrUpdateTask = (task) => {
        setTasks((currentTasks) => {
            const exists = currentTasks.some(
                (item) => item.id === task.id
            );

            if (exists) {
                return currentTasks.map(
                    (item) =>
                        item.id === task.id
                            ? task
                            : item
                );
            }

            return [
                ...currentTasks,
                task
            ];
        });

        setEditingTask(null);
    };

    const deleteTask = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) {
            return;
        }

        setTasks((currentTasks) =>
            currentTasks.filter(
                (task) => task.id !== id
            )
        );

        if (
            editingTask &&
            editingTask.id === id
        ) {
            setEditingTask(null);
        }
    };

    const completeTask = (id) => {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === id
                    ? {
                        ...task,
                        status: "Completed"
                    }
                    : task
            )
        );
    };

    const filteredTasks = tasks.filter(
        (task) => {
            const searchText =
                search.trim().toLowerCase();

            const matchesSearch =
                task.title
                    .toLowerCase()
                    .includes(searchText) ||
                task.description
                    .toLowerCase()
                    .includes(searchText);

            const matchesStatus =
                status === "All" ||
                task.status === status;

            const matchesPriority =
                priority === "All" ||
                task.priority === priority;

            return (
                matchesSearch &&
                matchesStatus &&
                matchesPriority
            );
        }
    );

    return (
        <>
            <TaskForm
                task={editingTask}
                onSave={addOrUpdateTask}
                onCancel={() =>
                    setEditingTask(null)
                }
            />

            <section className="react-panel">
                <div className="react-toolbar">
                    <div>
                        <h2>My Tasks</h2>

                        <p className="muted">
                            {filteredTasks.length}
                            {" "}shown •{" "}
                            {tasks.length}
                            {" "}total
                        </p>
                    </div>

                    <div className="react-controls">
                        <input
                            type="search"
                            placeholder="Search tasks..."
                            value={search}
                            onChange={(event) =>
                                setSearch(
                                    event.target.value
                                )
                            }
                        />

                        <select
                            value={status}
                            onChange={(event) =>
                                setStatus(
                                    event.target.value
                                )
                            }
                        >
                            <option value="All">
                                All statuses
                            </option>

                            <option value="Pending">
                                Pending
                            </option>

                            <option value="In Progress">
                                In Progress
                            </option>

                            <option value="Completed">
                                Completed
                            </option>
                        </select>

                        <select
                            value={priority}
                            onChange={(event) =>
                                setPriority(
                                    event.target.value
                                )
                            }
                        >
                            <option value="All">
                                All priorities
                            </option>

                            <option value="Low">
                                Low
                            </option>

                            <option value="Medium">
                                Medium
                            </option>

                            <option value="High">
                                High
                            </option>
                        </select>
                    </div>
                </div>

                <div className="react-task-list">
                    {filteredTasks.map(
                        (task) => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                onDelete={
                                    deleteTask
                                }
                                onComplete={
                                    completeTask
                                }
                                onEdit={
                                    setEditingTask
                                }
                            />
                        )
                    )}
                </div>

                {filteredTasks.length === 0 && (
                    <p className="empty">
                        No tasks found.
                    </p>
                )}
            </section>
        </>
    );
}

function TaskDetails() {
    const { id } = useParams();

    const [tasks] = useState(() => {
        const saved =
            localStorage.getItem(
                "tasknest_react_tasks"
            );

        if (!saved) {
            return initialTasks;
        }

        try {
            return JSON.parse(saved);
        } catch {
            return initialTasks;
        }
    });

    const task = tasks.find(
        (item) =>
            item.id === Number(id)
    );

    if (!task) {
        return (
            <section className="react-panel">
                <h2>Task Not Found</h2>

                <p>
                    The task you are looking for
                    does not exist.
                </p>

                <Link to="/tasks">
                    Back to Tasks
                </Link>
            </section>
        );
    }

    return (
        <section className="react-panel">
            <h2>{task.title}</h2>

            <p>
                {task.description ||
                    "No description."}
            </p>

            <div className="task-info">
                <span className="badge">
                    📅 {task.dueDate}
                </span>

                <span className="badge">
                    ⭐ {task.priority}
                </span>

                <span className="badge">
                    📌 {task.status}
                </span>
            </div>

            <Link
                className="primary react-link"
                to="/tasks"
            >
                Back to Tasks
            </Link>
        </section>
    );
}

function About() {
    return (
        <section className="react-panel">
            <h2>About TaskNest</h2>

            <p>
                TaskNest is a personal task manager
                built using React, React Router,
                components, state, and effects.
            </p>
        </section>
    );
}

function NotFound() {
    const navigate = useNavigate();

    return (
        <section className="react-panel not-found">
            <h2>404</h2>

            <p>
                Sorry, this page could not be found.
            </p>

            <button
                className="primary"
                type="button"
                onClick={() =>
                    navigate("/")
                }
            >
                Go Home
            </button>
        </section>
    );
}

function App() {
    return (
        <Routes>
            <Route
                path="/"
                element={<Layout />}
            >
                <Route
                    index
                    element={<Home />}
                />

                <Route
                    path="tasks"
                    element={<Tasks />}
                />

                <Route
                    path="tasks/:id"
                    element={<TaskDetails />}
                />

                <Route
                    path="about"
                    element={<About />}
                />

                <Route
                    path="*"
                    element={<NotFound />}
                />
            </Route>
        </Routes>
    );
}

export default App;