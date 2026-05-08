import "./App.css";
import TodoList from "./components/TodoList";
import Counter from "./components/Counter";
import { useFetch } from "./hooks/useFetch";
import { USERS_ENDPOINT } from "./const";

type User = {
    id: number;
    name: string;
    email: string;
};

function App() {
    const { data: users, isLoading, error } = useFetch<User[]>(USERS_ENDPOINT);

    return (
        <main className="app-grid">
            <Counter />
            <TodoList />
            <section className="card" aria-labelledby="users-title">
                <h2 id="users-title">Users (from useFetch)</h2>

                {isLoading && <p className="muted">Loading users...</p>}
                {error && <p className="error">Error: {error}</p>}

                {!isLoading && !error && users && (
                    <ul className="users-list">
                        {users.map((user) => (
                            <li key={user.id}>
                                <strong>{user.name}</strong>
                                <span>{user.email}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    );
}

export default App;
