"use client"
import { useState } from "react";
import Box from "../organisms/box";
import Pipeline from "./pipeline";
import InputSingle from "../atoms/inputSingle";
import IndentRadioMenu from "../molecules/indent-radiomenu";
import ErrorMessage from "../atoms/errormessage";

export default function BeautifyJSONPipeline() {
  const [input, setInput] = useState("");
  const [indent, setIndent] = useState("  ");

  let output = "";
  let error = "";
  if (input) {
    try {
      output = JSON.stringify(JSON.parse(input), null, indent);
    } catch (cause) {
      error = cause instanceof Error ? cause.message : String(cause);
    }
  }

  return (
    <Pipeline>
      <Box title="JSONの読み込み">
        <div>JSONを貼り付けてください</div>
        <InputSingle label="入力JSON" value={input} onChange={setInput} />
        {error && <ErrorMessage>{error}</ErrorMessage>}
      </Box>
      <Box title="フォーマット">
        <IndentRadioMenu onChangeIndent={setIndent} />
      </Box>
      <Box title="整形済みJSON">
        <InputSingle label="整形済みJSON" height="250px" value={output} />
      </Box>
    </Pipeline>
  );
}
