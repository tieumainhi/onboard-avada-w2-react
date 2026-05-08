import { useEffect, useState } from "react";
import { STORAGE_KEY } from "../../const";

type Todo = {
    id: number;
    text: string;
    isCompleted: boolean;
};

const initTodos = [
    {
        id: 1,
        text: "Learn about React",
        isCompleted: false
    },
    { id: 2, text: "Meet friend for lunch", isCompleted: false },
    { id: 3, text: "Build really cool todo app", isCompleted: false }
];

const loadInitialTodos = (): Todo[] => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return initTodos;
        const parsed = JSON.parse(stored) as Todo[];
        return Array.isArray(parsed) ? parsed : initTodos;
    } catch {
        localStorage.removeItem(STORAGE_KEY);
        return initTodos;
    }
};

const TodoList = () => {
    const [text, setText] = useState("");
    const [todos, setTodos] = useState<Todo[]>(loadInitialTodos);

    // Sync todos to localStorage whenever they change
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        } catch {
            console.error("Failed to save todos to localStorage");
        }
    }, [todos]);

    const onSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const value = text.trim();
        if (!value) return;

        setTodos((prev) => [
            ...prev,
            {
                id: Date.now() + Math.floor(Math.random() * 1000),
                text: value,
                isCompleted: false
            }
        ]);
        setText("");
    };

    const toggleTodo = (id: number) => {
        setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo)));
    };

    const deleteTodo = (id: number) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };

    return (
        <section className="card" aria-labelledby="todo-title">
            <h2 id="todo-title">Todo List</h2>
            <form onSubmit={onSubmit} className="todo-form">
                <input
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    placeholder="Add a task..."
                    aria-label="New todo"
                />
                <button type="submit">Add</button>
            </form>

            {todos.length === 0 ? (
                <p className="muted">No tasks yet.</p>
            ) : (
                <ul className="todo-list">
                    {todos.map((todo) => (
                        <li key={todo.id}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={todo.isCompleted}
                                    onChange={() => toggleTodo(todo.id)}
                                />
                                <span className={todo.isCompleted ? "done" : ""}>{todo.text}</span>
                            </label>
                            <button type="button" onClick={() => deleteTodo(todo.id)}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};

export default TodoList;
