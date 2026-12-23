export const isoWeekMessages = {
  "en": {
    "tool.iso-week.name": "ISO week date",
    "tool.iso-week.description": "Convert calendar dates to ISO week dates and back for weekly reports.",
    "tool.iso-week.hint": "Inputs longer than 10 characters are cleared.",
    "week.input": "Calendar or ISO week date",
    "week.error": "Enter a valid date or week date (0001–9999). Not every year has week 53.",
    "week.boundary": "The ISO week-year differs from the calendar year.",
    "week.choose": "Select a day to see its week date.",
    "week.rule": "Weeks start on Monday (1). Week 1 contains the first Thursday of the year.",
    "week.limit": "A dash marks dates outside 0001–9999.",
    "week.enter": "Enter YYYY-MM-DD or YYYY-Www-D.",
    "week.example": "2020-W53-5 is Friday of week 53 of 2020."
  },
  "ja": {
    "tool.iso-week.name": "ISO 週日付",
    "tool.iso-week.description": "週次集計用に、暦日と ISO 週日付を相互変換します。",
    "tool.iso-week.hint": "10文字を超える入力は消去されます。",
    "week.input": "暦日または ISO 週日付",
    "week.error": "実在する日付または週日付を入力してください（0001～9999年）。第53週がない年もあります。",
    "week.boundary": "週が属する年と暦年が異なります。",
    "week.choose": "曜日を選ぶと、その日の週日付を確認できます。",
    "week.rule": "月曜が週の始まり（1）です。年の最初の木曜を含む週が第1週です。",
    "week.limit": "0001～9999年の範囲外は「—」で示します。",
    "week.enter": "YYYY-MM-DD または YYYY-Www-D で入力します。",
    "week.example": "2020-W53-5 は2020年の第53週の金曜日です。"
  },
  "zh-CN": {
    "tool.iso-week.name": "ISO 周日期",
    "tool.iso-week.description": "为周报转换日历日期和 ISO 周日期。",
    "tool.iso-week.hint": "超过 10 个字符会清空输入。",
    "week.input": "日历日期或 ISO 周日期",
    "week.error": "请输入有效日期或周日期（0001–9999 年）。并非每年都有第 53 周。",
    "week.boundary": "ISO 周所属的年份与日历年份不同。",
    "week.choose": "选择一天查看对应的周日期。",
    "week.rule": "周一为第 1 天。第 1 周包含当年第一个星期四。",
    "week.limit": "短横线表示超出 0001–9999 年。",
    "week.enter": "输入 YYYY-MM-DD 或 YYYY-Www-D。",
    "week.example": "2020-W53-5 是 2020 年第 53 周的星期五。"
  },
  "zh-TW": {
    "tool.iso-week.name": "ISO 週日期",
    "tool.iso-week.description": "為週報轉換日曆日期和 ISO 週日期。",
    "tool.iso-week.hint": "超過 10 個字元會清空輸入。",
    "week.input": "日曆日期或 ISO 週日期",
    "week.error": "請輸入有效日期或週日期（0001–9999 年）。有些年份沒有第 53 週。",
    "week.boundary": "ISO 週所屬的年份與日曆年份不同。",
    "week.choose": "選擇一天查看對應的週日期。",
    "week.rule": "週一是第 1 天。第 1 週包含當年第一個星期四。",
    "week.limit": "橫線表示超出 0001–9999 年。",
    "week.enter": "輸入 YYYY-MM-DD 或 YYYY-Www-D。",
    "week.example": "2020-W53-5 是 2020 年第 53 週的星期五。"
  },
  "ko": {
    "tool.iso-week.name": "ISO 주 날짜",
    "tool.iso-week.description": "주간 보고서용 달력 날짜와 ISO 주 날짜를 상호 변환합니다.",
    "tool.iso-week.hint": "10자를 넘으면 입력이 지워집니다.",
    "week.input": "달력 날짜 또는 ISO 주 날짜",
    "week.error": "유효한 날짜 또는 주 날짜를 입력하세요(0001~9999년). 53주가 없는 해도 있습니다.",
    "week.boundary": "ISO 주 연도와 달력 연도가 다릅니다.",
    "week.choose": "요일을 선택해 주 날짜를 확인하세요.",
    "week.rule": "월요일이 첫날(1)입니다. 첫 번째 목요일이 있는 주가 1주입니다.",
    "week.limit": "0001~9999년 범위 밖은 대시로 표시합니다.",
    "week.enter": "YYYY-MM-DD 또는 YYYY-Www-D로 입력하세요.",
    "week.example": "2020-W53-5는 2020년 53주 금요일입니다."
  }
} as const;
