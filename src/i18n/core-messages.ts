import { objectFitMessages } from "./object-fit.ts";
import { sqliteVarintMessages } from "./sqlite-varint.ts";
import { isoWeekMessages } from "./iso-week.ts";
import { a1RangeMessages } from "./a1-range.ts";
import { cssWidthMessages } from "./css-width.ts";
import { stackingContextMessages } from "./stacking-context.ts";
import { dnsSerialMessages } from "./dns-serial.ts";
import { pgNumericMessages } from "./pg-numeric.ts";
import { frameTimecodeMessages } from "./frame-timecode.ts";
import { csvKeyDiffMessages } from "./csv-key-diff.ts";
import { binaryHexMessages } from "./binary-hex.ts";
import { gitignoreMessages } from "./gitignore.ts";
import { cidrAggregateMessages } from "./cidr-aggregate.ts";
import { gitStatusMessages } from "./git-status.ts";
import { gitBranchMessages } from "./git-branch.ts";
import { hreflangMessages } from "./hreflang.ts";
import { iCalendarMessages } from "./icalendar.ts";
import { redisSlotsMessages } from "./redis-slots.ts";
import { websocketAcceptMessages } from "./websocket-accept.ts";
import { pgTextArrayMessages } from "./pg-text-array.ts";
import { httpVaryMessages } from "./http-vary.ts";
import { cssGridPlacementMessages } from "./css-grid-placement.ts";
import { svgViewBoxMessages } from "./svg-viewbox.ts";
import { cssSelectorMessages } from "./css-selector.ts";
import { svgPathMessages } from "./svg-path.ts";
import { cssFontWeightMessages } from "./css-font-weight.ts";
import { contentRangeMessages } from "./content-range.ts";
import { dnsTxtMessages } from "./dns-txt.ts";
import { pgIdentifierMessages } from "./pg-identifier.ts";
import { mcpToolsListMessages } from "./mcp-tools-list.ts";
import { pgBindMessages } from "./pg-bind.ts";
import { lspPositionMessages } from "./lsp-position.ts";
import { gitMailmapMessages } from "./git-mailmap.ts";
import { webVttMessages } from "./webvtt.ts";
import { pgSequenceMessages } from "./pg-sequence.ts";
import { pgLsnMessages } from "./pg-lsn.ts";
import { forwardedMessages } from "./forwarded.ts";
import { acceptMessages } from "./http-accept.ts";
import { chromeTraceMessages } from "./chrome-trace.ts";
import { jsonPatchMessages } from "./json-patch.ts";
import { mergePatchMessages } from "./json-merge-patch.ts";
import { etagMessages } from "./etag.ts";
import { traceContextMessages } from "./trace-context.ts";
import { httpLinkMessages } from "./http-link.ts";
import { hstsMessages } from "./hsts.ts";
import { imageReferenceMessages } from "./image-reference.ts";
import { retryAfterMessages } from "./retry-after.ts";
import { idnMessages } from "./idn.ts";
import { jwkMessages } from "./jwk.ts";
import { httpRangeMessages } from "./http-range.ts";
import { patchMessages } from "./git-patch.ts";
import { en } from "./en.ts";
import { ja } from "./ja.ts";
import { zhCN } from "./zh-CN.ts";
import { zhTW } from "./zh-TW.ts";
import { ko } from "./ko.ts";
import { toolMessagesEn, toolMessagesJa } from "../lib/tools/ui-messages.ts";
import { toolZhCN } from "./tool-zh-CN.ts";
import { toolZhTW } from "./tool-zh-TW.ts";
import { toolKo } from "./tool-ko.ts";
import { executionMessages } from "./execution.ts";
import { harMessages } from "./har.ts";
import { expansionMessages } from "./expansion.ts";
import { shortcutMessages } from "./shortcuts.ts";
import { chmodMessages } from "./chmod.ts";
import { base64Messages } from "./base64.ts";
import { fiveToolMessages } from "./five-tools.ts";
import { utilityMessages } from "./utility.ts";
import { inspectorMessages } from "./inspectors.ts";
import { fileHttpInspectorMessages } from "./file-http-inspectors.ts";
import { designToolMessages } from "./design-tool-messages.ts";
import { designLabels } from "./design-labels.ts";
import { quickMessages } from "./quick.ts";
import { htmlAccessibilityMessages } from "./html-accessibility.ts";
import { backlogMessages } from "./backlog.ts";

import { pkceMessages } from "./pkce.ts";
import { cacheStatusMessages } from "./cache-status.ts";
import { gitBlobMessages } from "./git-blob.ts";
import { cacheAgeMessages } from "./cache-age.ts";
import { serverTimingMessages } from "./server-timing.ts";
import { dispositionMessages } from "./content-disposition.ts";
import { cacheControlMessages } from "./cache-control.ts";
import { corsMessages } from "./cors.ts";
import { searchMessages } from "./search.ts";
import { pageStateMessages } from "./page-states.ts";

export const coreMessages = {
  en: {
    ...objectFitMessages.en,
    ...sqliteVarintMessages.en,
    ...isoWeekMessages.en,
    ...a1RangeMessages.en,
    ...cssWidthMessages.en,
    ...stackingContextMessages.en,
    ...dnsSerialMessages.en,
    ...pgNumericMessages.en,
    ...frameTimecodeMessages.en,
    ...cidrAggregateMessages["en"],
    ...gitStatusMessages["en"],
    ...gitBranchMessages["en"],
    ...csvKeyDiffMessages["en"],
    ...binaryHexMessages["en"],
    ...gitignoreMessages["en"],
    ...hreflangMessages["en"],
    ...iCalendarMessages["en"],
    ...redisSlotsMessages["en"],
    ...websocketAcceptMessages.en,
    ...pgTextArrayMessages.en,
    ...contentRangeMessages.en,
    ...httpVaryMessages.en,
    ...cssGridPlacementMessages.en,
    ...svgViewBoxMessages.en,
    ...cssSelectorMessages.en,
    ...svgPathMessages.en,
    ...cssFontWeightMessages.en,
    ...dnsTxtMessages.en,
    ...pgIdentifierMessages.en,
    ...mcpToolsListMessages.en,
    ...pgBindMessages.en,
    ...lspPositionMessages.en,
    ...gitMailmapMessages.en,
    ...webVttMessages.en,
    ...pgSequenceMessages.en,
    ...pgLsnMessages.en,
    ...chromeTraceMessages.en,
    ...jsonPatchMessages.en,
    ...mergePatchMessages.en,
    ...forwardedMessages.en,
    ...hstsMessages.en,
    ...acceptMessages.en,
    ...httpLinkMessages.en,
    ...imageReferenceMessages.en,
    ...traceContextMessages.en,
    ...etagMessages.en,
    ...retryAfterMessages.en,
    ...jwkMessages.en,
    ...idnMessages["en"],
    ...httpRangeMessages["en"],
    ...patchMessages["en"],
    ...dispositionMessages.en,
    ...cacheStatusMessages.en,
    ...gitBlobMessages.en,
    ...cacheAgeMessages.en,
    ...serverTimingMessages.en,
    ...cacheControlMessages.en,
    ...pkceMessages["en"],
    ...corsMessages["en"],
    ...en,
    ...executionMessages.en,
    ...harMessages.en,
    ...expansionMessages.en,
    ...shortcutMessages.en,
    ...chmodMessages.en,
    ...base64Messages.en,
    ...fiveToolMessages.en,
    ...utilityMessages.en,
    ...inspectorMessages.en,
    ...fileHttpInspectorMessages.en,
    ...designToolMessages.en,
    ...designLabels.en,
    ...quickMessages["en"],
    ...htmlAccessibilityMessages.en,
    ...backlogMessages["en"],
    ...searchMessages.en,
    ...pageStateMessages.en,
    ...toolMessagesEn,
    "contrast.largeHint":
      "Large text means at least 18 pt (24 CSS px), or 14 pt (about 18.7 CSS px) when bold. Pass/fail uses the unrounded ratio.",
  },
  ja: {
    ...objectFitMessages.ja,
    ...sqliteVarintMessages.ja,
    ...isoWeekMessages.ja,
    ...a1RangeMessages.ja,
    ...cssWidthMessages.ja,
    ...stackingContextMessages.ja,
    ...dnsSerialMessages.ja,
    ...pgNumericMessages.ja,
    ...frameTimecodeMessages.ja,
    ...cidrAggregateMessages["ja"],
    ...gitStatusMessages["ja"],
    ...gitBranchMessages["ja"],
    ...csvKeyDiffMessages["ja"],
    ...binaryHexMessages["ja"],
    ...gitignoreMessages["ja"],
    ...hreflangMessages["ja"],
    ...iCalendarMessages["ja"],
    ...redisSlotsMessages["ja"],
    ...websocketAcceptMessages.ja,
    ...pgTextArrayMessages.ja,
    ...contentRangeMessages.ja,
    ...httpVaryMessages.ja,
    ...cssGridPlacementMessages.ja,
    ...svgViewBoxMessages.ja,
    ...cssSelectorMessages.ja,
    ...svgPathMessages.ja,
    ...cssFontWeightMessages.ja,
    ...dnsTxtMessages.ja,
    ...pgIdentifierMessages.ja,
    ...mcpToolsListMessages.ja,
    ...pgBindMessages.ja,
    ...lspPositionMessages.ja,
    ...gitMailmapMessages.ja,
    ...webVttMessages.ja,
    ...pgSequenceMessages.ja,
    ...pgLsnMessages.ja,
    ...chromeTraceMessages.ja,
    ...jsonPatchMessages.ja,
    ...mergePatchMessages.ja,
    ...forwardedMessages.ja,
    ...hstsMessages.ja,
    ...acceptMessages.ja,
    ...httpLinkMessages.ja,
    ...imageReferenceMessages.ja,
    ...traceContextMessages.ja,
    ...etagMessages.ja,
    ...retryAfterMessages.ja,
    ...jwkMessages.ja,
    ...idnMessages["ja"],
    ...httpRangeMessages["ja"],
    ...patchMessages["ja"],
    ...dispositionMessages.ja,
    ...cacheStatusMessages.ja,
    ...gitBlobMessages.ja,
    ...cacheAgeMessages.ja,
    ...serverTimingMessages.ja,
    ...cacheControlMessages.ja,
    ...pkceMessages["ja"],
    ...corsMessages["ja"],
    ...ja,
    ...executionMessages.ja,
    ...harMessages.ja,
    ...expansionMessages.ja,
    ...shortcutMessages.ja,
    ...chmodMessages.ja,
    ...base64Messages.ja,
    ...fiveToolMessages.ja,
    ...utilityMessages.ja,
    ...inspectorMessages.ja,
    ...fileHttpInspectorMessages.ja,
    ...designToolMessages.ja,
    ...designLabels.ja,
    ...quickMessages["ja"],
    ...htmlAccessibilityMessages.ja,
    ...backlogMessages["ja"],
    ...searchMessages.ja,
    ...pageStateMessages.ja,
    ...toolMessagesJa,
    "contrast.largeHint":
      "大きな文字は18 pt（24 CSS px）以上、太字では14 pt（約18.7 CSS px）以上です。達成判定には丸める前の比率を使います。",
  },
  "zh-CN": {
    ...objectFitMessages["zh-CN"],
    ...sqliteVarintMessages["zh-CN"],
    ...isoWeekMessages["zh-CN"],
    ...a1RangeMessages["zh-CN"],
    ...cssWidthMessages["zh-CN"],
    ...stackingContextMessages["zh-CN"],
    ...dnsSerialMessages["zh-CN"],
    ...pgNumericMessages["zh-CN"],
    ...frameTimecodeMessages["zh-CN"],
    ...cidrAggregateMessages["zh-CN"],
    ...gitStatusMessages["zh-CN"],
    ...gitBranchMessages["zh-CN"],
    ...csvKeyDiffMessages["zh-CN"],
    ...binaryHexMessages["zh-CN"],
    ...gitignoreMessages["zh-CN"],
    ...hreflangMessages["zh-CN"],
    ...iCalendarMessages["zh-CN"],
    ...redisSlotsMessages["zh-CN"],
    ...websocketAcceptMessages["zh-CN"],
    ...pgTextArrayMessages["zh-CN"],
    ...contentRangeMessages["zh-CN"],
    ...httpVaryMessages["zh-CN"],
    ...cssGridPlacementMessages["zh-CN"],
    ...svgViewBoxMessages["zh-CN"],
    ...cssSelectorMessages["zh-CN"],
    ...svgPathMessages["zh-CN"],
    ...cssFontWeightMessages["zh-CN"],
    ...dnsTxtMessages["zh-CN"],
    ...pgIdentifierMessages["zh-CN"],
    ...mcpToolsListMessages["zh-CN"],
    ...pgBindMessages["zh-CN"],
    ...lspPositionMessages["zh-CN"],
    ...gitMailmapMessages["zh-CN"],
    ...webVttMessages["zh-CN"],
    ...pgSequenceMessages["zh-CN"],
    ...pgLsnMessages["zh-CN"],
    ...chromeTraceMessages["zh-CN"],
    ...jsonPatchMessages["zh-CN"],
    ...mergePatchMessages["zh-CN"],
    ...forwardedMessages["zh-CN"],
    ...hstsMessages["zh-CN"],
    ...acceptMessages["zh-CN"],
    ...httpLinkMessages["zh-CN"],
    ...imageReferenceMessages["zh-CN"],
    ...traceContextMessages["zh-CN"],
    ...etagMessages["zh-CN"],
    ...retryAfterMessages["zh-CN"],
    ...jwkMessages["zh-CN"],
    ...idnMessages["zh-CN"],
    ...httpRangeMessages["zh-CN"],
    ...patchMessages["zh-CN"],
    ...dispositionMessages["zh-CN"],
    ...cacheStatusMessages["zh-CN"],
    ...gitBlobMessages["zh-CN"],
    ...cacheAgeMessages["zh-CN"],
    ...serverTimingMessages["zh-CN"],
    ...cacheControlMessages["zh-CN"],
    ...pkceMessages["zh-CN"],
    ...corsMessages["zh-CN"],
    ...zhCN,
    ...executionMessages["zh-CN"],
    ...harMessages["zh-CN"],
    ...expansionMessages["zh-CN"],
    ...shortcutMessages["zh-CN"],
    ...chmodMessages["zh-CN"],
    ...base64Messages["zh-CN"],
    ...fiveToolMessages["zh-CN"],
    ...utilityMessages["zh-CN"],
    ...inspectorMessages["zh-CN"],
    ...fileHttpInspectorMessages["zh-CN"],
    ...designToolMessages["zh-CN"],
    ...designLabels["zh-CN"],
    ...quickMessages["zh-CN"],
    ...htmlAccessibilityMessages["zh-CN"],
    ...backlogMessages["zh-CN"],
    ...searchMessages["zh-CN"],
    ...pageStateMessages["zh-CN"],
    ...toolZhCN,
    "contrast.largeHint":
      "大号文字指至少 18 pt（24 CSS px），粗体至少 14 pt（约 18.7 CSS px）。判定使用未经四舍五入的比值。",
  },
  "zh-TW": {
    ...objectFitMessages["zh-TW"],
    ...sqliteVarintMessages["zh-TW"],
    ...isoWeekMessages["zh-TW"],
    ...a1RangeMessages["zh-TW"],
    ...cssWidthMessages["zh-TW"],
    ...stackingContextMessages["zh-TW"],
    ...dnsSerialMessages["zh-TW"],
    ...pgNumericMessages["zh-TW"],
    ...frameTimecodeMessages["zh-TW"],
    ...cidrAggregateMessages["zh-TW"],
    ...gitStatusMessages["zh-TW"],
    ...gitBranchMessages["zh-TW"],
    ...csvKeyDiffMessages["zh-TW"],
    ...binaryHexMessages["zh-TW"],
    ...gitignoreMessages["zh-TW"],
    ...hreflangMessages["zh-TW"],
    ...iCalendarMessages["zh-TW"],
    ...redisSlotsMessages["zh-TW"],
    ...websocketAcceptMessages["zh-TW"],
    ...pgTextArrayMessages["zh-TW"],
    ...contentRangeMessages["zh-TW"],
    ...httpVaryMessages["zh-TW"],
    ...cssGridPlacementMessages["zh-TW"],
    ...svgViewBoxMessages["zh-TW"],
    ...cssSelectorMessages["zh-TW"],
    ...svgPathMessages["zh-TW"],
    ...cssFontWeightMessages["zh-TW"],
    ...dnsTxtMessages["zh-TW"],
    ...pgIdentifierMessages["zh-TW"],
    ...mcpToolsListMessages["zh-TW"],
    ...pgBindMessages["zh-TW"],
    ...lspPositionMessages["zh-TW"],
    ...gitMailmapMessages["zh-TW"],
    ...webVttMessages["zh-TW"],
    ...pgSequenceMessages["zh-TW"],
    ...pgLsnMessages["zh-TW"],
    ...chromeTraceMessages["zh-TW"],
    ...jsonPatchMessages["zh-TW"],
    ...mergePatchMessages["zh-TW"],
    ...forwardedMessages["zh-TW"],
    ...hstsMessages["zh-TW"],
    ...acceptMessages["zh-TW"],
    ...httpLinkMessages["zh-TW"],
    ...imageReferenceMessages["zh-TW"],
    ...traceContextMessages["zh-TW"],
    ...etagMessages["zh-TW"],
    ...retryAfterMessages["zh-TW"],
    ...jwkMessages["zh-TW"],
    ...idnMessages["zh-TW"],
    ...httpRangeMessages["zh-TW"],
    ...patchMessages["zh-TW"],
    ...dispositionMessages["zh-TW"],
    ...cacheStatusMessages["zh-TW"],
    ...gitBlobMessages["zh-TW"],
    ...cacheAgeMessages["zh-TW"],
    ...serverTimingMessages["zh-TW"],
    ...cacheControlMessages["zh-TW"],
    ...pkceMessages["zh-TW"],
    ...corsMessages["zh-TW"],
    ...zhTW,
    ...executionMessages["zh-TW"],
    ...harMessages["zh-TW"],
    ...expansionMessages["zh-TW"],
    ...shortcutMessages["zh-TW"],
    ...chmodMessages["zh-TW"],
    ...base64Messages["zh-TW"],
    ...fiveToolMessages["zh-TW"],
    ...utilityMessages["zh-TW"],
    ...inspectorMessages["zh-TW"],
    ...fileHttpInspectorMessages["zh-TW"],
    ...designToolMessages["zh-TW"],
    ...designLabels["zh-TW"],
    ...quickMessages["zh-TW"],
    ...htmlAccessibilityMessages["zh-TW"],
    ...backlogMessages["zh-TW"],
    ...searchMessages["zh-TW"],
    ...pageStateMessages["zh-TW"],
    ...toolZhTW,
    "contrast.largeHint":
      "大字指至少 18 pt（24 CSS px），粗體至少 14 pt（約 18.7 CSS px）。判定使用未經四捨五入的比值。",
  },
  ko: {
    ...objectFitMessages.ko,
    ...sqliteVarintMessages.ko,
    ...isoWeekMessages.ko,
    ...a1RangeMessages.ko,
    ...cssWidthMessages.ko,
    ...stackingContextMessages.ko,
    ...dnsSerialMessages.ko,
    ...pgNumericMessages.ko,
    ...frameTimecodeMessages.ko,
    ...cidrAggregateMessages["ko"],
    ...gitStatusMessages["ko"],
    ...gitBranchMessages["ko"],
    ...csvKeyDiffMessages["ko"],
    ...binaryHexMessages["ko"],
    ...gitignoreMessages["ko"],
    ...hreflangMessages["ko"],
    ...iCalendarMessages["ko"],
    ...redisSlotsMessages["ko"],
    ...websocketAcceptMessages.ko,
    ...pgTextArrayMessages.ko,
    ...contentRangeMessages.ko,
    ...httpVaryMessages.ko,
    ...cssGridPlacementMessages.ko,
    ...svgViewBoxMessages.ko,
    ...cssSelectorMessages.ko,
    ...svgPathMessages.ko,
    ...cssFontWeightMessages.ko,
    ...dnsTxtMessages.ko,
    ...pgIdentifierMessages.ko,
    ...mcpToolsListMessages.ko,
    ...pgBindMessages.ko,
    ...lspPositionMessages.ko,
    ...gitMailmapMessages.ko,
    ...webVttMessages.ko,
    ...pgSequenceMessages.ko,
    ...pgLsnMessages.ko,
    ...chromeTraceMessages.ko,
    ...jsonPatchMessages.ko,
    ...mergePatchMessages.ko,
    ...forwardedMessages.ko,
    ...hstsMessages.ko,
    ...acceptMessages.ko,
    ...httpLinkMessages.ko,
    ...imageReferenceMessages.ko,
    ...traceContextMessages.ko,
    ...etagMessages.ko,
    ...retryAfterMessages.ko,
    ...jwkMessages.ko,
    ...idnMessages["ko"],
    ...httpRangeMessages["ko"],
    ...patchMessages["ko"],
    ...dispositionMessages.ko,
    ...cacheStatusMessages.ko,
    ...gitBlobMessages.ko,
    ...cacheAgeMessages.ko,
    ...serverTimingMessages.ko,
    ...cacheControlMessages.ko,
    ...pkceMessages["ko"],
    ...corsMessages["ko"],
    ...ko,
    ...executionMessages.ko,
    ...harMessages.ko,
    ...expansionMessages.ko,
    ...shortcutMessages.ko,
    ...chmodMessages.ko,
    ...base64Messages.ko,
    ...fiveToolMessages.ko,
    ...utilityMessages.ko,
    ...inspectorMessages.ko,
    ...fileHttpInspectorMessages.ko,
    ...designToolMessages.ko,
    ...designLabels.ko,
    ...quickMessages["ko"],
    ...htmlAccessibilityMessages.ko,
    ...backlogMessages["ko"],
    ...searchMessages.ko,
    ...pageStateMessages.ko,
    ...toolKo,
    "contrast.largeHint":
      "큰 텍스트는 18pt(24 CSS px) 이상, 굵은 글씨는 14pt(약 18.7 CSS px) 이상입니다. 판정에는 반올림 전 비율을 사용합니다.",
  },
};
