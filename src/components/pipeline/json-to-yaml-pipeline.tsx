"use client"
import { useState } from "react";
import InputSingle from "../atoms/inputSingle";
import Box from "../organisms/box";
import Pipeline from "./pipeline";
import yaml from 'yaml'
import ErrorMessage from '../atoms/errormessage';

export default function JSONtoYAMLPipeline() {

  const [input, setInput] = useState('');

  let output = "";
  let error = "";
  if (input) {
    try {
      output = yaml.stringify(yaml.parse(input));
    } catch (cause) {
      error = cause instanceof Error ? cause.message : String(cause);
    }
  }

  return (
    <Pipeline>
      <Box title='JSONの読み込み'>
        <div>
          JSONを貼り付けてください<br/>
          YAML混じりのJSONも読み込むことができます。
        </div>
        <InputSingle label="入力JSON" value={input} onChange={setInput} />
        {error && <ErrorMessage>{error}</ErrorMessage>}
      </Box>
      <Box title='YAMLの出力'>
        <InputSingle label="YAMLの出力" height="250px" value={output} />
      </Box>
    </Pipeline>
  );
}