# Army Knife

DevToys を補完する、ブラウザ内で動く開発者向けツール集です。入力したテキストやファイルをサーバーに送信せず、GitHub Pages の静的ファイルだけで処理します。

**Vite+ / Vue 3.6 RC・Vapor Mode / shadcn-vue / Rust → WebAssembly** を使用。ライト・ダーク・システムテーマと、日本語・English・简体中文・繁體中文・한국어に対応しています。

公開先は [H4M4CHi-ttr.github.io/army-knife/](https://h4m4chi-ttr.github.io/army-knife/) です。自分のリポジトリで公開する場合は [Pages の設定](#github-pages-への公開) を行ってください。

## ツール

| ツール                  | 主な機能                                                                    | 処理                | 初期状態 |
| ----------------------- | --------------------------------------------------------------------------- | ------------------- | -------- |
| HTTP Vary 照合 | 保存済み応答の Vary が指定する要求ヘッダーを2つの記録間で確認 | TypeScript / 即時 | オン |
| PostgreSQL 識別子プレビュー | UTF-8のバイト数・格納名への切り詰め・同名候補を、移行前に確認 | TypeScript / 即時 | オン |
| Hexダンプ / バイナリビューアー | ローカルファイル・16進入力をバイト単位で閲覧し、指定範囲からバイト列を検索 | 即時 / 遅延・手動 Worker | オン |
| .gitignore ルールテスター | 未追跡パスの無視判定、該当ルールの行番号、無視された親ディレクトリを確認 | 即時 / 遅延・手動 Worker | オン |
| CSV・TSV キー差分 | 主キー・複合キーで2つの表を照合し、行・セル・列の差分を保存 | 即時 / 遅延・手動 Worker | オン |
| HTML hreflang ペア検査 | 2ページの言語マップと自己参照・相互参照を通信せず比較 | TypeScript / Worker | オン |
| CIDR集約 | 同じアドレス系統の複数CIDRを範囲を広げず最小集合へ集約し、正確な全アドレス数を確認 | 即時 / 遅延・手動 | オン |
| Gitブランチ名検査 | リテラルな名前の構文・違反理由・完全refを、接続せず確認 | 即時 / 遅延・手動 | オン |
| Git blob ID計算 | ローカルファイルの生バイト列からSHA-1・SHA-256のGitオブジェクトIDを計算 | Web Crypto / Worker | オン |
| Redis Cluster hash slot計算 | UTF-8キーのslot・hash tag・同一slotを接続せず確認 | 即時 / 遅延・手動 | オン |
| WebSocket Accept照合 | 記録済みKeyから期待するAcceptを計算し、接続せず応答値と照合 | Web Crypto / 即時 | オン |
| PostgreSQL text[]変換 | 空・1次元の文字列/null配列をJSONと相互変換し、引用・エスケープを保持 | 即時 / 遅延・手動 | オン |
| HTTP Content-Range検査 | 記録済み応答の区間長・全体長・前後のバイト数を正確な整数で確認 | TypeScript / BigInt・即時 | オン |
| DNS TXT分割・復元 | UTF-8値を255オクテット以下の引用断片へ分割し、TXT RDATAから厳密に復元 | 即時 / 遅延・手動 | オン |
| PostgreSQL WAL LSN比較 | 記録済みWAL位置の正確な符号付きバイト差・セグメント内位置をDB接続なしで比較 | TypeScript / BigInt・即時 | オン |
| Forwardedプロキシ記録ビュー | 記録済みfor/by/host/protoと拡張値・引用・重複を、通信せず記録順に確認 | 即時 / 遅延・手動 | オン |
| HTTP Accept交渉プレビュー | 記録済みAcceptのq値・具体性・除外を提供Content-Typeと通信せず照合 | 即時 / 遅延・手動 | オン |
| JSON Patch適用プレビュー | RFC 6902パッチを順番に試し、最初の失敗と適用後のJSONをブラウザー内で確認 | 即時 / 遅延・手動 | オン |
| JSON Merge Patchプレビュー | 対象とRFC 7396パッチの結合・null削除・配列全置換を、通信せず確認 | 即時 / 遅延・手動 | オン |
| HSTSヘッダー検査 | 記録済みの正確な有効秒数・サブドメイン指定・重複・拡張を通信なしで確認 | 即時 / 遅延・手動 | オン |
| HTTP Linkヘッダー検査 | 記録済みのページネーション先・rel・引用値と重複属性を、URLへ通信せず確認 | 即時 / 遅延・手動 | オン |
| W3C Trace Context検査 | 記録済みtraceparentのID・sampledビットと順序付きtracestate項目を通信なしで確認 | TypeScript / 即時 | オン |
| Dockerイメージ参照検査 | レジストリ・パス・タグ・digestを分解し、省略値とdigest優先を通信なしで確認 | TypeScript / 即時 | オン |
| HTTP Retry-After検査 | 記録した再試行秒数・IMF-fixdateを明示した受信時刻と比較し、正確な待機時間とUTC日時を確認 | 即時 / 遅延・手動 | オン |
| ETag条件付きリクエスト検査 | 記録済みETagとIf-Match／If-None-Matchの強比較・弱比較・304／412モデルを通信せず確認 | 即時 / 遅延・手動 | オン |
| JWK / JWKS公開鍵検査 | 公開鍵の構造・重複kid・アルゴリズム系統・SHA-256 thumbprintを通信せず比較 | TypeScript / Web Crypto | オン |
| NDJSON/JSONL検査 | 行ごとのJSON構文・型・キー分布と不正行を確認 | 即時 / Worker | オン |
| JSON Pointerフラット化・復元 | 空コンテナと配列を保つ型付きRFC 6901ノードを相互変換 | 即時 / Worker | オン |
| CSV → SQL INSERT生成 | 文字列・NULLを分けて3方言のINSERTを生成、SQL実行なし | 即時 / Worker | オン |
| SQLite実行計画検査 | 記録済みSCAN・SEARCH・一時B-treeと親子関係を確認 | 即時 / Worker | オン |
| JSONL構造化ログ集計 | レベル・サービス・requestId・時系列を集計 | 即時 / Worker | オン |
| スタックトレース集約 | メッセージ・パスを除外し類似フレーム列を推定集約 | 即時 / Worker | オン |
| robots.txtルールテスター | 仮のUser-Agent・パスに対するルールを通信なしで比較 | 即時 / Worker | オン |
| sitemap.xml検査 | URL件数・重複・ドメイン・不正項目を確認、巡回なし | 即時 / 遅延・手動 | オン |
| ISO 8601期間検査 | 暦の月数と固定秒を分けてUTC基準日へ加算 | 即時 / Worker | オン |
| PostgreSQL接続文字列検査 | DSNを通信せず分解し、秘密フィールドとoptionsをマスク | 即時 / Worker | オン |
| IDN・Punycodeドメイン検査 | Unicode／ASCIIラベル・コードポイント・限定的な文字体系混在注意を通信せず比較 | TypeScript | オン |
| HTTPバイト範囲検査 | Rangeの閉区間・末尾指定・範囲外・重複を正確な整数で確認 | TypeScript / BigInt | オン |
| Git patch検査 | 記録済み差分のファイル・hunk・追加削除行・rename情報を通信せず確認 | 即時 / 遅延・手動 | ON |
| Content-Disposition解析 | ダウンロード名・filename*の文字コード・優先関係・不審なパスや制御文字を確認 | 即時 / 遅延・手動 | ON |
| HTTP キャッシュ経過時間（Age）計算 | 記録済みのDate・Ageと観測時刻から、保守的な推定値をミリ秒精度で段階表示 | 即時 | オン |
| Cache-Status解析         | 記録したキャッシュ経路のヒット・転送理由・残り鮮度を確認                    | 即時 / 遅延・手動   | ON      |
| Server-Timing解析        | 宣言された時間・説明・重複パラメーターを精度を落とさず確認                    | 即時 / 遅延・手動   | ON       |
| Cache-Control解析 | 応答のキャッシュ指示・正確な秒数・重複／不正引数・未知の拡張を通信なしで確認 | TypeScript | オン |
| OAuth PKCE生成 | S256 verifier/challenge・任意stateの生成と既存verifierの確認 | Web Crypto | オン |
| CORS応答条件チェック | Origin・メソッド・credentialsと実応答／プリフライトヘッダーを通信なしで比較 | TypeScript | オン |
| SRI integrity生成       | ローカルJS/CSSの生バイト列からSHA-256/384/512 integrity属性・HTML例を生成       | Web Crypto / Worker | オフ     |
| BOM・改行コード検査     | UTF-8/UTF-16とBOM、CRLF/LF/CRを厳密に解析し、任意でUTF-8へ変換              | TypeScript / Worker | オフ     |
| Magic Bytes検査        | バイナリ先頭・末尾の既知署名と拡張子・宣言MIMEの不一致を調査                            | TypeScript / Worker | オン     |
| User-Agent解析         | UAからブラウザ・エンジン・OS・デバイス・Bot候補をヒューリスティックに表示     | TypeScript          | オン     |
| Set-Cookie属性解析      | SameSite/Secure/HttpOnly/Partitionedと接頭辞の条件・不整合を確認             | TypeScript          | オン     |
| Linux 権限計算          | 八進数・rwx・特殊ビットを相互変換し、symbolic chmod と作成時 umask を確認   | TypeScript          | オン     |
| ショートカット調査      | キーを押して既定の割り当てを検索。OS・アプリ・Web／デスクトップと出典を確認 | TypeScript          | オン     |
| HAR 解析                | 通信記録の遅いリクエスト、HTTP エラー、応答サイズ、ホスト・MIME 別集計      | Rust / WASM         | オン     |
| .env 比較・検査         | キーの不足、値の違い、重複定義と不正な行を確認                              | TypeScript          | オン     |
| URL 構造・クエリ編集    | URL の構造と重複クエリを確認し、項目順を保ってクエリを編集                  | TypeScript          | オン     |
| PostgreSQL EXPLAIN 解析 | JSON 実行計画のノード、推定行数と実績の差、計画・実行時間を確認             | TypeScript          | オン     |
| CSV プロファイラー      | CSV / TSV の列型、空欄、ユニーク値、サンプル、列数の不揃いを確認            | Rust / WASM         | オン     |
| ログエクスプローラー    | 正規表現で絞り込み、ログレベルと同一行の出現回数を集計                      | Rust / WASM         | オン     |
| CIDR 計算               | IPv4 / IPv6 のネットワーク、マスク、範囲、正確なアドレス数を表示            | TypeScript / BigInt | オン     |
| Unicode インスペクター  | 不可視文字、双方向制御文字、結合子などの位置とコードポイントを確認          | TypeScript          | オン     |
| JSON 構造比較           | オブジェクトのキー順を無視し、配列順を保って追加・削除・変更を表示          | TypeScript          | オン     |
| リスト集合演算          | 共通、和、片側のみ、対称差。重複・空行・大文字小文字の扱いを指定            | Rust / WASM         | オフ     |
| JSON フォーマッター     | 整形、圧縮、構文検証                                                        | TypeScript          | オフ     |
| コントラストチェック    | 不透明な sRGB 2 色の WCAG 2.x AA / AAA 達成判定                             | TypeScript          | オフ     |
| 任意基数整数変換         | 符号付き整数を2・8・10・16・36進数で桁落ちなく相互変換                        | TypeScript / BigInt | オフ     |
| Base64 テキスト変換     | UTF-8 テキストと Base64 / Base64URL を相互変換                                | TypeScript / Worker | オフ     |
| HTML エンティティ変換    | 安全な文字列エスケープと名前付き・数値実体の復元                             | TypeScript          | オフ     |
| URL文字列エンコード     | component / form / path 別パーセント変換                                     | TypeScript          | オフ     |
| ダミーテキスト生成      | 多言語・固定seedで再現できる段落/文/文字数のプレースホルダー生成             | TypeScript          | オフ     |
| CSS セレクター詳細度    | Selectors 4 の対応範囲で (a,b,c) と構成要素別スコアを比較                    | TypeScript          | オフ     |
| HTMLアクセシビリティ検査 | HTMLのalt・ラベル・見出し順・ID重複などを静的に確認                         | TypeScript          | オン     |
| Git ステータス検査 | porcelain v1 のステージ済み・未ステージ・未追跡・無視・競合を集計 | TypeScript | オン |
| CSS Grid 線番号プレビュー | グリッド線番号と span からアイテムの配置と暗黙トラックを可視化 | TypeScript / 即時 | オン |
| CSS フォントウェイト照合 | 要求ウェイトを宣言済みフェイスのウェイト範囲に照合 | TypeScript | オン |
| CSS fluid typography  | ビューポートとフォントサイズの2点から clamp() 式とプレビューを生成           | TypeScript          | オフ     |
| cubic-bezier 調整 | CSS easing の制御点と曲線プレビュー | TypeScript | オフ |
| CSS グラデーション | linear/radial の停止点・位置を編集 | TypeScript | オフ |
| SVG プレースホルダー | 安全な静的 SVG / PNG を生成・保存 | TypeScript | オフ |
| ファイル名・パス一括変換 | パス文字列の接頭辞・連番・大文字小文字の変換と重複警告 | TypeScript | オフ |
| 調和配色パレット | HSL 類似色・補色・三色配色と CSS 変数 | TypeScript | オフ |
| データ容量・速度換算    | SI/IEC のbit/Byte単位を正確な分数で換算し、容量/転送速度を切り替え            | TypeScript / BigInt | オン     |
| CSS 単位換算           | px / rem / em / vw / vh を条件付きで換算                                     | TypeScript          | オン     |
| Unicode 正規化比較     | NFC / NFD / NFKC / NFKD とコードポイント差をプレビュー                        | TypeScript          | オン     |
| Slug・識別子生成       | Unicode/ASCII slugを作成、重複は連番で解消                                    | TypeScript          | オン     |
| Unicode エスケープ変換 | U+、JS Unicode escape、UTF-16の厳密なエンコード・デコード                     | TypeScript          | オフ     |
| テキスト統計・ケース変換 | UTF-16・コードポイント・書記素・単語・行・バイト数とケース変換 | TypeScript | オフ |
| 文字列リテラル変換 | JSON/JS/C/XML/CSV/SQLの安全な引用符とエスケープ処理 | TypeScript | オフ |
| HTTPステータス・MIME辞典 | HTTPステータスとメディアタイプのオフライン検索 | TypeScript | オン |
| Git競合マーカー検査 | merge/diff3競合の検出とours/theirs/祖先の比較 | TypeScript | オン |
| カラーコード変換 | α対応HEX・RGB・HSL・HSV変換とプレビュー | TypeScript | オフ |
| 日時・Unixタイムスタンプ変換 | ISO 8601/RFC 3339とUnix秒・ミリ秒の相互変換、地域別表示 | TypeScript | オフ |
| JWTインスペクター | ヘッダー・claimsの非検証デコード、exp・nbf・iat日時表示 | TypeScript | オフ |
| UUID・ULID生成と検査 | UUID v4/v7・ULIDを暗号学的乱数で生成、時刻情報検査 | TypeScript | オフ |
| パスワード・ランダムトークン生成 | 指定文字集合・除外・長さ・件数を指定して安全な乱数生成 | TypeScript | オフ |
| Open Graph/Twitter Cardメタタグ生成 | HTML属性をエスケープしたOGP・SNS用メタタグ、ローカル模擬プレビュー | TypeScript | オン |

### CSS Grid 線番号プレビュー（2026-12-05 JST）

明示トラック数と `grid-row`・`grid-column` を入力すると、正負の線番号、アイテムがまたがる範囲、前後に追加される暗黙トラックを確認できます。[配置規則と入力上限](docs/css-grid-placement.md)。

### SVG viewBox のフィットプレビュー（2026-12-04 JST）

viewBox とビューポートの寸法を入力すると、`preserveAspectRatio` による余白や切り取られる領域、拡大率と平行移動の変換行列を確認できます。[計算ルールと入力上限](docs/svg-viewbox.md)。

### Git ステータス検査（2026-12-03 JST）

`git status --porcelain=v1` の出力を貼り付けると、ステージ済み・未ステージ・未追跡・無視・競合を集計し、各行の状態と名前変更・コピーの前後のパスを確認できます。[使い方・入力上限](docs/git-status.md)。

### CSS フォントウェイト照合（2026-12-02 JST）

同じフォントファミリーの要求ウェイトと候補フェイスのウェイトや範囲を入力すると、CSS のウェイト照合で選ばれる値、選択理由、候補の行番号が分かります。400～500の範囲で数値上最も近い値と結果が異なる場合も確認できます。[照合規則・入力上限](docs/css-font-weight.md)。

### HTTP Vary 照合（2026-12-01 JST）

保存済み応答の Vary と、保存時および後続のリクエストヘッダーを貼り付けて照合します。フィールドの欠落、空値、複数行、並び順、Vary のワイルドカードを扱い、フィールド固有の規則が必要な差異は比較不能と表示します。[比較規則・入力上限](docs/http-vary.md)。

### PostgreSQL 識別子プレビュー（2026-11-30 JST）

移行前に名前を1行ずつ貼り付け、元の UTF-8 バイト数と、標準上限の63バイトで切り詰めた格納名のプレビューを確認できます。大文字・小文字の保持と引用符なし ASCII 名の小文字化を選べます。異なる入力が同じ格納名になる候補を、元の行番号とともに表示します。[使い方・上限・比較範囲](docs/pg-identifier.md)。

### Hexダンプ / バイナリビューアー（2026-11-29 JST）

ローカルファイルや貼り付けた16進入力を、オフセット付きの16進数・ASCII・UTF-8で表示します。ファイルは最大1 TiBで表示に必要な512バイトだけを読み、4 MiBまでの指定範囲でバイト列を検索できます。[使い方・上限・プレビューの扱い](docs/binary-hex.md)。

### .gitignore ルールテスター（2026-11-28 JST）

ルートの `.gitignore` と候補パスを貼り付け、各パスの無視判定を決めたパターン、行番号、親ディレクトリの影響を確認できます。入力はブラウザー内で処理し、全件の結果を JSON として保存できます。[使い方・判定範囲・上限](docs/gitignore.md)。

### CSV・TSV キー差分（2026-11-27 JST）

変更前後の CSV・TSV を貼り付けるかローカルファイルから読み込み、共通の列を1つ以上選んで照合します。先頭ゼロや大きな数値に見える ID も文字列として比較し、追加・削除・更新の内容を CSV に保存できます。[使い方・出力形式・上限](docs/csv-key-diff.md)。

### HTML hreflang ペア検査（2026-11-26 JST）

2ページの絶対 URL と HTML head を貼り付け、言語マップ、自己参照と戻りリンクの不足、
重複・参照先の不一致を確認できます。第3のページへの参照は未確認と表示します。
入力の HTML と URL はブラウザーのメモリー内で処理します。[使い方・判定範囲・上限](docs/hreflang.md)。

### HTTP キャッシュ経過時間（Age）計算（2026-11-23 JST）

記録済みのDate、任意のAge、および要求送信・応答受信・評価のUTC時刻から、
RFC 9111の保守的な推定値を段階表示します。入力と結果はブラウザーの
メモリー内だけで扱います。[使い方・算出規則・制約](docs/cache-age.md)。

### CIDR集約（2026-11-21 JST）

IPv4またはIPv6の複数CIDRから、重複・包含・隣接を整理した最小の等価prefix列を
生成します。アドレス集合を広げず、host bitsとIPv4／IPv6混在は自動補正せず拒否。
BigIntでIPv6 /0まで正確に数え、完全なCIDR一覧とJSONを個別にコピー／保存できます。
JSON文字列1〜128件・加工前UTF-8 8 KiB・各CIDRはASCII 64文字まで。
5言語・両テーマ・即時／遅延／手動・待機中止に対応し、入力・結果はメモリ内のみ。
ルーティングやACLの順序・到達性・権限は検証しません。
既存の単一CIDR計算とは別用途です。[構文・算出規則・制約](docs/cidr-aggregate.md)。

### iCalendar インスペクター（2026-11-25 JST）

ローカルの `.ics` ファイルや貼り付けた内容から、予定、タイムゾーン識別子、
繰り返し定義と個別変更を確認できます。終日 DATE・UTC・TZID 付き・時刻帯指定なしの
日時を区別し、構造や対象フィールドの問題を行番号で示します。タイムゾーン変換と
繰り返しの展開は行いません。5 言語、両テーマ、JSON コピー・保存に対応し、
処理はブラウザ内だけで行います。[使い方・対応範囲・上限](docs/icalendar.md)。

### Gitブランチ名検査（2026-11-20 JST）

CIやリリース用のブランチ名をJSON文字列配列で検査し、名前ごとの違反理由と
`refs/heads/`を付けた完全refを表示します。`@`と`HEAD`の違い、先頭ハイフン、
`.lock`やドット・スラッシュの規則を確認できます。履歴式は展開しません。
1〜128件・加工前UTF-8 8 KiB・各名512バイト。表は32件プレビューで、完全なJSONは
明示コピー／保存できます。5言語・両テーマ・遅延／手動・待機中止に対応し、
入力・結果はメモリ内のみ。存在・権限・ホスティングやファイルシステムの制約、
シェル安全性は検証しません。[使い方・構文・制約](docs/git-branch.md)。

### Redis Cluster hash slot計算（2026-11-18 UTC）

JSON文字列配列からUTF-8キーのCRC16/XMODEM・slot・hash tagを計算し、
CROSSSLOT調査に使える同一slot比較を、Redisに接続せず行います。
空キーやエスケープした制御文字も保持し、最初の中括弧ペアの規則を明示。
1〜128キー・加工前UTF-8 8 KiB・各キー1 KiBまで。表は32件プレビュー、
完全なJSONは明示コピー／保存できます。軽い入力は即時、それ以外は800ms／
手動適用と待機中止に対応。5言語・両テーマ・メモリ内処理です。
今回のテレメトリー禁止に合わせ既存GA4と外部CSP例外も撤去しました。
[使い方・算出規則・制約](docs/redis-slots.md)。

### WebSocket Accept照合（2026-11-18 JST）

記録済みSec-WebSocket-KeyからRFC 6455の期待するSec-WebSocket-Acceptを計算し、
任意の記録済み応答と照合します。符号化済みキーと固定GUIDをSHA-1へ渡し、nonceと
ダイジェストの16進表現も確認できます。各入力は加工前UTF-8 128バイト、正規パディング
付き標準Base64のみ。即時反映・最大5秒・待機中止と再試行に対応し、完全なJSONと
応答ヘッダーを個別に明示コピー・保存できます。入力・結果はメモリ内のみで、
ソケットを開きません。一致はハンドシェイク全体や相手の身元の検証ではありません。
DevToys標準に専用用途がないため既定オン。[使い方・表記・制約](docs/websocket-accept.md)。

### PostgreSQL text[]変換（2026-11-14 JST）

記録済みの空・1次元text[]値と文字列/nullのJSON配列を相互変換します。
NULL・文字列NULL・空文字・値内の引用符やバックスラッシュを区別し、数値に見える値も
文字列として保持。array_nulls=on・カンマ区切りを前提とし、添字範囲・多次元・SQL式・
別の要素型は対象外です。加工前UTF-8 8 KiB・256項目・各出力32 KiBまで。
2,048文字超は800ms遅延／手動・待機中止に対応し、表の32項目プレビューとは別に
全変換結果を明示コピー・保存できます。出力は配列パラメーター値で、SQL文字列の
外側の引用・エスケープは含みません。DBへ接続せず、入力・結果はメモリ内のみ。
[構文・使い方・制約](docs/pg-text-array.md)。

### HTTP Content-Range検査（2026-11-13 JST）

記録済みのbytes区間・未知の全体長・非充足範囲を区別し、両端を含む長さと前後の
バイト数を丸めず計算します。加工前UTF-8 256バイト・各10進数40桁、計算結果は41桁まで。
常に即時反映し、完全なJSONを明示出力できます。HTTPステータス・要求との対応・本文・
実際の転送や再開は検証しません。既存の要求Range計算とは別用途で、DevToys標準に
専用用途がないため既定オンです。[使い方・構文・制約](docs/content-range.md)。

### DNS TXT分割・復元（2026-11-12 JST）

UTF-8テキスト8 KiB、加工前RDATA64 KiB、64断片・各255データオクテット・連結8 KiBまで。
全バイト連結後に厳密復号し、BOM・空値・断片境界を保持します。
ゾーン全体・DNS照会・SPF/DKIM検証は対象外です。DevToys公式標準に専用用途がないため既定オン。
[使い方・表記・制約](docs/dns-txt.md)。

### PostgreSQL WAL LSN比較（2026-11-11 JST）

記録済みの2つのLSNから、B − Aの正確な符号付きバイト差と絶対値、MiBと残りバイト、
指定サイズのセグメント番号・内部位置を即時表示します。64ビット全域をBigIntで処理し、
1バイトの差も丸めません。各入力は加工前UTF-8 64バイト、16進数1〜8桁ずつの`X/Y`形式。
セグメントは1〜1024 MiBの2の累乗、初期値16。同じクラスタ・WAL系列かは利用者が確認し、
時間遅延・複製状態・ファイル名は推測しません。`0/0`は無効ポインターの印を明示します。
5言語・両テーマ・明示JSON出力に対応し、入力と結果はメモリ内のみ。
DevToys公式標準に専用用途がないため既定オン。[使い方と制約](docs/pg-lsn.md)。

### Forwardedプロキシ記録ビュー（2026-11-10 JST）

記録済みForwardedの要素・for/by/host/proto・拡張を記録順に表示します。
引用内の区切り、空要素、同一要素内の重複名を区別し、全結果を明示JSON出力。
値は不透明な文字列で、アドレスの妥当性・実クライアント・プロキシの信頼性は判定しません。
加工前UTF-8 8 KiB、非空要素32件、カンマ位置64件、各16パラメーター／32セミコロン位置まで。
2,048文字超は800ms遅延／手動・待機中止。5言語・両テーマ・入力結果はメモリ内のみ。
DevToys公式標準に専用用途がないため既定オン。[仕様と使い方](docs/forwarded.md)。

### HTTP Accept交渉プレビュー（2026-11-09 JST）

記録済みAcceptと1行1件の提供Content-Typeから、具体的な範囲の優先・q=0の除外・
正確な千分の一単位の重みを確認します。ヘッダー省略と空値を区別し、候補ごとに
適用範囲を表示。同率の候補は入力順とする明示的モデルで、実サーバーの選択や
HTTP 406は保証しません。ASCIIパラメーターの限定的な文字列照合で、同じ具体性の
qが競合する場合は推測せずエラーにします。各入力8 KiB・32範囲・32候補まで。
合計2,048文字超は800ms遅延／手動・待機中止に対応。5言語・両テーマ・明示JSON出力を備え、
入力・結果はメモリ内のみ。DevToys公式標準に専用用途がないため既定オン。
[仕様・使い方と制約](docs/http-accept.md)。

### JSON Patch適用プレビュー（2026-12-06 JST）

元のJSONとRFC 6902の操作配列を入力し、適用順と最初の失敗箇所を確認できます。
全操作の成功時に、適用後のJSONをコピーまたは保存できます。5言語・両テーマに対応し、
入力・結果はタブ内に保持します。[使用例と上限](docs/json-patch.md)。

### JSON Merge Patchプレビュー（2026-11-08 JST）

対象JSONとRFC 7396のMerge Patchから、オブジェクトの再帰的な結合・nullメンバーによる
キー削除・配列やスカラーの全置換をプレビューします。省略キーは保持し、ルートnullは
文書全体をnullへ置換。HTTP送信・ファイル変更・スキーマ検証は行いません。
重複キー・桁落ちする数値を拒否し、適用後のJSONを明示コピー・保存できます。
各入力は加工前UTF-8 16 KiB・2,000値・深さ32、結果は整形JSON 128 KiBまで。
入力合計2,048文字超は800ms遅延・手動適用・待機中止に対応し、5言語・両テーマで使えます。
DevToys公式バンドルに専用用途がないため既定オン。[仕様・使い方と制約](docs/json-merge-patch.md)。

### HSTSヘッダー検査（2026-11-07 JST）

記録済みStrict-Transport-Securityの値から、max-ageの正確な秒数と日・時・分・秒、
includeSubDomains、記録順の拡張指示を確認します。引用・空値・値なし・大文字小文字を
またぐ重複を区別し、max-age=0は発行ホストの動的ポリシー削除として表示。
preloadの存在は登録済み・登録条件達成の証明にしません。ホストへ通信せず、
実ブラウザーの適用状態・証明書・上位ドメイン・preloadリストは検証しません。

RFC 6797のASCII部分集合、加工前UTF-8 4 KiB・32指示・空要素込み64枠・40桁秒数まで。
2,048文字超は800ms遅延／手動適用・待機中止に対応。5言語・両テーマ・明示JSON出力を
備え、入力・結果はメモリ内のみです。DevToys公式バンドルに専用用途がないため
既定オン。[仕様・使い方と制約](docs/hsts.md)。

### HTTP Linkヘッダー検査（2026-11-06 JST）

APIのページネーションや関連リソースを示すLinkフィールド値から、リンク先・最初の
rel・記録順のパラメーターを確認します。引用内のカンマ、重複属性、値なしと空値を
区別し、リンク先やanchorは未解決の原文として表示。リンク取得や自動遷移はしません。
URI全体の妥当性・相対解決・title*復号・属性の意味論は対象外です。
加工前UTF-8で8 KiB・32リンク・空要素込み64枠・各32パラメーターまで。
2,048文字超は800ms遅延／手動適用・待機中止に対応し、5言語・両テーマ・明示JSON出力を備えます。
DevToys公式バンドルに専用用途がないため既定オン。[使い方と制約](docs/http-link.md)。

### W3C Trace Context検査（2026-11-05 JST）

分散トレーシングの記録済みtraceparentからTrace ID・Parent ID・sampledビットを
抽出し、tracestateのvendor項目を順序と不透明な値を保って確認します。
IDの先頭ゼロを保ち、他のフラグビットを明示。トレース送信・照会・ID生成は行いません。
W3C Level 1・version 00のみ対応し、将来版・不正入力では部分結果を返しません。
加工前UTF-8でtraceparent 128バイト、tracestate 512バイト・空要素を含む32枠まで。
5言語・両テーマ・即時反映・明示JSON出力に対応し、入力・結果はメモリ内のみです。
DevToys公式バンドルに専用用途がないため既定オン。[仕様と制約](docs/trace-context.md)。

### Dockerイメージ参照検査（2026-11-04 JST）

名前付きDockerイメージ参照をレジストリ・パス・タグ・digestに分解し、Docker Hub・
library/・latestの補完とdigest優先を確認します。指定タグを残した参照とpull用の
参照を比較でき、レジストリ照会や内容・プラットフォーム・署名の検証は行いません。
UTF-8 1 KiB・正規化パス255文字・タグ128文字、SHA-256/SHA-512 digestに対応。
即時処理・5言語・両テーマ・明示JSON出力を備え、入力・結果はメモリ内のみです。
DevToys公式バンドルに専用用途がないため既定オン。[使い方と制約](docs/image-reference.md)。

### HTTP Retry-After検査（2026-11-03 JST）

記録した秒数または送信側形式のIMF-fixdateを、UTCの応答受信時刻と比較します。
40桁の秒数をBigIntで正確に処理し、残りミリ秒・切り上げた整数秒・指定日時を表示。
過去日時は残り0と明示し、年0001〜9999を超える計算では日時を推測しません。
旧HTTP日付形式・うるう秒は明示的に未対応で、実際の再試行は行いません。

フィールドはUTF-8 8 KiB・受信時刻64バイトまで。合計2,048文字超は800ms遅延／
手動反映・待機中止に対応。5言語・テーマ・明示JSON出力を備え、入力・結果はメモリ内のみ。
DevToys公式バンドルに専用用途がないため既定オン。[使い方と制約](docs/retry-after.md)。

### ETag条件付きリクエスト検査（2026-11-02 JST）

現在のETag・表現の有無・メソッドとIf-Match／If-None-Matchを指定し、
強比較・弱比較、条件の成否、通常の304／412モデルを確認します。
ヘッダー未指定と空リスト、不明な現在値、比較のスキップを明示。
通信や実応答の予測は行わず、日付・If-Range・認可などは対象外です。
有効入力合計UTF-8 8 KiB・条件ごと64タグ／空要素64件・タグ512バイトまで。
2,048文字超は800ms遅延／手動反映・待機中止に対応し、入力・結果はメモリ内のみ。
5言語・テーマ・明示JSON出力に対応。DevToys公式バンドルに専用用途がないため
既定オン。[使い方・モデルの制約](docs/etag.md)。

### JWK / JWKS公開鍵検査（2026-10-28 JST）

記録した公開JWK / JWKSのRSA・EC・OKP成分、kid・alg・use・key_opsと
RFC 7638 SHA-256 thumbprintをローカルで確認します。重複kidと同じ公開鍵を
別々に示し、対応するアルゴリズムの系統不一致を表示。秘密鍵・共通鍵を含む
文書は全体を拒否し、拡張・証明書・外部URLの値は結果に含めません。

UTF-8 64 KiB・32鍵まで。RSA指数はBigIntで正確に表示し、base64urlは
非パディング・正規表記を厳密に確認。2,048文字超は800ms遅延／手動実行、
全体5秒のネイティブSHA-256を使い、中止時は遅い結果を破棄します。
入力・結果はメモリ内のみで、5言語Vapor画面・テーマ・明示JSON保存に対応。
数学的な鍵の妥当性・信頼性・署名や証明書の検証は行いません。
DevToys公式バンドルに専用用途がないため既定オン。[仕様・制約](docs/jwk.md)。

### IDN・Punycodeドメイン検査（Issue #87、2026-10-26 JST）

UnicodeドメインとASCII A-labelを、ブラウザーのWHATWG URL／UTS #46変換と
RFC 3492の復元で比較します。ラベルごとの正規化表記・全文字のコードポイント・
文字体系を表示し、混在やギリシャ／キリル文字の類似リスクを参考情報として示します。
完全な類似文字検出やIDNA2008検証、DNS・登録可否・安全性の判定は行いません。

入力UTF-8 2 KiB、ASCIIラベル63バイト、全体253バイト（末尾ルートドットを除く）・
127ラベルまで。URL・ポート・パス・IP・不正なPunycodeを拒否し、部分結果を返しません。
128文字超は800ms遅延／手動反映・待機中止。5言語Vapor画面・両テーマ・明示JSON出力に対応。
入力と結果はメモリ内のみで、新規依存・計測・外部フォント・通信・公開設定の追加なし。
DevToys公式バンドルに専用用途がないため既定オン。[設計・制約](docs/idn.md)。

### HTTPバイト範囲検査（2026-10-25 JST）

記録した`Range`と既知の表現サイズから、0始まりで両端を含む位置、項目別バイト数、
重複込みの合計と重複を除いた量を確認します。閉区間・終端省略・末尾指定を扱い、
範囲外の項目も保持。最大40桁の整数をBigIntで処理し、JSONにも文字列で正確に出力します。
長さ0への正の末尾指定はRFC 9110の「充足可能だが空」として、架空の位置を作りません。

RangeはUTF-8 8 KiB・32項目、サイズは40桁・入力56バイトまで。軽い編集は即時、
合計2,048文字超は800ms遅延・手動反映・待機中止に対応。上限内の計算自体は同期です。
5言語Vapor画面・両テーマ・明示JSON出力に対応し、入力と結果はメモリ内のみ。
サーバー対応や応答ステータス・multipart構造は予測せず、通信・依存・計測は追加しません。
DevToys公式バンドルに専用機能がないことを確認し既定オン。[仕様と制約](docs/http-range.md)。

### Git patch検査（Issue #77、2026-10-24 JST）

記録済みの2方向`git diff --patch`を、ファイル選択・折り畳みhunk・変更前後の
正確な行番号で確認します。追加削除行とrename/copy・モード変更を集計し、
不完全なhunkや未対応のバイナリ／combined diffでは部分結果を表示しません。
引用パスは原文のまま保持し、CRLF区切りをLFへ正規化します。

UTF-8 64 KiB・2,000行・50ファイル・200 hunkまで。2,048文字超は800ms遅延／
手動反映・待機中止に対応。上限内の解析自体は同期処理です。
5言語Vapor画面・両テーマ・明示JSON出力に対応し、入力と結果はメモリ内のみ。
patch適用・パス参照・コマンド実行・新規依存・計測・通信の追加はありません。
標準Git形式の構造検査であり、適用可能性は保証しません。DevToys公式バンドルに
専用ツールがないことを確認し既定オン。[仕様と制約](docs/git-patch.md)。

### Content-Disposition解析（2026-10-23 JST）

応答のダウンロード名をローカルで分解し、`filename`と`filename*`を比較します。
UTF-8と従来のISO-8859-1を厳密に復元し、対応する`filename*`を優先します。
重複名・壊れたエンコードでは全結果を破棄し、未知の文字コードでは代替名を推測しません。
パス区切り・予約名・制御／方向文字などに注意を出し、不可視文字をエスケープ表示します。

8 KiB・32パラメーター・名前64文字・値1,024文字まで。軽い編集は即時、2,048文字超は
800ms遅延・手動反映・待機中止に対応。5言語のVapor画面・静的ガイド・両テーマで利用できます。
入力と結果はメモリ内のみで、JSON保存は明示操作時だけ。ブラウザーの保存名の再現や無害化・
安全性保証は行いません。新規依存・計測・通信・公開設定の追加なし。
DevToys公式一覧に専用ツールがないことを確認し既定オン。[仕様と制約](docs/content-disposition.md)。

### Server-Timing解析（2026-10-22 JST）

記録した応答の計測項目を、通信せずに名前・正確な小数の時間・説明・拡張パラメーターへ分解します。
同名の計測項目は別々に保持し、重複パラメーターは最初の値を採用して後続を明示します。
時間をNumberへ変換せず、未指定・未対応値を0にせず、重なり得る時間の合計や実性能を推測しません。
8 KiB・32行・64項目・各16パラメーターまで。軽い編集は即時、2,048文字超は800ms遅延・手動・予約中止に対応します。
送信側の厳密な構文を対象とし、ブラウザーのエラー回復は再現しません。5言語・テーマ・明示JSON出力に対応し、入力と結果はメモリ内だけに保持します。
依存・計測・公開設定の追加はありません。DevToysの公式一覧に専用機能がないため既定オン。[仕様と制約](docs/server-timing.md)。

### Cache-Control解析（2026-10-21 JST）

応答のCache-Control値を1行、または同名ヘッダーを複数行貼り付け、各ディレクティブの
意味・指定秒数・重複・不正引数を確認します。引用文字列内のカンマとエスケープを保ち、
大きな秒数は文字列で正確に扱います。未知の拡張は動作を推測せず明示し、重複した値から
有効値を選びません。キャッシュ可否・実際の再利用・安全性を断定する機能ではありません。

UTF-8 8 KiB・物理行32行・128項目・名前64文字・値1,024文字まで。短い入力は即時、
2,048文字超は800ms待機・手動反映・待機の中止に対応します。上限超過や構文エラーでは
部分結果を返しません。5言語Vapor画面・テーマ・ローカルフォントを再利用し、
入力・結果はメモリー内のみ。JSON出力は明示操作時だけで、依存・計測・通信は追加しません。
DevToys公式バンドルに専用機能がないことを確認し既定オン。[仕様・制約と検証](docs/cache-control.md)。

### OAuth PKCE生成（Issue #80、2026-10-20 JST）

S256の`code_verifier`・`code_challenge`と、任意の独立した`state`をブラウザー内で生成します。
生成はボタン操作時のみ。既存verifierの確認ではRFC 7636のASCII非予約文字43〜128文字を
厳密に検査し、SHA-256のbase64url（パディングなし）を即時に計算します。
公開RFCテスト例も用意していますが、秘密値としての再利用はできません。

生成verifierは43〜128文字、stateは省略または16〜128文字。`crypto.getRandomValues`の
6ビットから各文字を偏りなく生成し、最短verifierでも258ビットの乱数を使います。
stateの文字数範囲はこのツールの方針で、OAuthのプロトコル上限ではありません。
Web Cryptoが使えない場合に安全でない乱数へ代替しません。ハッシュは最大128バイト・5秒上限。
中止は結果の破棄で、ブラウザー内部のdigest自体は停止できません。

5言語Vapor画面・ライト／ダーク・個別コピー・キャンセル・上限超過の貼り付け拒否に対応。
入力と結果はメモリー内のみで、URL・storage・ログ・通信には含めません。
新規依存・計測・外部フォントは追加しません。認可エンドポイントに接続せず、
stateのセッション関連付けや照合は呼び出し側OAuthクライアントの責任です。
DevToys公式バンドルに専用PKCEワークフローがないことを確認し、既定オンにしています。
[仕様・制約と検証](docs/pkce.md)。

### CORS応答条件チェック（Issue #56）

実リクエストを送らず、記録済みの実応答とOPTIONS応答を別々に貼り付けて条件を確認します。
正確なOrigin、メソッド、credentials: include、CORS非セーフリストのヘッダー名を指定し、
Allow-Origin / Allow-Credentials / Allow-Methods / Allow-Headers / OPTIONSステータスの理由付き表を表示します。
非セーフリスト名は実際の値から利用者が指定し、空欄は対象なしを意味します。
Authorizationの明示許可、credentials時のワイルドカード制限、Vary: Originの参考注意に対応します。

各応答は16 KiB UTF-8・100行、Originは2 KiB、メソッドは32文字、対象名は2 KiB・32項目、
応答リストは128項目まで。上限超過や不正入力はエラーにし、部分結果を確定値として表示しません。
長い入力は800ms遅延・手動適用・中止に対応。入力・結果はメモリ内のみで、明示操作時だけJSON出力します。
実ブラウザーでの成功や安全性は保証せず、リダイレクト・キャッシュ・CSP・通信・Cookieポリシーは対象外です。
新規依存はなく、既存5言語・Vapor・テーマ・フォント配信を利用します。[詳細仕様](docs/cors.md)。

### 日時・JWT・ID・パスワード・OGタグ（Issues #3, #17, #21, #22, #104）

5ツールともブラウザ内で処理し、ユーザー入力や生成結果はメモリにのみ保持します。ユーザー入力をURL・storage・外部APIに送らず、実行時の追加依存ライブラリもありません。Vue 3.6 Vapor Mode画面と日本語・英語・中国語（簡体・繁体）・韓国語の説明ページに対応しています。

- **日時・Unixタイムスタンプ**（#3）: ISO 8601/RFC 3339（必ずオフセットあり、秒小数最大3桁）、符号付きUnix秒（小数最大3桁）、Unixミリ秒（整数）を明示選択。UTC・秒・ミリ秒・IANA地域の表示を並列で確認できます。基準は絶対時刻、タイムゾーンは表示のみ。入力256バイト、地域名80文字、4桁年限定。存在しない日付やDate範囲外を拒否し、曖昧な現地日時を推測しません。
- **JWT閲覧**（#17）: Compact JWTのヘッダー・ペイロードを、厳密なbase64urlとUTF-8 JSONとしてデコード。署名区間はバイナリとして形式検査します。exp・nbf・iatを日時表示し、期限切れ・未有効の参考表示も付けます。**署名・発行者・audience・鍵・期限ポリシーは一切検証せず、クレームは未信頼**。最大64 KiB。トークンの外部照会なし。
- **UUID・ULID**（#21）: Web Cryptoの`crypto.getRandomValues`を使ってUUID v4、RFC 9562 UUID v7、ULIDを生成。1回1～100件で、既存IDの形式・v7/ULIDの埋め込みUTC日時を検査できます。UUID v7の時刻はUnixミリ秒を先頭48ビットに格納。**同一ミリ秒内の単調増加は保証しません**。
- **パスワード・トークン**（#22）: 安全な乱数と拒否サンプリングで各文字を選択し、文字集合（小文字・大文字・数字・記号）を指定。除外文字を設定でき、各選択集合から1文字以上を必ず含めます。16進トークンも生成可能。長さ8～128文字、件数1～20、除外文字128文字、16進トークンは偶数桁限定。強度は文字集合から計算した概算**上限**で、安全性を保証するものではありません。
- **Open Graph/Twitter Cardタグ**（#104）: タイトル・HTTP(S) URL・説明・画像URL・言語などを入力し、`og:*`と`twitter:*`をHTML属性エスケープして生成します。タイトル必須・200文字まで、説明1000文字まで、URL各2048文字まで、入力合計8 KiB。認証情報付きURLや危険なスキームを拒否。プレビューは**テキストのみ**で、外部画像を取得せずSNS側の実レンダリングは保証しません。

DevToysに同種機能がある前者4ツールは既定OFF、Open Graph生成は既定ONです。いずれも実行・コピー・ダウンロードは利用者が操作したときだけ行います。

Base64 テキスト変換は RFC 4648 の標準 Base64（パディングあり）・URL-safe（パディングなし）に対応。デコードでは正規のパディングの有無を許容しますが、空白・不正な文字・未使用ビット・壊れた UTF-8 を拒否します。入力上限は 256 KiB。長い入力は 800ms 後に中断可能な専用 Worker で処理し、最大 5 秒でタイムアウトします。外部依存ライブラリは追加していません。

### 追加ツール（Issues #29, #30, #66, #76, #97）

- **テキスト統計・ケース変換**: UTF-16コード単位・Unicodeコードポイント・拡張書記素・Intl.Segmenterの単語・行・UTF-8バイトを別々に集計。末尾の改行は空行として数えます。トルコ語のIなどは言語に従って変換します。title/camel/snakeは非可逆。入力128KiB、出力512KiBまで。
- **文字列リテラル変換**: JSON・JS（JSON互換の二重引用符のみ）・C（限定エスケープ）・XML（標準5実体と有効な数値参照）・CSV（単一フィールド）・SQL（標準の単引用符二重化）に対応。コードは実行せず、入力64KiB/出力512KiBまで。SQL文字列化はパラメータ化クエリの**代わりにはなりません**。不正なサロゲート・エスケープはエラーです。
- **HTTPステータス・MIME辞典**: 広く使用するHTTPコードとメディアタイプをローカルに収録。用途・分類・拡張子候補・注意点を検索し、MIMEの`; charset=...`を除いて照合。検索128文字・表示20件まで。最新の完全なIANA登録簿ではなく、オンライン照会もしません。
- **Git競合マーカー**: merge形式とdiff3の祖先欄を解析し、ours/theirsの全文コピー・最大4096文字の安全なプレビューを提供。入れ子・閉じ忘れ・不正順序は診断し、自動解決しません。最大256KiB・完全な競合32件。
- **カラーコード変換**: HEX（#RGB/#RGBA/#RRGGBB/#RRGGBBAA）、rgb()/rgba()/hsl()/hsla()数値構文、比較用hsv()/hsva()をsRGBへ変換。8桁HEXは末尾がαです。RGB整数、色相・百分率は小数2桁、αは小数4桁に丸め、復元は非可逆。不正色は拒否。入力128文字。

軽量入力は即時、長いテキストは800ms遅延・手動適用し、Unicode統計・文字列リテラル・競合検査は専用Workerで実行（5秒上限・中止対応）。ツール入力・結果はブラウザのメモリ内のみです。5言語Vapor画面・静的ガイド・テストを用意しています。DevToysに重なるテキスト2件とカラー変換は初期OFFです。

### デザイン・ファイル名ツール（Issues #100, #101, #105, #129, #130）

5ツールともVapor画面、5言語の説明ページ、純粋TypeScript、同一オリジンの既存依存のみで動きます。DevToysとの重複が未確定なため初期設定は保守的にオフ（設定で有効化）。

- **cubic-bezier**: CSSのx制御点は0〜1、y制御点は−5〜5、50〜20000ms。x(t)を42回の二分法で逆算し41点をプロットする近似です。CSS式は小数6桁。アニメーションはprefers-reduced-motionで無効化。
- **グラデーション**: linear/radial、2〜8個の6/8桁HEX色と0〜100%の停止点。順序と同位置の停止点を保持。補間の見た目はブラウザーに依存します。
- **SVGプレースホルダー**: 各辺1〜4096px・積4194304画素以下。ラベルUTF-8最大160バイトをXML 1.0検証・エスケープし、文字色は不透明背景の相対輝度から決定。コピー/SVG保存とクリック時のみPNGラスタ化が可能。スクリプトや外部参照は生成しません。
- **パス文字列変換**: 最大65536バイト・500行・1行1024コード単位。ファイル操作やシェル実行なし。basename/stem/ext、接頭辞・接尾辞・連番・case・区切り変換、Windows予約名/重複候補の警告。表は先頭100件、CSVは全件。CSV出力は数式注入を防ぐため危険な接頭文字を保護。8192文字を超える場合は800msの自動待機と手動反映に切替。
- **パレット**: HSL上の類似色（±30度）・補色（180度）・三色（120度間隔）を2〜8件、CSS変数として出力。知覚均等色差やWCAG合格を保証しません。アルファは入力値をそのまま継承。

追加ランタイム依存は0件。いずれも処理入力はブラウザーのメモリーだけで扱いURL・通信・ストレージには保存しません。

### 追加した文字列・CSSツール（Issues #15, #16, #23, #98, #99）

- **HTMLエンティティ**: エンコードは特殊な5文字 `& < > " '` を対象とし、完全モードでは非ASCIIをUnicode数値実体化します。デコードは有効な10進・16進数値実体と、`amp`/`lt`/`gt`/`quot`/`apos`/`nbsp`/`copy`/`reg`/`trade`/`euro`/`hellip`/`mdash`/`ndash`/`times`/`divide` のみ。知らない実体はそのまま保持します。HTMLとして描画・実行しません。
- **URL文字列のパーセント変換**: `component` は `encodeURIComponent`、`form` は `application/x-www-form-urlencoded`（空白と`+`の相互変換）、`path` はパス区切り`/`を保持します。デコードは不正な%エスケープ・UTF-8をエラーとして拒否します。いずれもURLへ接続せず文字列として処理します。
- **ダミーテキスト**: 固定された架空のフレーズから、Latin/English/日本語/簡体字/繁体字/韓国語の6種類をseed付き擬似乱数で生成。0〜30段落、0〜120文、0〜10,000 Unicodeコードポイントまで、出力上限64KiB。実在人物の住所やプロフィールを生成しません。
- **CSSセレクター詳細度**: CSS Selectors Level 4の**明示した限定サブセット**を解析。ID・クラス・属性・要素・疑似クラス・疑似要素、`:is()`/`:not()`/`:has()`の最大引数、`:where()`のゼロ、`:nth-child(... of ...)`などを扱います。文字4096、セレクター32件、ネスト8階層、トークン256件まで。未対応の関数や親セレクター文脈のない`&`ネストは推定せずエラーにします。
- **HTMLアクセシビリティ検査 (#124)**: 分離したtemplate内でHTMLを解析し、画像alt、入力ラベルや名前、ボタン・リンク名、iframe title、重複ID、見出しレベルの飛びを確認。HTMLはページに挿入・実行せず、外部URLへアクセスしません。入力64KiB、走査1万要素、結果500行まで。上限到達時は不完全な結果と明示します。WCAG適合性の判定、計算後の表示、外部CSS・疑似要素・生成コンテンツの検査はしません。
- **fluid typography**: 最小/最大フォントサイズ 0.5〜256px、画面幅240〜10000px、ルート基準8〜32pxを指定し、線形補間から`clamp(..., calc(...vw + ...rem), ...)`を生成。CSS係数を小数6桁に丸めるため、極小の誤差があります。remの実表示はサイト側のルートフォントに依存します。

文字列エンコードは入力最大64KiB、結果最大512Ki UTF-16コード単位で、長い入力だけ自動800ms遅延適用・手動適用に切り替わります。入力と出力はメモリだけで保持し、通信、保存、HTML実行をしません。すべてVapor Modeのツール画面・5言語辞書・各言語固有の説明ページから利用できます。

DevToys と重なる機能は **設定から明示的に有効にするまで表示・起動されません**。以前の DevToys に含まれていたコントラスト機能も保守的にオフにしています。比較対象と判断根拠は [DevToys overlap policy](docs/devtoys-coverage.md) に記載しています。

入力欄への貼り付け、UTF-8 ファイルの読み込み、用意されたサンプルを利用できます。結果のコピーとダウンロードはボタンを押したときに行います。CSV・ログ・HAR は解析レポートの JSON、集合演算は全結果のテキストをダウンロードします。

ショートカット調査は専用欄にフォーカスしてキーを押すと、公式資料で確認した既定の割り当てを検索します。予約キーは手動・画面上のキーで指定でき、順次押す操作も扱います。PC 上でキーを横取りしているプロセスの検出ではなく、掲載がないキーを未使用と断定しません。現在の収録辞書は権利表示を整えた82件（WebはGitHub18件）です。この82件版の公開は了承済みで、残り298件は別途確認のため収録を保留しています。データ範囲・保留分・Web拡張案・キー配列の扱い・出典と権利の方針は [ショートカット調査](docs/shortcuts.md) に記載しています。

### ファイル・HTTPセキュリティのローカル診断（Issues #128, #90, #88, #65, #54）

- **SRI integrity**: ネットワーク取得は行わず、ローカルファイル（空ファイルも可）または厳密な16進バイト列から SHA-256/384/512 の Base64 ダイジェストとHTMLの利用例を生成。JS/CSS以外の拡張子・16進入力では種別不明の警告を出し、script/link両方の例を提示します。バイト列の違い（改行を含む）は出力に反映。HTML内のリソースURLはダミーなので手動置換が必要です。重複を保守的に見て既定オフ。
- **BOM・改行コード**: UTF-8/UTF-16LE/UTF-16BEを厳密にデコードし、BOMと CRLF/LF/CR を個別に数え、改行全体に占める比率を表示します。BOMなしUTF-16は一部のNUL配置パターンのみ推定（その旨警告）。不明な旧文字コードは推測変換しません。変換を明示操作した場合だけ、BOMなしUTF-8と指定改行へダウンロードします。既定オフ。
- **Magic Bytes**: PNG/JPEG/GIF/PDF/ZIP/GZIP/7z/RAR/SQLite/ELF/MZ/WebP/WAVEとZIP終端候補を静的検査。拡張子・ファイルが宣言するMIME（参考値）と照合します。署名は完全なパーサーや安全性検査ではなく、Polyglotや偽装・不完全なファイルを見逃す可能性があります。
- **User-Agent**: 既知の部分文字列から端末・エンジン・ブラウザ・OS・botを推定します。UA偽装、Windowsの凍結UA、Client Hints未取得などにより真の環境は確定できません。
- **Set-Cookie**: 1行ごとのヘッダーをローカル静的解析し、Cookie一覧表と詳細を表示。Expiresの日付中のカンマを分割せず、SameSite=None/PartitionedのSecure条件、__Host- / __Secure-接頭辞を確認します。Cookie値は直ちに破棄して一覧・JSONコピーに含めません。Cookieは保存・送信しません。

ファイル入力は **8 MiB上限**で8 MiBまでを一度だけ読み込み、処理は中止・タイムアウト可能な同一オリジンWorkerに分離します。UAは8 KiB、Set-Cookieは64 KiB・最大64ヘッダー、SRIの16進入力は64Ki文字までに制限します。いずれも入力・結果をURL/Storageへ格納せず、利用者の操作なしに外部へ送信しません。ライブラリ追加なし、5言語のVapor UIと静的ガイドに対応します。

### 即時・自動・手動の反映

Linux 権限計算は入力に即時反映します。八進モードと権限チェックを相互変換し、setuid・setgid・sticky、明示した対象への symbolic 式、作成時の umask を別々に確認できます。GNU/Linux 用の例示 chmod をコピーできますが実行はしません。対応記法・ディレクトリの特殊ビット・上限は [権限計算の仕様](docs/chmod.md) を参照してください。

| 処理                                | 反映方法                                                           |
| ----------------------------------- | ------------------------------------------------------------------ |
| Linux 権限・CIDR・URL・コントラスト | 入力に即時反映                                                     |
| JSON・Unicode・.env・EXPLAIN・Base64 | 入力合計 8,192 UTF-16 コード単位以下は即時、それを超えると遅延適用 |
| 任意基数・データ容量・CSS・正規化・Slug・Unicode escape | 入力 2,048 UTF-16 コード単位未満は即時、それ以上は800ms遅延・手動選択 |
| HTMLアクセシビリティ検査       | 入力 2,048 UTF-16 コード単位未満は即時、それ以上は800ms遅延・手動選択。走査は400要素ごとに中止可能 |
| CSV・ログ・集合演算・HAR            | Worker 起動を含むため遅延適用                                      |

遅延適用は、入力や処理オプションの変更が止まってから **800ms 後**に実行します。「今すぐ適用」ボタンのバーと残り秒数で待ち時間が分かり、ボタンを押せば待たずに処理します。「自動適用」をオフにすると遅延処理は手動のみになります。この設定は画面共通でブラウザに保存します。即時反映の軽い処理には影響しません。

入力変更時は古い結果をすぐに破棄し、実行中の Worker を中止します。手動適用は予約済みの自動実行を取り消すため二重実行されません。中止後は次の編集または手動適用まで再実行せず、画面移動時には予約タイマーも破棄します。バーは**自動適用までの待ち時間**を示し、解析処理の進捗率ではありません。

VueUse 15 の `useDebounceFn` と `useIntervalFn` を [共通実行処理](src/composables/useToolExecution.ts) で使用しています。入力途中の JSON や正規表現を繰り返し解析しないよう、一定間隔で実行する throttle ではなく、最後の入力から待つ debounce を採用しました。

### 計算の扱いと上限

- CSV・ログ・集合演算・HAR は **Web Worker 内の Rust / WASM** で実行し、キャンセルと最大 30 秒の処理制限を設けています。入力は合計最大 16 MiB、最大 100,000 行または HAR エントリー。CSV は最大 256 列です。プレビューやユニーク値の保持上限に達した場合は、その旨を表示します。
- HAR は **1.2** の `log.entries` を解析します。応答サイズは `headersSize + bodySize` の両方が判明する分だけ合計し、不明件数を別に表示します。ホスト・メディアタイプ別は件数上位 20 グループ、遅いリクエストは上位 20 件です。並行通信の所要時間をページ読み込み時間とみなさず、記録された URL へアクセスしません。
- .env は各入力 **256 KiB / 10,000 行 / 2,000 定義**まで。コメント、任意の `export`、単一・二重引用符の複数行値に対応する限定的な dotenv 形式です。変数展開やシェル実行は行いません。重複は最後の有効な定義を使い、不正な行がある場合は比較が不完全であることを示します。
- URL は **16 KiB / クエリ 200 項目**まで。ホストを持つ絶対 URL を WHATWG URL パーサーで解析し、クエリの順序・重複・`=` のないフラグを保って編集します。相対・opaque URL、制御文字、不正なクエリエンコードは拒否します。URL を開く処理はありません。
- EXPLAIN は PostgreSQL の **FORMAT JSON** を受け付け、**512 KiB / JSON 深さ 64 / 計画ノード 1,000 / 20 文**までです。SQL は実行しません。actual rows と actual time はループあたりの値として表示し、親の時間に含まれる子の時間を合算しません。未知フィールドの大きな数値は字句のまま読み、表示・計算対象の指標で精度を確認します。
- CIDR は BigInt で計算し、`::/0` の `2^128` 個も正確な十進文字列で表示します。IPv4 `/31` はポイントツーポイント、`/32` は単一アドレスとして扱います。IPv6 にブロードキャストや一律の「使用可能ホスト数」は設定しません。
- JSON は各入力最大 **512 KiB / 深さ 64**、結果は最大 2,000 変更です。重複キーと、JavaScript の数値へ変換すると精度が失われる値を拒否します。大きな ID は文字列として扱ってください。差分のパスは JSON Pointer 形式です。
- Unicode は最大 **512 KiB**。全入力を集計し、検出行は最大 1,000 件、可視化プレビューは最大 20,000 文字です。検出された文字は言語や絵文字に必要な場合があり、自動削除はしません。
- コントラスト判定は `#RGB` / `#RRGGBB` を受け付け、丸める前の比率で判定します。
- Base64 は UTF-8 テキストに限定した RFC 4648 変換で、入力上限 **256 KiB**。標準形式と URL-safe 形式のアルファベットを区別し、不正な UTF-8 や孤立した UTF-16 サロゲートを拒否します。長い入力は専用 Worker で処理します。

- データ容量換算はSI（1000倍）とIEC（1024倍）を区別し、整数／小数をBigInt分数として計算します。入力は最大96文字・小数部24桁。出力は小数24桁で打ち切り、非終端の端数は **≈** を表示します。bit/ByteとSI/IEC、転送速度を区別します。
- 任意基数整数変換（#4）は2・8・10・16・36進数の符号付き整数をBigIntで正確に変換します。入力は最大 **4 KiB**、先頭ゼロは正規化します。基数は選択式で、数字は大文字・小文字を区別しません。接頭辞・空白・区切り・小数・固定ビット幅は扱いません。DevToysの基数変換と重なるため初期設定はオフです。
- CSS単位換算はroot/要素フォントサイズとviewport幅/高さを明示し、すべてCSS pxを基準に計算します。数値の絶対値は最大1,000,000、フォント/画面寸法は正数。表示は小数6桁に丸め、近似には **≈** を付けます。%、コンテナクエリ・自動解決は非対応です。
- Unicode正規化・Slug・エスケープ変換は入力最大 **16 KiB**、正規化のコードポイント表は各方式32点、エスケープ表は64点までです。Slugは非空100行まで。ASCII Slugは言語別の翻字辞書を持たず、復元可能とも保証しません。エスケープのデコードは指定形式の完全な表記のみを受け付け、不正値・孤立サロゲートを拒否します。

詳細な数値の意味、切り詰め条件、対応しない入力は [計算仕様](docs/devtoys-coverage.md#calculation-semantics-and-limits) と実装内の型定義を参照してください。ログの正規表現には Rust の `regex` 構文を使い、先読み・後読み・後方参照は対応しません。

## データと通信

入力と処理結果はメモリ内に保持します。ツールを切り替えるかページを再読み込みすると破棄されます。入力を URL、リクエスト本文、Cookie、localStorage、sessionStorage に書き込みません。アクセス解析・テレメトリー・解析用 Cookie は使用しません。入力・結果を含む外部送信を行わず、ツールの処理に外部 API や実行時のフォント CDN も使用しません。

一方、サイトを表示するための **HTML・JavaScript・CSS・WASM・画像・フォントの通常の GET** は GitHub Pages に発生します。フォントは言語と表示文字の範囲に応じて、あらかじめ生成した固定 URL のファイルを読み込みます。入力文面を送るサブセット API はありません。サイトと未取得の追加アセットを読み込むには接続が必要です。ソースやライセンスのリンクは、利用者が選んだときに開きます。

ブラウザへの保存は `army-knife:preferences:v1` という localStorage キーの次の項目だけです。

| 項目           | 内容                                                        |
| -------------- | ----------------------------------------------------------- |
| `version`      | 設定データの形式。現在は `1`                                |
| `locale`       | UI 言語                                                     |
| `theme`        | `light` / `dark` / `system`                                 |
| `enabledTools` | 有効な既知のツール ID                                       |
| `favorites`    | お気に入りの既知のツール ID                                 |
| `knownTools`   | その版で利用可能だったツール ID。追加ツールの設定移行に使用 |
| `autoApply`    | 遅延処理を自動で適用するか。初期値は `true`                 |

以前の設定を読み込むと、新しい補完ツールを有効にし、既存ツールの無効設定・お気に入り・テーマ・言語を維持します。意図的に全ツールをオフにした設定はそのまま維持します。新しい DevToys 重複ツールを自動で有効にすることはありません。

ストレージが使えない場合も、設定をメモリ内で扱って動作します。アプリには同一オリジンのアセットのみを許す CSP を設定し、CI では入力マーカーの通信への混入、外部リクエスト、WebSocket、入力のストレージ保存を検査します。公開ホストでも同じ通信方針です。具体的な検査範囲は [Testing and deployment](docs/testing.md) に記載しています。

## 言語とフォント

| UI 言語  | UI フォント           | 配信するコードフォント |
| -------- | --------------------- | ---------------------- |
| 日本語   | Noto Sans JP Variable | Army Knife Mono J      |
| English  | Noto Sans Variable    | Army Knife Mono J      |
| 简体中文 | Noto Sans SC Variable | Army Knife Mono SC     |
| 繁體中文 | Noto Sans TC Variable | Army Knife Mono TC     |
| 한국어   | Noto Sans KR Variable | Army Knife Mono K      |

コードフォントは Sarasa Mono の地域別書体をもとに、**Army Knife Mono** という別の内部名へ変更した WOFF2 サブセットです。英語は J のラテン文字部分を共有します。元の文字範囲を保つよう分割し、CSS の `unicode-range` で必要なファイルを配信します。各言語向けのシステムフォントと汎用フォントもフォールバックに指定しています。

フォントはアプリの MIT ライセンスとは別に **SIL Open Font License 1.1** で配布します。原文の著作権・ライセンス、Reserved Font Name、改変後の命名を扱い、チェックサムを固定したソースから生成・検証します。方式、制約、配信ファイルの検査は [フォント設計](docs/fonts.md)、帰属は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を参照してください。

## 開発環境のセットアップ

### Vue 3.6 RC と Vapor

Vue と関連コンパイラー・テスト用 server renderer は **3.6.0-rc.11** にそろえて固定しています。アプリのシェルと設定ダイアログは VDOM、すべてのツール画面と共通入出力部品は `<script setup vapor>` です。`vaporInteropPlugin` で既存 shadcn-vue / Reka UI と相互運用します。

vue-i18n 11 の `useI18n()` は VDOM のコンポーネントインスタンスを前提とするため、Vapor 内では [useAppI18n](src/i18n/useAppI18n.ts) からアプリ共通のリアクティブな Composer を利用します。ローカルスコープの翻訳や `$t` への依存はありません。

`pnpm verify:vapor` は実際のツール SFC が Vapor にコンパイルされることを検査し、本番コンパイルしたフィクスチャを DOM 環境で実行して、非同期コンポーネント、props・events・slots、入力、5 言語、破棄・再マウントを確認します。RC の更新時にもこの検査とブラウザテストを通してください。設計上 VDOM と相互運用ランタイムも配信するため、アプリ全体が Vapor 単独の最小ランタイムになる構成ではありません。

一次資料: [Vue 3.6 RC / Vapor の相互運用](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.1)、[採用 RC](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.11)、[vue-i18n の Vapor 対応状況](https://github.com/intlify/vue-i18n/issues/2234)。

CI と同じ基準は Node.js **24.19.0**、pnpm **11.25.0**、Rust **1.99.0**、Python **3.12.12** です。Git、rustup、Python の venv を利用できる環境を用意してください。

Vite+ **1.1.0** はプロジェクトの依存に固定されています。以下の `pnpm` スクリプトはローカルの `vp` を呼ぶため、グローバル CLI のインストールは必須ではありません。[Vite+ の公式説明](https://viteplus.dev/guide/local-cli) も参照できます。

以下は Linux / macOS 向けのコマンドです。

```sh
git clone https://github.com/H4M4CHi-ttr/army-knife.git
cd army-knife
pnpm install --frozen-lockfile

rustup toolchain install 1.99.0 --profile minimal --component clippy --target wasm32-unknown-unknown
export RUSTUP_TOOLCHAIN=1.99.0
cargo install wasm-bindgen-cli --version 0.2.129 --locked
pnpm build:wasm

python3.12 -m venv .cache/font-venv
. .cache/font-venv/bin/activate
python -m pip install --requirement scripts/requirements-fonts.txt
pnpm build:fonts
python scripts/build-fonts.py --check

pnpm dev
```

開発サーバーに表示された URL の `/army-knife/` を開きます。通常は `http://localhost:5173/army-knife/` です。Windows のフォント生成手順は [フォント設計](docs/fonts.md#building) にあります。

初回のフォント生成では大きなソースアーカイブを取得します。以後は `.cache/fonts/` と `public/fonts/` を検証して再利用します。これらのダウンロードはビルド時に行われ、利用者の入力を含みません。Rust を変更したら `pnpm build:wasm`、フォントのロックや生成処理を変更したら `pnpm build:fonts` を再実行してください。生成した WASM・フォントは Git にコミットせず、CI でも生成します。

## ビルドと品質検証

WASM とフォントを生成した状態で、以下を実行します。

```sh
cargo test --manifest-path crates/army-knife-core/Cargo.toml --locked
cargo clippy --manifest-path crates/army-knife-core/Cargo.toml --all-targets --locked -- -D warnings
pnpm test:wasm
pnpm typecheck
pnpm test
pnpm verify:vapor
pnpm build
pnpm verify:dist
```

`pnpm test` は Vite+ のテストランナーで、計算処理、設定保存・移行、自動・手動適用、Vue アプリの統合、Worker 制御などを確認します。`test:wasm` は実際にコンパイルされた WASM を読み込んで実行します。`verify:vapor` は Vapor の実コンパイルと相互運用、`verify:dist` は公開ディレクトリのアセット参照、CSP、WASM、フォント、ライセンスを検査します。

production build のブラウザ検査は次のコマンドです。

```sh
pnpm exec playwright install --with-deps chromium firefox
pnpm test:e2e
```

Chromium / Firefox × desktop / small の 4 プロジェクトが、`127.0.0.1:4173/army-knife/` の専用プレビューを起動して検査します。実 WASM、各言語の実フォント、設定、キーボード操作、モバイル幅、データを送信しないことを対象にしています。通常のプレビューは `pnpm preview` で起動できます。

GitHub Actions でも同じ品質ゲートを実行し、ブラウザ検査を実行した run は成功時も HTML レポートとレビュー用スクリーンショットを artifact に保存します。失敗時は trace も保存します。現在の実行結果はリポジトリの **Actions** で確認してください。

## GitHub Pages への公開

1. リポジトリの **Settings → Pages** を開きます。
2. **Build and deployment → Source** を **GitHub Actions** に設定します。
3. `main` に変更を push するか、**Actions → Test and deploy Pages → Run workflow** で `main` を選択します。
4. quality と deploy の両ジョブが成功したら、deployment の出力 URL を開きます。

[ワークフロー](.github/workflows/ci.yml) は pull request・`main` への push・手動実行でテストします。**成功した `main` の production build だけを Pages に渡します。** PR や他のブランチからは公開しません。Pages が未設定の場合は設定を自動変更せず、デプロイ段階で失敗します。

Pages 用のベースパスは `/army-knife/` です。各ツールは `/army-knife/ja/tools/cidr/` のような通常 URL で直接開けます。5 言語それぞれの実 HTML に説明・使い方・例があり、同じページでツールを操作できます。旧 `#/tool/cidr` リンクも対応する通常ページへ移動します。無効にしたツールは説明だけ閲覧でき、操作には設定での有効化が必要です。[URL・静的生成の設計](docs/static-pages.md)、[GitHub の公式手順](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) と [CI の詳細](docs/testing.md#pages-deployment-and-permissions) を参照してください。

## ドキュメントとライセンス

- [DevToys との重複方針・計算仕様](docs/devtoys-coverage.md)
- [多言語フォントの生成・配信・ライセンス](docs/fonts.md)
- [Vue 3.6 RC・Vapor の構成と互換性](docs/vapor.md)
- [テスト・レビュー用 artifact・Pages デプロイ](docs/testing.md)
- [ショートカット調査のデータ・入力・出典](docs/shortcuts.md)
- [アプリケーションの MIT ライセンス](LICENSE)
- [第三者ソフトウェアとフォントの帰属](THIRD_PARTY_NOTICES.md)

本プロジェクトは DevToys の独立した補完ツールで、DevToys の公式配布物ではありません。


### Large text and paste safety

CSV, logs, sets, HAR and other text tools share a bounded input component.
Below 128 Ki UTF-16 code units, input behaves as an ordinary editable textarea.
At 128 Ki or more, the full string remains **in memory for analysis**, but the
textarea becomes a **read-only 2,048-character preview**. Use **Replace text**
to paste another input, or download the full original text to edit it externally
before reimporting. Nothing is sent to a remote service.

Large pastes are intercepted *before* the browser inserts megabytes into a
textarea; files and exact UTF-8 byte checks are handled in a same-origin Worker.
WASM requests also perform the expensive byte-size check in their Worker,
before loading WASM. The UI thread only checks the cheap character-count lower
bound. Values above the per-tool input cap are refused, and the 800 ms delayed /
manual execution controls still apply. Worker jobs are aborted on navigation
and when newer input supersedes them.

**Trade-off:** For text above the preview threshold, full inline editing is
intentionally unavailable. Use a local editor and reimport the file. The app
keeps the full data in a reactive reference, so this is **not** a streaming
parser or an unlimited-file mode. The 16 MiB WASM cap and smaller tool-specific
caps remain in effect. Large result downloads are intentionally user-initiated.

```
pnpm test:e2e        # includes native textarea vs bounded paste timing attachments
pnpm test            # includes local worker limit and cancellation tests
```
The browser timing artifact is a diagnostic measurement rather than a fixed
pass/fail latency threshold because browsers and CI runners vary.

## 10 local-first inspectors and converters (October 2026)

The following developer tools execute entirely in the browser. They do not submit pasted text,
files, credentials or results to remote services. The toolbar can load synthetic examples and
copy/download reports explicitly. These tools use the existing Vue 3.6 Vapor execution controls,
including immediate small-input updates, delayed/manual larger-input updates and cancellable workers.
Sitemap XML uses the browser's inert `DOMParser` on the UI thread (64 KiB maximum); no external
XML DTD, network fetch or crawler is allowed.

| Issue | Tool | Main behavior and limitations |
| --- | --- | --- |
| #35 | NDJSON / JSONL inspector | Per-line validity, type/key distribution; invalid lines do not discard valid rows |
| #36 | JSON Pointer flatten/restore | Typed RFC 6901 node list preserves empty objects, arrays and numeric keys |
| #38 | CSV → SQL INSERT | Strict ASCII identifiers, CSV quoting, dialect quoting, explicit NULL marker, batches; output is **not executed** |
| #41 | SQLite EXPLAIN QUERY PLAN | Four-column pipe/TSV or JSON input; counts SCAN/SEARCH/TEMP B-TREE and shows parent hierarchy; no database connection |
| #49 | Structured JSONL log inspector | Counts levels/services; optional exact requestId/traceId filter and time ordering; missing times are reported |
| #51 | Stack trace grouping | JS, Python, Java, .NET frame signatures. Noncryptographic fingerprints omit paths/messages; no source map resolution |
| #63 | robots.txt rule tester | Simulated user agent and path with Allow/Disallow, '*' and '$'. Not an exact crawler implementation; percent-encoded paths compared verbatim |
| #64 | sitemap.xml inspector | urlset and sitemapindex XML, URL/host/duplicate counts and lastmod checks; no crawling |
| #68 | ISO 8601 duration | Calendar years/months separated from fixed seconds, UTC reference arithmetic; local DST and ISO intervals out of scope |
| #112 | PostgreSQL DSN inspector | PostgreSQL URL and keyword-value syntax with secrets redacted in every output; no connection attempt |

For SQL generation, PostgreSQL uses explicit `E'…'` strings, SQLite uses doubled quotes, and
MySQL values use `CONVERT(0x… USING utf8mb4)` so backslashes and quote combinations do not
depend on the connection's `SQL_MODE`. Invalid UTF-16 surrogate input is rejected.

The standard limits are **64 KiB UTF-8 input** (JSON Pointer restore: **128 KiB**),
**2,000 lines/records or nodes where applicable**, **100 preview rows** and
**128 KiB exported output**. Larger records or unsupported syntax fail explicitly rather than
silently producing a complete-looking but truncated report. There are no new runtime dependencies;
five UI languages, localized static guides and regression tests ship with these tools.

The 2026-10-27 JST scheduled task completes this previously open PR before starting another.
See [precise semantics, input bounds, privacy and review coverage](docs/backlog.md).
