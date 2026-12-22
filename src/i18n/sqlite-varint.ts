export const sqliteVarintMessages = {
  "en": {
    "tool.sqlite-varint.name": "SQLite rowid varint",
    "tool.sqlite-varint.description": "Convert a SQLite rowid to file bytes and back.",
    "tool.sqlite-varint.hint": "One value only. Inputs over 26 characters are cleared.",
    "varint.rowid": "Decimal rowid",
    "varint.hex": "File bytes (hex)",
    "varint.edit": "Edit either field to update the other.",
    "varint.range": "Enter a signed 64-bit integer (max 20 characters).",
    "varint.format": "Enter one minimal SQLite varint (1–9 hex pairs, optional single spaces).",
    "varint.size": "Byte count",
    "varint.ninth": "Negative rowids use nine bytes. All eight bits of the ninth byte carry data.",
    "varint.example": "300 occupies two bytes, 82 2C."
  },
  "ja": {
    "tool.sqlite-varint.name": "SQLite rowid 可変長整数",
    "tool.sqlite-varint.description": "SQLite の rowid とファイル上のバイト列を相互変換します。",
    "tool.sqlite-varint.hint": "値は1件です。26文字を超える入力は消去されます。",
    "varint.rowid": "rowid（10進数）",
    "varint.hex": "ファイル上のバイト列（16進数）",
    "varint.edit": "どちらの欄からでも変換できます。",
    "varint.range": "符号付き64ビット整数を20文字以内で入力してください。",
    "varint.format": "最短形式の SQLite varint を16進数2桁ずつ1～9組入力してください。組の間には半角スペースを1つ使えます。",
    "varint.size": "バイト数",
    "varint.ninth": "負の rowid は9バイトです。9バイト目は8ビットすべてがデータです。",
    "varint.example": "300 は 82 2C の2バイトです。"
  },
  "zh-CN": {
    "tool.sqlite-varint.name": "SQLite rowid 变长整数",
    "tool.sqlite-varint.description": "在 SQLite rowid 和文件字节之间转换。",
    "tool.sqlite-varint.hint": "仅限一个值。输入超过 26 个字符会被清空。",
    "varint.rowid": "十进制 rowid",
    "varint.hex": "文件字节（十六进制）",
    "varint.edit": "编辑任一栏即可更新另一栏。",
    "varint.range": "请输入有符号 64 位整数（最多 20 个字符）。",
    "varint.format": "请输入最短形式的 SQLite varint（1–9 对十六进制数字，可用单个空格分隔）。",
    "varint.size": "字节数",
    "varint.ninth": "负 rowid 占 9 字节，第 9 字节的 8 位都存储数据。",
    "varint.example": "300 占两个字节，即 82 2C。"
  },
  "zh-TW": {
    "tool.sqlite-varint.name": "SQLite rowid 可變長度整數",
    "tool.sqlite-varint.description": "在 SQLite rowid 和檔案位元組之間轉換。",
    "tool.sqlite-varint.hint": "限一個值。超過 26 個字元會清空輸入。",
    "varint.rowid": "十進位 rowid",
    "varint.hex": "檔案位元組（十六進位）",
    "varint.edit": "編輯任一欄即可更新另一欄。",
    "varint.range": "請輸入帶正負號的 64 位元整數（最多 20 個字元）。",
    "varint.format": "請輸入最短形式的 SQLite varint（1–9 對十六進位數字，可用單一空格分隔）。",
    "varint.size": "位元組數",
    "varint.ninth": "負的 rowid 佔 9 個位元組，第 9 個的 8 個位元都儲存資料。",
    "varint.example": "300 佔兩個位元組，即 82 2C。"
  },
  "ko": {
    "tool.sqlite-varint.name": "SQLite rowid 가변 길이 정수",
    "tool.sqlite-varint.description": "SQLite rowid와 파일 바이트를 양방향으로 변환합니다.",
    "tool.sqlite-varint.hint": "값 하나만 입력하세요. 26자를 넘으면 입력이 지워집니다.",
    "varint.rowid": "10진수 rowid",
    "varint.hex": "파일 바이트(16진수)",
    "varint.edit": "한쪽을 수정하면 다른 쪽도 바뀝니다.",
    "varint.range": "부호 있는 64비트 정수를 20자 이내로 입력하세요.",
    "varint.format": "최단 SQLite varint를 입력하세요(16진수 1~9쌍, 한 칸씩 띄워도 됨).",
    "varint.size": "바이트 수",
    "varint.ninth": "음수 rowid는 9바이트입니다. 마지막 바이트의 8비트 모두 데이터입니다.",
    "varint.example": "300은 82 2C로 2바이트입니다."
  }
} as const;
