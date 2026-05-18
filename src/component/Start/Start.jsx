import { useRef } from "react";
import "./Start.css";

export default function Start({ setUserName }) {
  const userNameRef = useRef();

  const handleStartButtonClick = () => {
    userNameRef.current.value && setUserName(userNameRef.current.value);
  };

  return (
    <div className="start">
      <h1 className="kbc_heading">KBC</h1>

      <input
        className="input"
        placeholder="Enter your name"
        ref={userNameRef}
        autoFocus
      />

      <button
        type="button"
        className="start_btn"
        onClick={handleStartButtonClick}
      >
        Start Game
      </button>
    </div>
  );
}
