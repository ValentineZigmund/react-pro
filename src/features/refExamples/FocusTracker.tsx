import { useRef } from "react";

export const FocusTracker = () => {
  const firstInputRef = useRef<HTMLInputElement>(null);
  const counterRef = useRef<number>(0);

  const incrementCounter = () => {
    counterRef.current = counterRef.current + 1;
    console.log(`focus counter: ${counterRef.current}`);
  };
  const focusFirstField = () => firstInputRef.current?.focus();

  return (
    <div style={{ marginTop: 50 }}>
      <input ref={firstInputRef} type="=text" onFocusCapture={incrementCounter} />
      <input type="=text" onFocusCapture={incrementCounter} />
      <button onClick={focusFirstField}>Сфокусировать на первом</button>
    </div>
  );
};