import { useState } from "react";
import type { CharacterCounterProps } from "../../types";
import { StatsDisplay } from "../StatsDisplay/StatsDisplay";
import { TextInput } from "../TextInput/TextInput";

export const CharacterCounter: React.FC<CharacterCounterProps> = ({
  minWords = 0,
  maxWords = 0,
  targetReadingTime = 0,
}) => {
  const [textInput, setTextInput] = useState<string>("");

  const onTextChange = (data: string) => {
    setTextInput(data);
  };

  console.log("targetReadingTime", targetReadingTime);

  return (
    <>
      <h1 className="font-bold text-4xl mb-15 ">Character Counter</h1>
      <TextInput
        placeholder="Please enter message here.."
        onTextChange={onTextChange}
      />
      <StatsDisplay
        stats={{
          characterCount: textInput.length,
          readingTime: textInput.length
            ? +(textInput.split(" ").length / 200).toFixed(2)
            : 0,
          wordCount: textInput.length ? textInput.split(" ").length : 0,
        }}
        showReadingTime={
          textInput.split(" ").length < minWords ||
          textInput.split(" ").length > maxWords
        }
      >
        <div>
          <p>
            Min: {minWords} | Max: {maxWords}
          </p>
        </div>
      </StatsDisplay>
    </>
  );
};
