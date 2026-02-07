import { useState, useEffect } from "react";
import Input from "component/input";

export function Welcome() {
  const [value, setValue] = useState<string>("");
  const [imitationValue, setImitationValue] = useState<string>("");
  const [renderValue, setRenderValue] = useState<string>("");

  const [getInput, setGetInput] = useState<{ label: string; key: number }[]>([
    { label: "", key: 0 },
  ]);
  const [hasFocusInput, setHasFocusInput] = useState<boolean>(false);
  const [hasFocusTextarea, setHasFocusTextarea] = useState<boolean>(false);

  useEffect(() => {
    if (hasFocusTextarea) return;

    const cleanBoilerplate = imitationValue.replace(/\[.*?\]§:(.*?):§/g, "$1");

    setRenderValue(cleanBoilerplate);
  }, [imitationValue, hasFocusTextarea]);

  useEffect(() => {
    const matches = value.match(/\[.*?\]/g);

    function cleanBrackets(arr: string[] | null) {
      if (!arr) return [];
      return arr.map((item) => item.slice(1, -1));
    }
    const cleaned = cleanBrackets(matches);
    const inputFields = cleaned.map((label, index) => ({
      label,
      key: index,
    }));

    setGetInput(inputFields);
    console.log("Asads");
  }, [value]);

  function handleChangeText(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setValue(e.target.value);
    setImitationValue(e.target.value);
    setRenderValue(e.target.value);
  }

  function handleFocus() {
    setHasFocusInput(true);
    setHasFocusTextarea(false);
  }
  function handleFocusTextArea() {
    setHasFocusInput(false);
    setHasFocusTextarea(true);
  }

  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement>,
    item: { label: string; key: number },
  ) {
    const { key, label } = item;

    const matches = value.match(/\[.*?\]/g);
    const matchTwice = new RegExp(`\\[${label}\\]§:.*?:§`, "g").exec(
      imitationValue,
    );

    if (!matches || key >= matches.length) return;

    if (!matchTwice) {
      const newValue = imitationValue.replace(
        matches[key],
        `${matches[key]}§:${e.target.value}:§`,
      );
      setImitationValue(newValue);
      return;
    }

    const newValue = imitationValue.replace(
      new RegExp(`\\[${label}\\]§:.*?:§`, "g"),
      `${matches[key]}§:${e.target.value}:§`,
    );
    setImitationValue(newValue);
  }

  function handleCopy() {
    navigator.clipboard.writeText(renderValue);
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex w-full gap-8">
          <div>
            {getInput &&
              getInput?.map((item, index) => (
                <Input
                  key={index}
                  legend={item.label}
                  onFocus={handleFocus}
                  onChange={(e) => handleInputChange(e, item)}
                />
              ))}
          </div>
          <textarea
            className="textarea textarea-xs w-full"
            placeholder="Bio"
            value={hasFocusInput ? renderValue : value}
            onChange={handleChangeText}
            // onChange={handleChangeText}
            onFocus={handleFocusTextArea}
          ></textarea>
          <button className="btn btn-ghost" onClick={handleCopy}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-copy-icon lucide-copy"
            >
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
          </button>
        </div>
      </main>
    </div>
  );
}
