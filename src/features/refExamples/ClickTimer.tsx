import { useRef } from "react";

interface ClickData {
  startTime: number | null;
  clickCount: number;
}

const initialData = {
  startTime: null,
  clickCount: 0,
};

export const ClickTimer = () => {
  const clickDataRef = useRef<ClickData>(initialData);

  const handleClick = () => {
    if (clickDataRef.current.startTime) {
      console.log(`diff is: ${Date.now() - clickDataRef.current.startTime} ms`);
    } else {
      clickDataRef.current.startTime = Date.now();
    }
    clickDataRef.current.clickCount = clickDataRef.current.clickCount + 1;
    console.log(`click counter: ${clickDataRef.current.clickCount}`);
  };

  return (
    <>
      <button onClick={handleClick}>ClickTimer</button>

    </>
  );
};