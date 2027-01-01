export type ToolId =
  | "binary-hex"
  | "gitignore"
  | "csv-key-diff"
  | "hreflang"
  | "lsp-position"
  | "git-mailmap"
  | "frame-timecode"
  | "webvtt"
  | "icalendar"
  | "cidr-aggregate"
  | "git-status"
  | "git-branch"
  | "redis-slots"
  | "websocket-accept"
  | "pg-text-array"
  | "content-range"
  | "http-vary"
  | "css-grid-placement"
  | "svg-viewbox"
  | "css-selector"
  | "svg-path"
  | "css-font-weight"
  | "dns-txt"
  | "mcp-tools-list"
  | "pg-bind"
  | "object-fit"
  | "sqlite-varint"
  | "iso-week"
  | "a1-range"
  | "atlas-bleed"
  | "sprite-grid"
  | "gltf-accessor"
  | "mipmap"
  | "dib-stride"
  | "pcm-offset"
  | "sector-boundary"
  | "cpu-affinity"
  | "css-width"
  | "stacking-context"
  | "dns-serial"
  | "pg-numeric"
  | "pg-sequence"
  | "pg-identifier"
  | "pg-lsn"
  | "forwarded"
  | "http-accept"
  | "chrome-trace"
  | "json-patch"
  | "json-merge-patch"
  | "hsts"
  | "http-link"
  | "trace-context"
  | "image-reference"
  | "retry-after"
  | "etag"
  | "jwk"
  | "idn"
  | "http-range"
  | "git-blob"
  | "git-patch"
  | "content-disposition"
  | "cache-status"
  | "cache-age"
  | "server-timing"
  | "cache-control"
  | "pkce"
  | "cors"
  | "chmod"
  | "csv"
  | "logs"
  | "sets"
  | "cidr"
  | "unicode"
  | "json-diff"
  | "json-format"
  | "contrast"
  | "har"
  | "env"
  | "url"
  | "shortcuts"
  | "explain"
  | "base64"
  | "html-entities"
  | "url-encode"
  | "dummy-text"
  | "css-specificity"
  | "html-accessibility"
  | "fluid-type"
  | "cubic-bezier"
  | "css-gradient"
  | "svg-placeholder"
  | "path-batch"
  | "color-palette"
  | "data-units"
  | "css-units"
  | "radix"
  | "unicode-normalize"
  | "slug"
  | "unicode-escape"
  | "text-stats"
  | "string-literals"
  | "http-reference"
  | "git-conflicts"
  | "color-converter"
  | "timestamp"
  | "jwt"
  | "ids"
  | "password"
  | "og-tags"
  | "sri"
  | "encoding"
  | "magic"
  | "user-agent"
  | "set-cookie"
  | "ndjson"
  | "json-pointer"
  | "csv-insert"
  | "sqlite-plan"
  | "jsonl-logs"
  | "stack-trace"
  | "robots"
  | "sitemap"
  | "iso-duration"
  | "pg-dsn";
export type Category = "data" | "text" | "network" | "design";
export interface ToolDefinition {
  id: ToolId;
  category: Category;
  wasm: boolean;
  devtoys: boolean;
  keywords: string;
  color: "green" | "orange" | "blue" | "purple" | "rose";
}

export const tools: readonly ToolDefinition[] = [
  { id: "binary-hex", category: "data", wasm: false, devtoys: false,
    keywords: "hex dump hexdump binary file viewer bytes offset ASCII UTF-8 byte pattern バイナリ 16進 十六进制 二进制 十六進位 二進位 바이너리 바이트", color: "purple" },
  { id: "gitignore", category: "text", wasm: false, devtoys: false,
    keywords: "gitignore git ignore check-ignore glob wildcard pattern negation matched path 除外 パターン 無視 忽略 排除 萬用字元 무시 패턴", color: "orange" },
  { id: "csv-key-diff", category: "data", wasm: false, devtoys: false,
    keywords: "csv tsv diff compare table database primary composite key export 主キー 複合キー 行差分 主键 主鍵 기본 키", color: "orange" },
  { id: "hreflang", category: "network", wasm: false, devtoys: false,
    keywords: "hreflang html head alternate seo localized pair reciprocal language 多言語 言語 相互 语言 語言 언어 상호", color: "blue" },
  { id: "lsp-position", category: "text", wasm: false, devtoys: false,
    keywords: "lsp language server protocol position character line utf8 utf16 utf32 byte offset column editor diagnostic 言語サーバー 行 列 文字位置 字节 偏移 位移 行號 언어 서버 위치", color: "blue" },
  { id: "git-mailmap", category: "text", wasm: false, devtoys: false,
    keywords: "git .mailmap check-mailmap author committer identity alias email shortlog 作者 コミット メール 名寄せ 別名 邮箱 信箱 作者别名 작성자 별칭 이메일", color: "blue" },
  { id: "frame-timecode", category: "data", wasm: false, devtoys: false,
    keywords: "video frame timecode fps drop frame DF NDF 29.97 59.94 動画 フレーム番号 タイムコード ドロップフレーム 帧号 时码 幀號 時間碼 프레임 타임코드", color: "purple" },
  { id: "webvtt", category: "text", wasm: false, devtoys: false,
    keywords: "webvtt vtt subtitles captions cue timing overlap timestamps 字幕 時刻 キュー 同時表示 重叠 重疊 时间 時間 자막 시간 겹침", color: "purple" },
  { id: "icalendar", category: "data", wasm: false, devtoys: false,
    keywords: "icalendar ics vevent vtimezone calendar schedule rrule recurrence date timezone カレンダー 予定 繰り返し 日历 日曆 行事曆 일정 달력 반복", color: "purple" },
  { id: "cidr-aggregate", category: "network", wasm: false, devtoys: false,
    keywords: "cidr aggregation collapse supernet prefix union deduplicate containment 集約 重複 包含 聚合 彙整 집약", color: "blue" },
  { id: "git-status", category: "text", wasm: false, devtoys: false,
    keywords: "git status porcelain staged unstaged untracked ignored conflicted ステータス ステージ 未追跡 状态 暂存 狀態 暫存 상태 미추적", color: "purple" },
  { id: "git-branch", category: "text", wasm: false, devtoys: false,
    keywords: "git branch ref name check syntax heads release ci ブランチ 名前 構文 分支 名称 檢查 검사 브랜치 이름", color: "orange" },
  { id: "redis-slots", category: "data", wasm: false, devtoys: false,
    keywords: "redis cluster hash slot crc16 xmodem hashtag crossslot key キー 配置 分布 哈希槽 雜湊槽 해시 슬롯", color: "orange" },
  { id: "websocket-accept", category: "network", wasm: false, devtoys: false,
    keywords: "websocket sec-websocket-key sec-websocket-accept handshake sha1 nonce guid base64 ハンドシェイク 照合 接続 握手 交握 핸드셰이크 비교", color: "blue" },
  { id: "pg-text-array", category: "data", wasm: false, devtoys: false,
    keywords: "postgres postgresql text array json codec null quote escape literal 配列 変換 空文字 引用 数组 转换 空字符串 陣列 轉換 空字串 배열 변환 빈문자열", color: "purple" },
  { id: "css-grid-placement", category: "design", wasm: false, devtoys: false,
    keywords: "css grid placement grid-row grid-column explicit implicit tracks span negative line numbers グリッド 配置 暗黙 明示 线号 网格 格線 佈局 그리드 배치", color: "purple" },
  { id: "svg-viewbox", category: "design", wasm: false, devtoys: false,
    keywords: "svg viewbox viewport preserveaspectratio aspect ratio fit meet slice align transform matrix scale translate ビューポート 縦横比 视口 缩放 視埠 縮放 뷰포트 배율", color: "purple" },
  { id: "css-selector", category: "design", wasm: false, devtoys: false,
    keywords: "css selector querySelectorAll HTML fragment matches has descendant セレクター 一致 HTML断片 选择器 匹配 選擇器 選取 선택자 일치", color: "purple" },
  { id: "svg-path", category: "design", wasm: false, devtoys: false,
    keywords: "svg path d commands curve quadratic cubic bezier arc endpoint bounds パス コマンド 円弧 路径 命令 路徑 指令 경로 명령", color: "purple" },
  { id: "css-font-weight", category: "design", wasm: false, devtoys: false,
    keywords: "css font weight typography face variable fallback match 400 500 ウェイト 字重 粗細 굵기", color: "purple" },
  { id: "http-vary", category: "network", wasm: false, devtoys: false,
    keywords: "http vary cache key variant rfc 9111 headers accept encoding language requests キャッシュ 再利用 照合 缓存 快取 캐시 비교", color: "blue" },
  { id: "content-range", category: "network", wasm: false, devtoys: false,
    keywords: "http content range response bytes partial download resume 206 416 offset complete length unknown 応答 区間 全体長 再開 响应 回應 范围 範圍 응답 범위", color: "blue" },
  { id: "dns-txt", category: "network", wasm: false, devtoys: false,
    keywords: "dns txt rdata split restore fragment octet utf8 zone spf dkim verification 分割 復元 断片 拆分 还原 分割 還原 분할 복원", color: "blue" },
  { id: "mcp-tools-list", category: "data", wasm: false, devtoys: false,
    keywords: "mcp model context protocol tools/list jsonrpc snapshot tool list schema required compare ツール一覧 工具列表 工具清單 도구 목록", color: "green" },
  { id: "pg-bind", category: "data", wasm: false, devtoys: false,
    keywords: "postgres postgresql sql bind prepared statement positional placeholder バインド 绑定 繫結 바인드", color: "green" },
  { id: "object-fit", category: "design", wasm: false, devtoys: false,
    keywords: "css object-fit object-position cover contain scale-down fill crop image position 画像 切り抜き 裁剪 圖片 이미지", color: "blue" },
  { id: "sqlite-varint", category: "data", wasm: false, devtoys: false,
    keywords: "sqlite varint rowid btree hex bytes integer 64 bit 可変長整数", color: "blue" },
  { id: "iso-week", category: "data", wasm: false, devtoys: false,
    keywords: "iso week date calendar week-year 8601 週番号 週次 暦日", color: "blue" },
  { id: "a1-range", category: "data", wasm: false, devtoys: false,
    keywords: "a1 gridrange sheets excel spreadsheet index range row column 表計算 セル 範囲", color: "blue" },
  { id: "atlas-bleed", category: "data", wasm: false, devtoys: false,
    keywords: "atlas bleed texture atlas mipmap bleeding bilinear trilinear extrusion extrude アトラス 色にじみ テクスチャ ミップマップ 縁 複製 纹理 渗色 紋理 滲色 텍스처 번짐", color: "blue" },
  { id: "sprite-grid", category: "data", wasm: false, devtoys: false,
    keywords: "sprite sheet spritesheet atlas texture tileset tile crop frame index margin spacing スプライトシート コマ 座標 精灵图 精靈圖 스프라이트", color: "blue" },
  { id: "gltf-accessor", category: "data", wasm: false, devtoys: false,
    keywords: "glTF GLB accessor bufferView byteOffset byteStride packed vertex matrix animation binary layout バッファ 頂点 アクセサ 缓冲 存取 버퍼", color: "blue" },
  { id: "mipmap", category: "data", wasm: false, devtoys: false,
    keywords: "mipmap mip map texture BC1 BC3 DXT1 DXT5 RGBA8 blocks texel glyph atlas text rendering texture memory ミップマップ テクスチャ 容量 紋理 纹理 밉맵", color: "blue" },
  { id: "dib-stride", category: "data", wasm: false, devtoys: false,
    keywords: "DIB stride bitmap BMP bitmapinfoheader row pitch pixel scanline DWORD padding bpp 画像 ビットマップ 行ストライド パディング 位图 點陣圖 비트맵", color: "blue" },
  { id: "pcm-offset", category: "data", wasm: false, devtoys: false,
    keywords: "interleaved PCM byte offset blockAlign audio channel sample packed 24 bit 音声 フレーム チャンネル インターリーブ 音频 取樣 오디오", color: "blue" },
  { id: "sector-boundary", category: "data", wasm: false, devtoys: false,
    keywords: "disk LBA sector boundary alignment offset physical logical 512e 512n 4Kn HDD SSD セクター セクタ 境界 アライメント", color: "blue" },
  { id: "cpu-affinity", category: "data", wasm: false, devtoys: false,
    keywords: "cpu affinity taskset linux mask hex cpuset processor ビットマスク", color: "blue" },
  { id: "css-width", category: "design", wasm: false, devtoys: false,
    keywords: "css width min-width max-width box-sizing content-box border-box padding border 幅 制約 横幅 宽度 寬度 너비", color: "blue" },
  { id: "stacking-context", category: "design", wasm: false, devtoys: false,
    keywords: "css z-index stacking context paint order positioned layers auto 重なり 描画順 层叠 堆疊 쌓임", color: "blue" },
  { id: "dns-serial", category: "network", wasm: false, devtoys: false,
    keywords: "dns soa serial rfc 1982 zone text version wraparound シリアル ゾーン 序列号 序號 일련번호", color: "blue" },
  { id: "pg-numeric", category: "data", wasm: false, devtoys: false,
    keywords: "postgres postgresql numeric decimal precision scale rounding overflow 桁あふれ 精度 丸め スケール 舍入 溢出 捨入 溢位 정밀도 반올림 오버플로", color: "green" },
  { id: "pg-sequence", category: "data", wasm: false, devtoys: false,
    keywords: "pg_sequences sequence headroom exhaustion nextval identity serial increment cycle last_value シーケンス 残量 枯渇 序列 余量 餘量 시퀀스 잔여량", color: "green" },
  { id: "pg-identifier", category: "data", wasm: false, devtoys: false,
    keywords: "postgres postgresql sql schema migration identifier name length truncate collision utf8 63 bytes 識別子 名前 バイト 切り詰め 衝突 标识符 截断 冲突 識別字 截斷 衝突 식별자 자르기 충돌", color: "purple" },
  { id: "pg-lsn", category: "data", wasm: false, devtoys: false,
    keywords: "postgres postgresql wal lsn log sequence number replication recovery segment byte distance データベース 複製 復旧 バイト 距離 复制 複寫 恢复 復原 字节 位元組 복제 복구 바이트 거리", color: "purple" },
  { id: "forwarded", category: "network", wasm: false, devtoys: false,
    keywords: "http forwarded proxy reverse for by host proto header chain record プロキシ 記録 代理 记录 記錄 프록시 기록", color: "blue" },
  { id: "http-accept", category: "network", wasm: false, devtoys: false,
    keywords: "http accept content type media negotiation quality q wildcard 406 preference メディア 交渉 優先 照合 协商 協商 媒体 媒體 협상 미디어", color: "blue" },
  { id: "chrome-trace", category: "data", wasm: false, devtoys: false,
    keywords: "chrome chromium devtools performance profile trace run task renderer main thread long task gzip longtask トレース パフォーマンス 長タスク 跟踪 性能 追蹤 效能 트레이스 성능", color: "purple" },
  { id: "json-patch", category: "data", wasm: false, devtoys: false,
    keywords: "json patch apply preview rfc6902 rfc6901 application/json-patch+json pointer add remove replace move copy test パッチ 適用 操作 补丁 应用 修補 套用 패치 적용", color: "green" },
  { id: "json-merge-patch", category: "data", wasm: false, devtoys: false,
    keywords: "json merge patch rfc7396 application/merge-patch+json null delete array replace マージ パッチ 削除 配列 合并 合併 补丁 修補 병합 패치 삭제 배열", color: "green" },
  { id: "hsts", category: "network", wasm: false, devtoys: false,
    keywords: "http hsts strict transport security header max-age includesubdomains preload https lifetime ヘッダー 有効期間 子ドメイン 标头 子域 標頭 子網域 헤더 하위 도메인", color: "blue" },
  { id: "http-link", category: "network", wasm: false, devtoys: false,
    keywords: "http link header pagination rel next prev last first preload stylesheet anchor パジネーション ページネーション リンク 関係 分页 分頁 链接 連結 페이지 링크", color: "blue" },
  { id: "trace-context", category: "network", wasm: false, devtoys: false,
    keywords: "w3c trace context traceparent tracestate opentelemetry otel distributed tracing sampled span parent id トレース 分散 追跡 链路 追蹤 분산 추적", color: "purple" },
  { id: "image-reference", category: "network", wasm: false, devtoys: false,
    keywords: "docker image container reference registry repository tag digest sha256 sha512 oci pull イメージ 参照 コンテナ 镜像 映像 容器 이미지 참조 컨테이너", color: "blue" },
  { id: "retry-after", category: "network", wasm: false, devtoys: false,
    keywords: "http retry-after delay seconds receipt 429 503 rate limit backoff imf-fixdate utc 再試行 待機 受信 重试 重試 재시도 대기", color: "blue" },
  { id: "etag", category: "network", wasm: false, devtoys: false,
    keywords: "etag if-match if-none-match conditional request 304 412 strong weak cache update 条件付き 強比較 弱比較 条件请求 條件請求 조건부 요청", color: "blue" },
  { id: "jwk", category: "network", wasm: false, devtoys: false,
    keywords: "jwk jwks public key json web key thumbprint rsa ec okp kid rotation sha256 公開鍵 鍵切替 公钥 公開金鑰 공개 키", color: "rose" },
  { id: "ndjson", category: "data", wasm: false, devtoys: false,
    keywords: "jsonl ndjson parser per-line validity json keys line error JSONL JSON行", color: "green" },
  { id: "json-pointer", category: "data", wasm: false, devtoys: false,
    keywords: "json pointer flatten restore rfc6901 escape unescape structure JSONフラット化 逆変換", color: "purple" },
  { id: "csv-insert", category: "data", wasm: false, devtoys: false,
    keywords: "csv to sql insert generator postgres mysql sqlite quote escaping CSV SQL生成", color: "orange" },
  { id: "sqlite-plan", category: "data", wasm: false, devtoys: false,
    keywords: "sqlite explain query plan scan search index virtual machine SQL 実行計画", color: "blue" },
  { id: "jsonl-logs", category: "data", wasm: false, devtoys: false,
    keywords: "json structured log aggregate level service requestId traceId timeline ログ解析", color: "orange" },
  { id: "stack-trace", category: "text", wasm: false, devtoys: false,
    keywords: "stack trace javascript python java dotnet group frames fingerprint スタックトレース", color: "rose" },
  { id: "robots", category: "network", wasm: false, devtoys: false,
    keywords: "robots txt user agent allow disallow crawl rules robots.txt クローラー", color: "blue" },
  { id: "sitemap", category: "network", wasm: false, devtoys: false,
    keywords: "sitemap xml urlset sitemapindex lastmod duplicate site XML サイトマップ", color: "green" },
  { id: "iso-duration", category: "data", wasm: false, devtoys: false,
    keywords: "iso8601 duration P1M months days calendar utc time period 期間", color: "purple" },
  { id: "pg-dsn", category: "network", wasm: false, devtoys: false,
    keywords: "postgresql postgres connection string dsn sslmode hostname password masked 接続文字列", color: "blue" },

  { id: "idn", category: "network", wasm: false, devtoys: false, keywords: "idn punycode domain hostname unicode ascii xn-- internationalized homoglyph ドメイン 国際化 域名 網域 도메인", color: "purple" },
  { id: "http-range", category: "network", wasm: false, devtoys: false,
    keywords: "http range bytes content-range partial download resume suffix overlap バイト 範囲 再開 下载 位元組 범위 다운로드", color: "blue" },
  { id: "git-blob", category: "text", wasm: false, devtoys: false,
    keywords: "git blob object id oid hash-object sha1 sha256 raw binary ファイル オブジェクト 对象 物件 객체", color: "orange" },
  { id: "git-patch", category: "text", wasm: false, devtoys: false,
    keywords: "git patch unified diff hunk rename added deleted inspect 差分 パッチ 変更 追加 削除 补丁 修補 패치 변경", color: "orange" },
  {
    id: "content-disposition", category: "network", wasm: false, devtoys: false,
    keywords: "http content-disposition attachment inline filename filename* download utf8 header ファイル名 ダウンロード 保存名 文件名 檔名 파일명 다운로드",
    color: "purple",
  },
  { id: "cache-status", category: "network", wasm: false, devtoys: false,
    keywords: "http cache-status cache hit miss ttl freshness origin cdn response header キャッシュ 缓存 快取 캐시", color: "blue" },
  { id: "cache-age", category: "network", wasm: false, devtoys: false,
    keywords: "http cache age date current_age apparent_age resident time rfc 9111 経過時間 缓存年龄 快取存續 캐시 경과 시간", color: "blue" },
  {
    id: "server-timing", category: "network", wasm: false, devtoys: false,
    keywords: "http server-timing duration performance metrics header response latency 計測 応答 時間 性能 服务器 伺服器 시간 성능",
    color: "blue",
  },
  {
    id: "cache-control", category: "network", wasm: false, devtoys: false,
    keywords: "http response cache-control max-age s-maxage no-cache no-store private public immutable stale cache header キャッシュ 応答 鲜度 缓存 快取 캐시 응답",
    color: "orange",
  },
  {
    id: "pkce", category: "network", wasm: false, devtoys: false,
    keywords: "oauth pkce s256 sha256 verifier challenge state authorization 認可 検証子 授权 授權 인가 검증자",
    color: "rose",
  },
  {
    id: "cors", category: "network", wasm: false, devtoys: false,
    keywords: "cors origin preflight access-control allow credentials options http response クロスオリジン プリフライト 跨源 跨來源 사전 요청",
    color: "blue",
  },
  {
    id: "sri", category: "network", wasm: false, devtoys: true,
    keywords: "sri subresource integrity sha256 sha384 sha512 cryptographic hash checksum script link リソース 改ざん 完全性 哈希 完整性 무결성",
    color: "rose",
  },
  {
    id: "encoding", category: "data", wasm: false, devtoys: true,
    keywords: "file bom utf8 utf16le utf16be crlf lf cr newline line endings encoding 文字コード 改行 编码 字符集 인코딩",
    color: "blue",
  },
  {
    id: "magic", category: "data", wasm: false, devtoys: false,
    keywords: "magic bytes signature file binary mime filetype png pdf gif jpg zip hex signature マジック バイト 署名 格式 시그니처",
    color: "orange",
  },
  {
    id: "user-agent", category: "network", wasm: false, devtoys: false,
    keywords: "user agent browser os device client hints chrome firefox safari bot crawler ユーザーエージェント ブラウザ 浏览器 사용자인증",
    color: "purple",
  },
  {
    id: "set-cookie", category: "network", wasm: false, devtoys: false,
    keywords: "set-cookie cookie samesite httponly secure partitioned prefix expires web http クッキー セキュリティ 属性 安全 쿠키",
    color: "green",
  },
  {
    id: "html-entities", category: "text", wasm: false, devtoys: true,
    keywords: "html entities escape unescape unicode markup エンティティ エスケープ デコード 转义 實體 이스케이프",
    color: "rose",
  },
  {
    id: "url-encode", category: "network", wasm: false, devtoys: true,
    keywords: "url percent encode decode uri component form path percent-encoding URL 文字列 エンコード 转码 編碼 퍼센트",
    color: "blue",
  },
  {
    id: "dummy-text", category: "text", wasm: false, devtoys: true,
    keywords: "lorem ipsum dummy placeholder text generate seed paragraphs words ダミーテキスト 文章 生成 占位文本 더미 텍스트",
    color: "purple",
  },
  {
    id: "css-specificity", category: "design", wasm: false, devtoys: true,
    keywords: "css specificity selectors pseudo :is :has :not :where セレクター 詳細度 选择器 特異性 특이성",
    color: "orange",
  },
  {
    id: "html-accessibility", category: "design", wasm: false, devtoys: false,
    keywords: "html accessibility a11y audit alt label aria-labelledby heading duplicate id iframe title accessible name アクセシビリティ 検査 无障碍 無障礙 접근성",
    color: "green",
  },
  {
    id: "fluid-type", category: "design", wasm: false, devtoys: true,
    keywords: "css clamp fluid typography responsive vw rem font size フォント レスポンシブ 流体字体 유동 글꼴",
    color: "green",
  },
  {
    id: "base64",
    category: "text",
    wasm: false,
    devtoys: true,
    keywords: "base64 base64url rfc4648 encode decode utf-8 text encoding バイナリ 変換 エンコード デコード 编码 解码 編碼 解碼 인코딩 디코딩",
    color: "purple",
  },
  {
    id: "chmod",
    category: "data",
    wasm: false,
    devtoys: false,
    keywords:
      "chmod linux unix permissions octal rwx setuid setgid sticky umask file directory 権限 パーミッション 八進 权限 權限 권한",
    color: "orange",
  },
  {
    id: "shortcuts",
    category: "text",
    wasm: false,
    devtoys: false,
    keywords:
      "shortcut keyboard hotkey keybinding key chord sequence desktop web browser ショートカット キー キーボード 調査 快捷键 快捷鍵 단축키",
    color: "blue",
  },
  {
    id: "har",
    category: "network",
    wasm: true,
    devtoys: false,
    keywords:
      "har http request response network waterfall performance latency devtools 通信 応答 遅延 性能 リクエスト",
    color: "orange",
  },
  {
    id: "env",
    category: "data",
    wasm: false,
    devtoys: false,
    keywords: "env dotenv environment config compare duplicate missing 環境変数 設定 比較 重複",
    color: "green",
  },
  {
    id: "url",
    category: "network",
    wasm: false,
    devtoys: false,
    keywords: "url uri query parameter search params fragment hostname URL クエリ パラメータ 構造",
    color: "blue",
  },
  {
    id: "explain",
    category: "data",
    wasm: false,
    devtoys: false,
    keywords:
      "postgres postgresql explain analyze json sql plan query database scan execution 実行計画 データベース クエリ",
    color: "purple",
  },
  {
    id: "csv",
    category: "data",
    wasm: true,
    devtoys: false,
    keywords: "csv tsv column null unique table profile データ 列 表 空欄",
    color: "green",
  },
  {
    id: "logs",
    category: "data",
    wasm: true,
    devtoys: false,
    keywords: "log regex filter count error warning ログ 正規表現 集計",
    color: "orange",
  },
  {
    id: "sets",
    category: "text",
    wasm: true,
    devtoys: true,
    keywords: "set intersection union difference list merge lines 集合 共通 差分 リスト",
    color: "purple",
  },
  {
    id: "cidr",
    category: "network",
    wasm: false,
    devtoys: false,
    keywords: "ip ipv4 ipv6 cidr subnet mask network address サブネット ネットワーク",
    color: "blue",
  },
  {
    id: "unicode",
    category: "text",
    wasm: false,
    devtoys: false,
    keywords: "unicode utf16 invisible bidi zero width code point 不可視 文字 ゼロ幅",
    color: "rose",
  },
  {
    id: "json-diff",
    category: "data",
    wasm: false,
    devtoys: false,
    keywords: "json diff compare semantic pointer structure 比較 構造 差分",
    color: "purple",
  },
  {
    id: "json-format",
    category: "data",
    wasm: false,
    devtoys: true,
    keywords: "json format pretty minify validate 整形 検証",
    color: "green",
  },
  {
    id: "contrast",
    category: "design",
    wasm: false,
    devtoys: true,
    keywords: "color contrast wcag accessibility aa aaa 色 配色 コントラスト",
    color: "orange",
  },
  { id: "cubic-bezier", category: "design", wasm: false, devtoys: true,
    keywords: "css cubic bezier easing timing animation curve イージング 缓动 緩動 이징", color: "orange" },
  { id: "css-gradient", category: "design", wasm: false, devtoys: true,
    keywords: "css gradient linear radial color stops グラデーション 渐变 漸層 그라디언트", color: "rose" },
  { id: "svg-placeholder", category: "design", wasm: false, devtoys: true,
    keywords: "svg placeholder image png illustration svg プレースホルダー 占位图 佔位圖 자리표시자", color: "green" },
  { id: "path-batch", category: "data", wasm: false, devtoys: true,
    keywords: "batch filename path rename strings prefix suffix basename extension ファイル名 パス 批量路径 批次路徑 경로 이름", color: "blue" },
  { id: "color-palette", category: "design", wasm: false, devtoys: true,
    keywords: "palette color harmony analogous complementary triadic 色彩 配色 调和 色調 팔레트", color: "purple" },
  {
    id: "data-units",
    category: "data",
    wasm: false,
    devtoys: false,
    keywords: "bits bytes kibibytes mebibytes GB GiB SI IEC precision size transfer rate データ容量 単位 换算 單位換算 비트 바이트",
    color: "green",
  },
  {
    id: "radix",
    category: "data",
    wasm: false,
    devtoys: true,
    keywords: "radix base integer binary octal decimal hexadecimal base36 BigInt 任意基数 进制 進位 진수 정수",
    color: "purple",
  },
  {
    id: "css-units",
    category: "design",
    wasm: false,
    devtoys: false,
    keywords: "css px rem em vw vh viewport root font size convert CSS 单位 單位 단위 ピクセル",
    color: "blue",
  },
  {
    id: "unicode-normalize",
    category: "text",
    wasm: false,
    devtoys: false,
    keywords: "unicode nfc nfd nfkc nfkd normalization canonical compatibility 正規化 规范化 正規化 정규화",
    color: "rose",
  },
  {
    id: "slug",
    category: "text",
    wasm: false,
    devtoys: false,
    keywords: "slug URL identifier permalink ascii unicode kebab snake naming 識別子 スラッグ 别名 識別碼 슬러그",
    color: "orange",
  },
  {
    id: "unicode-escape",
    category: "text",
    wasm: false,
    devtoys: true,
    keywords: "unicode escape codepoint U+ js UTF-16 conversion エスケープ 字符转义 字元跳脫 유니코드 이스케이프",
    color: "purple",
  },
  { id: "text-stats", category: "text", wasm: false, devtoys: true, keywords: "text statistics case upper lower title camel snake word grapheme bytes Unicode 文字 統計 大文字 小文字 字素 통계", color: "rose" },
  { id: "string-literals", category: "text", wasm: false, devtoys: true, keywords: "escape unescape string literal JSON JS C XML CSV SQL quotes backslash エスケープ 文字列 引用符 转义 跳脫 이스케이프", color: "purple" },
  { id: "http-reference", category: "network", wasm: false, devtoys: false, keywords: "http status code mime content type media type 200 404 500 response extension status ステータス MIME 状态 狀態 상태", color: "blue" },
  { id: "git-conflicts", category: "text", wasm: false, devtoys: false, keywords: "git merge diff3 conflict marker ours theirs ancestor inspect マージ コンフリクト 競合 冲突 衝突 충돌", color: "orange" },
  { id: "color-converter", category: "design", wasm: false, devtoys: true, keywords: "color colour hex rgb hsl hsv alpha sRGB picker convert CSS 色 変換 配色 颜色 顏色 색상", color: "green" },
  {
    id: "timestamp",
    category: "data",
    wasm: false,
    devtoys: true,
    keywords: "date datetime ISO8601 RFC3339 unix timestamp epoch timezone UTC millis 秒 時間 日時 时区 時區 타임스탬프 시간",
    color: "blue",
  },
  {
    id: "jwt",
    category: "network",
    wasm: false,
    devtoys: true,
    keywords: "jwt json web token header payload claims exp nbf iat authentication 認証 解码 解碼 인증 토큰",
    color: "rose",
  },
  {
    id: "ids",
    category: "data",
    wasm: false,
    devtoys: true,
    keywords: "uuid v4 v7 ulid random identifier id generator UUID 生成 产生 產生 생성",
    color: "purple",
  },
  {
    id: "password",
    category: "text",
    wasm: false,
    devtoys: true,
    keywords: "password random token secure hex secret generate crypto パスワード 秘密 随机 密码 密碼 비밀번호",
    color: "green",
  },
  {
    id: "og-tags",
    category: "network",
    wasm: false,
    devtoys: false,
    keywords: "open graph twitter card metadata html meta og tags seo social share preview SNS OGP 分享 공유 メタタグ",
    color: "blue",
  },
] as const;

export function isToolId(value: unknown): value is ToolId {
  return typeof value === "string" && tools.some((tool) => tool.id === value);
}

export function getTool(id: ToolId): ToolDefinition {
  return tools.find((tool) => tool.id === id)!;
}
