import { useEffect, useRef, useState, type ChangeEvent } from "react";

export const DebouncedLogger = () => {
  const [value, setValue] = useState("");
  const timeoutRef = useRef<number | undefined>(undefined);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  useEffect(() => {
    timeoutRef.current = setTimeout(() => console.log(value), 1000);
    return () => clearTimeout(timeoutRef.current);
  }, [value]);

  return (
    <div style={{ display: "flex", flexDirection: "column", marginTop: 50 }}>
      <input type='text' value={value} onChange={handleChange} />
      <label>DebouncedLogger</label>
    </div>
  );
};