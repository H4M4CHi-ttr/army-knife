# A1 範囲から GridRange へ

表計算の範囲を指定して API 用の JSON を組み立てるときに、開始位置と終端を確認します。
ホームで「GridRange」を検索し、単一セル（例 `$A$1`）または左上から右下への長方形（例 `B2:D5`）を入力します。

[A1 形式](https://developers.google.com/workspace/sheets/api/guides/concepts#cell) は両端のセルを含みます。
[GridRange](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/other#GridRange) は0始まりで終端を含みません。
`B2:D5` の行は [1, 5)、列は [1, 4) で、4行 × 3列の12セルです。
コピーする JSON は4つのインデックスのみです。利用先の sheetId を追加し、実際のシートの行数と列数を確認してください。

- 入力上限は [Excel のワークシート](https://support.microsoft.com/en-us/excel/excel-specifications-and-limits) と同じ1,048,576行、16,384列（XFD）です。全体のセル数も整数として正確に計算でき、各セルの展開は行いません。
- 半角英字は大小を区別せず、列と行の前の `$` は位置に影響しません。25文字を超えると欄を空にします。
- シート名、空白、行番号の先頭のゼロ、行全体・列全体、複数範囲、逆順は対象外です。無効な入力では結果とコピー操作を隠します。
- ファイルやシートを開いたり、API を呼び出したりする処理はありません。
