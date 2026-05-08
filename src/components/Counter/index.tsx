import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0);

    return (
        <section className="card" aria-labelledby="counter-title">
            <h2 id="counter-title">Counter</h2>
            <p className="muted">Current value: {count}</p>
            <div className="controls">
                <button type="button" onClick={() => setCount((prev) => prev - 1)}>
                    -
                </button>
                <button type="button" onClick={() => setCount(0)}>
                    Reset
                </button>
                <button type="button" onClick={() => setCount((prev) => prev + 1)}>
                    +
                </button>
            </div>
        </section>
    );
};

export default Counter;
