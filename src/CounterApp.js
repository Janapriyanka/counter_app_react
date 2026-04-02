import { useState } from "react";
import "./styles.css";

export default function CounterApp() {
  const [count, setCount] = useState(0);
  const [bump, setBump] = useState(false);

  const trigger = (fn) => {
    fn();
    setBump(true);
    setTimeout(() => setBump(false), 120);
  };

  const increment = () => trigger(() => setCount(c => c + 1));
  const decrement = () => {
    if (count > 0) trigger(() => setCount(c => c - 1));
  };
  const reset = () => trigger(() => setCount(0));

  return (
    <div className="counter-wrapper">
      <div className="label">Counter</div>

      <div className="display-frame">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />

        <span className={`count-number ${count === 0 ? "zero" : ""} ${bump ? "bump" : ""}`}>
          {String(count).padStart(2, "0")}
        </span>
      </div>

      <div className={`message-bar ${count === 0 ? "visible" : ""}`}>
        Minimum limit reached
      </div>

      <div className="buttons">
        <button className="btn decrement" onClick={decrement} disabled={count === 0}>
          <span>− Dec</span>
        </button>
        <button className="btn reset" onClick={reset}>
          <span>Reset</span>
        </button>
        <button className="btn increment" onClick={increment}>
          <span>+ Inc</span>
        </button>
      </div>
    </div>
  );
}