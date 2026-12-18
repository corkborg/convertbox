"use client"
import { useState } from "react";
import InputSingle from "../atoms/inputSingle";
import Box from "../organisms/box";
import Pipeline from "./pipeline";
import yaml from 'yaml'
import ErrorMessage from '../atoms/errormessage';
import IndentRadioMenu from "../molecules/indent-radiomenu";


export default function YAMLtoJSONPipeline() {

  const [input, setInput] = useState("");

  const [indent, setIndent] = useState('  ');

  let output = "";
  let error = "";
  if (input) {
    try {
      output = JSON.stringify(yaml.parse(input), null, indent);
    } catch (cause) {
      error = cause instanceof Error ? cause.message : String(cause);
    }
  }

  return (
    <Pipeline>
      <Box title='YAMLの読み込み'>
        <div>YAMLを貼り付けてください</div>
        <InputSingle label="入力YAML" value={input} onChange={setInput} />
        {error && <ErrorMessage>{error}</ErrorMessage>}
      </Box>
      <Box title="フォーマット">
        <IndentRadioMenu
          onChangeIndent={setIndent}></IndentRadioMenu>
      </Box>
      <Box title='JSONの出力'>
        <InputSingle label="JSONの出力" height="250px" value={output} />
      </Box>
    </Pipeline>
  );
}