export const stackingContextMessages = {
  "en": {
    "tool.stacking-context.name": "CSS stacking order",
    "tool.stacking-context.description": "See why a child with z-index 999 can appear behind a sibling of its parent.",
    "tool.stacking-context.hint": "Only these three absolutely positioned boxes are modeled. Ties within a context follow tree order.",
    "stack.tree": "A contains B. C follows A as its sibling.",
    "stack.format": "Enter auto or 1–4 digits with an optional minus sign.",
    "stack.order": "Back to front",
    "stack.free": "With A set to auto, B competes directly with C. A itself sits at level 0.",
    "stack.group": "A creates a stacking context. A and B move together relative to C. B paints over A’s background.",
    "stack.toggle": "Switch A between 0 and auto and compare the overlap.",
    "stack.example": "C is on top. Changing A to auto brings B to the front."
  },
  "ja": {
    "tool.stacking-context.name": "CSS の重なり順",
    "tool.stacking-context.description": "z-index が 999 の子要素が親の隣の要素より後ろに隠れる理由を確認できます。",
    "tool.stacking-context.hint": "絶対配置の3要素だけを扱います。同じコンテキストで同順位ならツリー順に描画します。",
    "stack.tree": "A の子が B です。A と同じ階層で、その後に C があります。",
    "stack.format": "auto または半角数字1〜4桁を入力します。先頭にマイナス記号を付けられます。",
    "stack.order": "奥から手前へ",
    "stack.free": "A が auto なら B と C を直接比較します。A 自身の順位は 0 です。",
    "stack.group": "A が重ね合わせコンテキストを作るため、A と B は一組で C と比較されます。B は A の背景より手前です。",
    "stack.toggle": "A を 0 と auto で切り替えて重なりを見比べます。",
    "stack.example": "最前面は C です。A を auto にすると B が最前面になります。"
  },
  "zh-CN": {
    "tool.stacking-context.name": "CSS 层叠顺序",
    "tool.stacking-context.description": "了解 z-index 为 999 的子元素为何仍会被父元素的兄弟元素遮挡。",
    "tool.stacking-context.hint": "仅演示这三个绝对定位的元素。同一上下文中层级相同时按树顺序绘制。",
    "stack.tree": "A 包含 B。C 与 A 同级，在 A 之后。",
    "stack.format": "输入 auto 或 1 至 4 位半角数字，可带负号。",
    "stack.order": "从后到前",
    "stack.free": "A 为 auto 时，B 直接与 C 比较。A 自身的层级为 0。",
    "stack.group": "A 创建层叠上下文。A 和 B 作为整体与 C 比较。B 在 A 的背景之上。",
    "stack.toggle": "将 A 在 0 和 auto 之间切换，比较重叠部分。",
    "stack.example": "C 在最前。将 A 改为 auto 后，B 在最前。"
  },
  "zh-TW": {
    "tool.stacking-context.name": "CSS 堆疊順序",
    "tool.stacking-context.description": "了解 z-index 為 999 的子元素為何仍會被父元素的兄弟元素遮住。",
    "tool.stacking-context.hint": "僅示範這三個絕對定位元素。同一環境中層級相同時依樹狀順序繪製。",
    "stack.tree": "A 包含 B。C 與 A 同層，排在 A 之後。",
    "stack.format": "輸入 auto 或 1 至 4 位半形數字，可加負號。",
    "stack.order": "由後至前",
    "stack.free": "A 為 auto 時，B 直接與 C 比較。A 本身的層級為 0。",
    "stack.group": "A 建立堆疊環境。A 和 B 視為一組與 C 比較。B 在 A 的背景之上。",
    "stack.toggle": "將 A 在 0 和 auto 之間切換，比較重疊部分。",
    "stack.example": "C 在最前方。將 A 改為 auto 後，B 在最前方。"
  },
  "ko": {
    "tool.stacking-context.name": "CSS 쌓임 순서",
    "tool.stacking-context.description": "z-index가 999인 자식이 부모의 형제 요소 뒤에 가려지는 이유를 확인하세요.",
    "tool.stacking-context.hint": "절대 위치 요소 세 개만 다룹니다. 같은 맥락에서 순위가 같으면 트리 순서로 그립니다.",
    "stack.tree": "B는 A의 자식이고 C는 A 다음에 오는 형제입니다.",
    "stack.format": "auto 또는 한 자리에서 네 자리까지의 숫자를 입력하세요. 앞에 음수 부호를 붙일 수 있습니다.",
    "stack.order": "뒤에서 앞으로",
    "stack.free": "A가 auto이면 B와 C를 직접 비교합니다. A 자체는 0단계입니다.",
    "stack.group": "A가 쌓임 맥락을 만듭니다. A와 B는 한 묶음으로 C와 비교됩니다. B는 A의 배경 위에 그려집니다.",
    "stack.toggle": "A를 0과 auto 사이에서 전환해 겹침을 비교하세요.",
    "stack.example": "C가 맨 앞입니다. A를 auto로 바꾸면 B가 맨 앞으로 옵니다."
  }
} as const;
