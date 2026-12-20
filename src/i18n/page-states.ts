import type { CoreLocale } from "../lib/locales.ts";

/** Page-level states belong to the same translation contract as tool controls. */
export const pageStateMessages = {
  ja: {
    "page.disabled": "このツールは設定で無効になっています",
    "page.disabledHint": "説明は引き続き読めます。操作するには設定でこのツールを有効にしてください。",
    "page.unknown": "ページが見つかりません",
    "page.unknownHint": "ツール一覧から利用したいツールを選んでください。",
  },
  en: {
    "page.disabled": "This tool is disabled in your settings",
    "page.disabledHint": "You can still read the guide. Enable this tool in Settings to use it.",
    "page.unknown": "Page not found",
    "page.unknownHint": "Choose a tool from the tool collection.",
  },
  "zh-CN": {
    "page.disabled": "此工具已在设置中停用",
    "page.disabledHint": "您仍可阅读说明。请在设置中启用此工具后使用。",
    "page.unknown": "找不到页面",
    "page.unknownHint": "请从工具列表中选择所需的工具。",
  },
  "zh-TW": {
    "page.disabled": "此工具已在設定中停用",
    "page.disabledHint": "您仍可閱讀說明。請在設定中啟用此工具後使用。",
    "page.unknown": "找不到頁面",
    "page.unknownHint": "請從工具清單中選擇所需的工具。",
  },
  ko: {
    "page.disabled": "설정에서 이 도구가 비활성화되어 있습니다",
    "page.disabledHint": "설명은 계속 읽을 수 있습니다. 사용하려면 설정에서 이 도구를 활성화하세요.",
    "page.unknown": "페이지를 찾을 수 없습니다",
    "page.unknownHint": "도구 목록에서 사용할 도구를 선택하세요.",
  },
} satisfies Record<
  CoreLocale,
  {
    "page.disabled": string;
    "page.disabledHint": string;
    "page.unknown": string;
    "page.unknownHint": string;
  }
>;
