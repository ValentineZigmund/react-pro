import { useEffect, useRef, useState, type ChangeEvent } from "react"

type InputText = string | null

export const PreviousInput = () => {
  const inputTextRef = useRef<InputText>(null);

  const [inputText, setInputText] = useState<string>("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setInputText(event.target.value)
  };

  useEffect(() => {
    inputTextRef.current = inputText
  }, [inputText]);

  const previousInput = inputTextRef.current || ''

  return (
    <div style={{ display: "flex", flexDirection: 'column', marginTop: 50 }} >
      <input onChange={handleChange} type="text" value={inputText} />
      <label>{`Предыдущее значение: ${previousInput}`}</label>

    </div>
  );
};