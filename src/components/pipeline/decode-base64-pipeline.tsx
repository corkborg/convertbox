"use client"
import Box from "../organisms/box";
import Pipeline from "./pipeline";
import { MultilineInput } from "../atoms/inputMulti";
import { TableView } from "../molecules/tableview";
import { decodeBase64 } from '@/utils/base64'
import useStateRev from "@/utils/useStateRevision";

export default function DecodeBase64Pipeline() {

  const [inputs, setInputs, inputRevision] = useStateRev<string[]>([])

  const records = inputs.map(input => {
    try {
      return [decodeBase64(input)]
    } catch(e) {
      if(e instanceof Error) {
        return[`(ERROR) ${e.message}`]
      }
      return [`(ERROR)`]
    }
  })

  return (
    <Pipeline>
      <Box title="Base64文字列">
        <div>Base64文字列を入力してください</div>
        <MultilineInput label="Base64文字列" onChange={setInputs}></MultilineInput>
      </Box>
      <Box title="デコード結果">
        <TableView records={records} revision={inputRevision}></TableView>
      </Box>
    </Pipeline>
  );
}