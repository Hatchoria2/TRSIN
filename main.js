// main.js
const KYUSHU_LOOP_STATIONS = [
  // 鹿児島本線（博多 → 鹿児島中央 全駅）
  { name: "博多", kana: "はかた", line: "鹿児島本線", expressStop: true, isTerminal: true },
  { name: "竹下", kana: "たけした", line: "鹿児島本線", expressStop: false },
  { name: "笹原", kana: "ささばる", line: "鹿児島本線", expressStop: false },
  { name: "南福岡", kana: "みなみふくおか", line: "鹿児島本線", expressStop: false, isTerminal: true },
  { name: "春日", kana: "かすが", line: "鹿児島本線", expressStop: false },
  { name: "大野城", kana: "おおのじょう", line: "鹿児島本線", expressStop: false },
  { name: "水城", kana: "みずき", line: "鹿児島本線", expressStop: false },
  { name: "都府楼南", kana: "とふろうみなみ", line: "鹿児島本線", expressStop: false },
  { name: "二日市", kana: "ふつかいち", line: "鹿児島本線", expressStop: true },
  { name: "天拝山", kana: "てんぱいざん", line: "鹿児島本線", expressStop: false },
  { name: "原田", kana: "はるだ", line: "鹿児島本線", expressStop: false },
  { name: "けやき台", kana: "けやきだい", line: "鹿児島本線", expressStop: false },
  { name: "基山", kana: "きやま", line: "鹿児島本線", expressStop: false },
  { name: "弥生が丘", kana: "やよいがおか", line: "鹿児島本線", expressStop: false },
  { name: "田代", kana: "たしろ", line: "鹿児島本線", expressStop: false },
  { name: "鳥栖", kana: "とす", line: "鹿児島本線", expressStop: true, isTerminal: true },
  { name: "肥前旭", kana: "ひぜんあさひ", line: "鹿児島本線", expressStop: false },
  { name: "久留米", kana: "くるめ", line: "鹿児島本線", expressStop: true, isTerminal: true },
  { name: "荒木", kana: "あらき", line: "鹿児島本線", expressStop: false },
  { name: "西牟田", kana: "にしむた", line: "鹿児島本線", expressStop: false },
  { name: "羽犬塚", kana: "はいぬづか", line: "鹿児島本線", expressStop: true },
  { name: "筑後船小屋", kana: "ちくごふなごや", line: "鹿児島本線", expressStop: false },
  { name: "瀬高", kana: "せたか", line: "鹿児島本線", expressStop: true },
  { name: "南瀬高", kana: "みなみせたか", line: "鹿児島本線", expressStop: false },
  { name: "渡瀬", kana: "わたぜ", line: "鹿児島本線", expressStop: false },
  { name: "吉野", kana: "よしの", line: "鹿児島本線", expressStop: false },
  { name: "銀水", kana: "ぎんすい", line: "鹿児島本線", expressStop: false },
  { name: "大牟田", kana: "おおむた", line: "鹿児島本線", expressStop: true, isTerminal: true },
  { name: "荒尾", kana: "あらお", line: "鹿児島本線", expressStop: true },
  { name: "南荒尾", kana: "みなみあらお", line: "鹿児島本線", expressStop: false },
  { name: "長洲", kana: "ながす", line: "鹿児島本線", expressStop: true },
  { name: "大野下", kana: "おおのしも", line: "鹿児島本線", expressStop: false },
  { name: "玉名", kana: "たまな", line: "鹿児島本線", expressStop: true },
  { name: "肥後伊倉", kana: "ひごいくら", line: "鹿児島本線", expressStop: false },
  { name: "木葉", kana: "このは", line: "鹿児島本線", expressStop: false },
  { name: "田原坂", kana: "たばるざか", line: "鹿児島本線", expressStop: false },
  { name: "植木", kana: "うえき", line: "鹿児島本線", expressStop: false },
  { name: "西里", kana: "にしさと", line: "鹿児島本線", expressStop: false },
  { name: "崇城大学前", kana: "そうじょうだいがくまえ", line: "鹿児島本線", expressStop: false },
  { name: "上熊本", kana: "かみくまもと", line: "鹿児島本線", expressStop: true },
  { name: "熊本", kana: "くまもと", line: "鹿児島本線", expressStop: true, isTerminal: true },
  { name: "西熊本", kana: "にしくまもと", line: "鹿児島本線", expressStop: false },
  { name: "川尻", kana: "かわしり", line: "鹿児島本線", expressStop: false },
  { name: "富合", kana: "とみあい", line: "鹿児島本線", expressStop: false },
  { name: "宇土", kana: "うと", line: "鹿児島本線", expressStop: false },
  { name: "松橋", kana: "まつばせ", line: "鹿児島本線", expressStop: true },
  { name: "小川", kana: "おがわ", line: "鹿児島本線", expressStop: false },
  { name: "有佐", kana: "ありさ", line: "鹿児島本線", expressStop: false },
  { name: "千丁", kana: "せんちょう", line: "鹿児島本線", expressStop: false },
  { name: "新八代", kana: "しんやつしろ", line: "鹿児島本線", expressStop: true },
  { name: "八代", kana: "やつしろ", line: "鹿児島本線", expressStop: true, isTerminal: true },
  { name: "肥後高田", kana: "ひごこうだ", line: "鹿児島本線", expressStop: false },
  { name: "日奈久温泉", kana: "ひなぐおんせん", line: "鹿児島本線", expressStop: false },
  { name: "肥後二見", kana: "ひごふたみ", line: "鹿児島本線", expressStop: false },
  { name: "上田浦", kana: "かみたのうら", line: "鹿児島本線", expressStop: false },
  { name: "たのうら御立岬公園", kana: "たのうらおたちみさきこうえん", line: "鹿児島本線", expressStop: false },
  { name: "肥後田浦", kana: "ひごたのうら", line: "鹿児島本線", expressStop: false },
  { name: "海浦", kana: "うみのうら", line: "鹿児島本線", expressStop: false },
  { name: "佐敷", kana: "さしき", line: "鹿児島本線", expressStop: true },
  { name: "湯浦", kana: "ゆのうら", line: "鹿児島本線", expressStop: false },
  { name: "津奈木", kana: "つなぎ", line: "鹿児島本線", expressStop: false },
  { name: "新水俣", kana: "しんみなまた", line: "鹿児島本線", expressStop: false },
  { name: "水俣", kana: "みなまた", line: "鹿児島本線", expressStop: true },
  { name: "袋", kana: "ふくろ", line: "鹿児島本線", expressStop: false },
  { name: "米ノ津", kana: "こめのつ", line: "鹿児島本線", expressStop: false },
  { name: "出水", kana: "いずみ", line: "鹿児島本線", expressStop: true },
  { name: "西出水", kana: "にしいずみ", line: "鹿児島本線", expressStop: false },
  { name: "高尾野", kana: "たかおの", line: "鹿児島本線", expressStop: false },
  { name: "野田郷", kana: "のだごう", line: "鹿児島本線", expressStop: false },
  { name: "折口", kana: "おりぐち", line: "鹿児島本線", expressStop: false },
  { name: "阿久根", kana: "あくね", line: "鹿児島本線", expressStop: true },
  { name: "牛ノ浜", kana: "うしのはま", line: "鹿児島本線", expressStop: false },
  { name: "薩摩大川", kana: "さつまおおかわ", line: "鹿児島本線", expressStop: false },
  { name: "西方", kana: "にしかた", line: "鹿児島本線", expressStop: false },
  { name: "薩摩高城", kana: "さつまたき", line: "鹿児島本線", expressStop: false },
  { name: "草道", kana: "くさみち", line: "鹿児島本線", expressStop: false },
  { name: "上川内", kana: "かみせんだい", line: "鹿児島本線", expressStop: false },
  { name: "川内", kana: "せんだい", line: "鹿児島本線", expressStop: true, isTerminal: true },
  { name: "隈之城", kana: "くまのじょう", line: "鹿児島本線", expressStop: false },
  { name: "木場茶屋", kana: "こばんちゃや", line: "鹿児島本線", expressStop: false },
  { name: "串木野", kana: "くしきの", line: "鹿児島本線", expressStop: true },
  { name: "神村学園前", kana: "かみむらがくえんまえ", line: "鹿児島本線", expressStop: false },
  { name: "市来", kana: "いちき", line: "鹿児島本線", expressStop: false },
  { name: "湯之元", kana: "ゆのもと", line: "鹿児島本線", expressStop: true },
  { name: "東市来", kana: "ひがしいちき", line: "鹿児島本線", expressStop: false },
  { name: "伊集院", kana: "いじゅういん", line: "鹿児島本線", expressStop: true },
  { name: "薩摩松元", kana: "さつままつもと", line: "鹿児島本線", expressStop: false },
  { name: "上伊集院", kana: "かみいじゅういん", line: "鹿児島本線", expressStop: false },
  { name: "広木", kana: "ひろき", line: "鹿児島本線", expressStop: false },
  { name: "鹿児島中央", kana: "かごしまちゅうおう", line: "鹿児島本線", expressStop: true, isTerminal: true },

  // 日豊本線（鹿児島 → 宮崎 → 大分 → 小倉 全駅）
  { name: "鹿児島", kana: "かごしま", line: "日豊本線", expressStop: true },
  { name: "仙巌園", kana: "せんがんえん", line: "日豊本線", expressStop: false },
  { name: "竜ヶ水", kana: "りゅうがみず", line: "日豊本線", expressStop: false },
  { name: "重富", kana: "しげとみ", line: "日豊本線", expressStop: false },
  { name: "姶良", kana: "あいら", line: "日豊本線", expressStop: false },
  { name: "帖佐", kana: "ちょうさ", line: "日豊本線", expressStop: true },
  { name: "錦江", kana: "きんこう", line: "日豊本線", expressStop: false },
  { name: "加治木", kana: "かじき", line: "日豊本線", expressStop: true },
  { name: "隼人", kana: "はやと", line: "日豊本線", expressStop: true },
  { name: "国分", kana: "こくぶ", line: "日豊本線", expressStop: true },
  { name: "霧島神宮", kana: "きりしまじんぐう", line: "日豊本線", expressStop: true },
  { name: "北永野田", kana: "きたながのだ", line: "日豊本線", expressStop: false },
  { name: "大隅大川原", kana: "おおすみおおかわら", line: "日豊本線", expressStop: false },
  { name: "北俣", kana: "きたまた", line: "日豊本線", expressStop: false },
  { name: "財部", kana: "たからべ", line: "日豊本線", expressStop: false },
  { name: "五十市", kana: "いそいち", line: "日豊本線", expressStop: false },
  { name: "西都城", kana: "にしみやこのじょう", line: "日豊本線", expressStop: true },
  { name: "都城", kana: "みやこのじょう", line: "日豊本線", expressStop: true, isTerminal: true },
  { name: "三股", kana: "みまた", line: "日豊本線", expressStop: true },
  { name: "餅原", kana: "もちばる", line: "日豊本線", expressStop: false },
  { name: "山之口", kana: "やまのくち", line: "日豊本線", expressStop: false },
  { name: "青井岳", kana: "あおいだけ", line: "日豊本線", expressStop: false },
  { name: "田野", kana: "たの", line: "日豊本線", expressStop: true },
  { name: "日向沓掛", kana: "ひゅうがくつかけ", line: "日豊本線", expressStop: false },
  { name: "清武", kana: "きよたけ", line: "日豊本線", expressStop: true },
  { name: "加納", kana: "かのう", line: "日豊本線", expressStop: false },
  { name: "南宮崎", kana: "みなみみやざき", line: "日豊本線", expressStop: true, isTerminal: true },
  { name: "宮崎", kana: "みやざき", line: "日豊本線", expressStop: true, isTerminal: true },
  { name: "宮崎神宮", kana: "みやざきじんぐう", line: "日豊本線", expressStop: false },
  { name: "蓮ヶ池", kana: "はすがいけ", line: "日豊本線", expressStop: false },
  { name: "日向住吉", kana: "ひゅうがすみよし", line: "日豊本線", expressStop: false },
  { name: "佐土原", kana: "さどわら", line: "日豊本線", expressStop: true },
  { name: "日向新富", kana: "ひゅうがしんとみ", line: "日豊本線", expressStop: false },
  { name: "高鍋", kana: "たかなべ", line: "日豊本線", expressStop: true },
  { name: "川南", kana: "かわみなみ", line: "日豊本線", expressStop: false },
  { name: "都農", kana: "つの", line: "日豊本線", expressStop: true },
  { name: "東都農", kana: "ひがしつの", line: "日豊本線", expressStop: false },
  { name: "美々津", kana: "みみつ", line: "日豊本線", expressStop: false },
  { name: "南日向", kana: "みなみひゅうが", line: "日豊本線", expressStop: false },
  { name: "財光寺", kana: "ざいこうじ", line: "日豊本線", expressStop: false },
  { name: "日向市", kana: "ひゅうがし", line: "日豊本線", expressStop: true },
  { name: "門川", kana: "かどがわ", line: "日豊本線", expressStop: true },
  { name: "土々呂", kana: "ととろ", line: "日豊本線", expressStop: false },
  { name: "旭ヶ丘", kana: "あさひがおか", line: "日豊本線", expressStop: false },
  { name: "南延岡", kana: "みなみのべおか", line: "日豊本線", expressStop: true },
  { name: "延岡", kana: "のべおか", line: "日豊本線", expressStop: true, isTerminal: true },
  { name: "北延岡", kana: "きたのべおか", line: "日豊本線", expressStop: false },
  { name: "日向長井", kana: "ひゅうがながい", line: "日豊本線", expressStop: false },
  { name: "北川", kana: "きたがわ", line: "日豊本線", expressStop: false },
  { name: "市棚", kana: "いちたな", line: "日豊本線", expressStop: false },
  { name: "宗太郎", kana: "そうたろう", line: "日豊本線", expressStop: false },
  { name: "重岡", kana: "しげおか", line: "日豊本線", expressStop: false },
  { name: "直川", kana: "なおかわ", line: "日豊本線", expressStop: false },
  { name: "直見", kana: "なおみ", line: "日豊本線", expressStop: false },
  { name: "上岡", kana: "かみおか", line: "日豊本線", expressStop: false },
  { name: "佐伯", kana: "さいき", line: "日豊本線", expressStop: true, isTerminal: true },
  { name: "海崎", kana: "かいざき", line: "日豊本線", expressStop: false },
  { name: "狩生", kana: "かりう", line: "日豊本線", expressStop: false },
  { name: "浅海井", kana: "あざむい", line: "日豊本線", expressStop: false },
  { name: "日代", kana: "ひしろ", line: "日豊本線", expressStop: false },
  { name: "津久見", kana: "つくみ", line: "日豊本線", expressStop: true },
  { name: "臼杵", kana: "うすき", line: "日豊本線", expressStop: true },
  { name: "上臼杵", kana: "かみうすき", line: "日豊本線", expressStop: false },
  { name: "熊崎", kana: "くまさき", line: "日豊本線", expressStop: false },
  { name: "下ノ江", kana: "したのえ", line: "日豊本線", expressStop: false },
  { name: "佐志生", kana: "さしう", line: "日豊本線", expressStop: false },
  { name: "幸崎", kana: "こうざき", line: "日豊本線", expressStop: false },
  { name: "坂ノ市", kana: "さかのいち", line: "日豊本線", expressStop: false },
  { name: "大在", kana: "おおざい", line: "日豊本線", expressStop: false },
  { name: "鶴崎", kana: "つるさき", line: "日豊本線", expressStop: true },
  { name: "高城", kana: "たかじょう", line: "日豊本線", expressStop: false },
  { name: "牧", kana: "まき", line: "日豊本線", expressStop: false },
  { name: "大分", kana: "おおいた", line: "日豊本線", expressStop: true, isTerminal: true },
  { name: "西大分", kana: "にしおおいた", line: "日豊本線", expressStop: false },
  { name: "東別府", kana: "ひがしべっぷ", line: "日豊本線", expressStop: false },
  { name: "別府", kana: "べっぷ", line: "日豊本線", expressStop: true, isTerminal: true },
  { name: "別府大学", kana: "べっぷだいがく", line: "日豊本線", expressStop: false },
  { name: "亀川", kana: "かめがわ", line: "日豊本線", expressStop: true },
  { name: "豊後豊岡", kana: "ぶんごとよおか", line: "日豊本線", expressStop: false },
  { name: "暘谷", kana: "ようこく", line: "日豊本線", expressStop: false },
  { name: "日出", kana: "ひじ", line: "日豊本線", expressStop: false },
  { name: "大神", kana: "おおが", line: "日豊本線", expressStop: false },
  { name: "杵築", kana: "きつき", line: "日豊本線", expressStop: true },
  { name: "中山香", kana: "なかやまが", line: "日豊本線", expressStop: false },
  { name: "立石", kana: "たていし", line: "日豊本線", expressStop: false },
  { name: "西屋敷", kana: "にしやしき", line: "日豊本線", expressStop: false },
  { name: "宇佐", kana: "うさ", line: "日豊本線", expressStop: true },
  { name: "豊前善光寺", kana: "ぶぜんぜんこうじ", line: "日豊本線", expressStop: false },
  { name: "柳ヶ浦", kana: "やなぎがうら", line: "日豊本線", expressStop: true },
  { name: "豊前長洲", kana: "ぶぜんながす", line: "日豊本線", expressStop: false },
  { name: "天津", kana: "あまつ", line: "日豊本線", expressStop: false },
  { name: "今津", kana: "いまづ", line: "日豊本線", expressStop: false },
  { name: "東中津", kana: "ひがしなかつ", line: "日豊本線", expressStop: false },
  { name: "中津", kana: "なかつ", line: "日豊本線", expressStop: true, isTerminal: true },
  { name: "吉富", kana: "よしとみ", line: "日豊本線", expressStop: false },
  { name: "三毛門", kana: "みけかど", line: "日豊本線", expressStop: false },
  { name: "宇島", kana: "うのしま", line: "日豊本線", expressStop: true },
  { name: "豊前松江", kana: "ぶぜんしょうえ", line: "日豊本線", expressStop: false },
  { name: "椎田", kana: "しいだ", line: "日豊本線", expressStop: false },
  { name: "築城", kana: "ついき", line: "日豊本線", expressStop: false },
  { name: "新田原", kana: "しんでんばる", line: "日豊本線", expressStop: false },
  { name: "南行橋", kana: "みなみゆくはし", line: "日豊本線", expressStop: false },
  { name: "行橋", kana: "ゆくはし", line: "日豊本線", expressStop: true, isTerminal: true },
  { name: "小波瀬西工大前", kana: "おばせにしこうだいまえ", line: "日豊本線", expressStop: false },
  { name: "苅田", kana: "かんだ", line: "日豊本線", expressStop: false },
  { name: "朽網", kana: "くさみ", line: "日豊本線", expressStop: false },
  { name: "下曽根", kana: "しもそね", line: "日豊本線", expressStop: false },
  { name: "安部山公園", kana: "あべやまこうえん", line: "日豊本線", expressStop: false },
  { name: "城野", kana: "じょうの", line: "日豊本線", expressStop: false },
  { name: "南小倉", kana: "みなみこくら", line: "日豊本線", expressStop: false },
  { name: "西小倉", kana: "にしこくら", line: "日豊本線", expressStop: false },
  { name: "小倉", kana: "こくら", line: "日豊本線", expressStop: true, isTerminal: true },

  // 鹿児島本線（小倉 → 博多 全駅）
  { name: "九州工大前", kana: "きゅうしゅうこうだいまえ", line: "鹿児島本線", expressStop: false },
  { name: "戸畑", kana: "とばた", line: "鹿児島本線", expressStop: true },
  { name: "枝光", kana: "えだみつ", line: "鹿児島本線", expressStop: false },
  { name: "スペースワールド", kana: "すぺーすわーるど", line: "鹿児島本線", expressStop: false },
  { name: "八幡", kana: "やはた", line: "鹿児島本線", expressStop: true },
  { name: "黒崎", kana: "くろさき", line: "鹿児島本線", expressStop: true, isTerminal: true },
  { name: "陣原", kana: "じんのはる", line: "鹿児島本線", expressStop: false },
  { name: "折尾", kana: "おりお", line: "鹿児島本線", expressStop: true, isTerminal: true },
  { name: "水巻", kana: "みずまき", line: "鹿児島本線", expressStop: false },
  { name: "遠賀川", kana: "おんががわ", line: "鹿児島本線", expressStop: false },
  { name: "海老津", kana: "えびつ", line: "鹿児島本線", expressStop: false },
  { name: "教育大前", kana: "きょういくだいまえ", line: "鹿児島本線", expressStop: false },
  { name: "赤間", kana: "あかま", line: "鹿児島本線", expressStop: true },
  { name: "東郷", kana: "とうごう", line: "鹿児島本線", expressStop: true },
  { name: "東福間", kana: "ひがしふくま", line: "鹿児島本線", expressStop: false },
  { name: "福間", kana: "ふくま", line: "鹿児島本線", expressStop: true },
  { name: "千鳥", kana: "ちどり", line: "鹿児島本線", expressStop: false },
  { name: "古賀", kana: "こが", line: "鹿児島本線", expressStop: false },
  { name: "ししぶ", kana: "ししぶ", line: "鹿児島本線", expressStop: false },
  { name: "新宮中央", kana: "しんぐうちゅうおう", line: "鹿児島本線", expressStop: false },
  { name: "福工大前", kana: "ふっこうだいまえ", line: "鹿児島本線", expressStop: false },
  { name: "九産大前", kana: "きゅうさんだいまえ", line: "鹿児島本線", expressStop: false },
  { name: "香椎", kana: "かしい", line: "鹿児島本線", expressStop: true, isTerminal: true },
  { name: "千早", kana: "ちはや", line: "鹿児島本線", expressStop: false },
  { name: "箱崎", kana: "はこざき", line: "鹿児島本線", expressStop: false },
  { name: "吉塚", kana: "よしづか", line: "鹿児島本線", expressStop: true }
];

// 大きい駅（ターミナル）の2・3番線ホームを幅4.8mにするための線路配置
const TRACK_X = {
  DOWN_OUTER:  14.4, // 大きい駅 1番線（外側単式ホーム側）
  DOWN_SIDING:  7.8, // 大きい駅 2番線 / 小さい駅 1番線（待避線）
  DOWN_MAIN:    1.9, // 大きい駅 3番線 / 小さい駅 2番線（下り本線）
  UP_MAIN:     -1.9, // 上り本線
  UP_SIDING:   -7.8, // 上り待避線
  UP_OUTER:   -14.4  // 大きい駅 上り外側線
};

const SCENERY_ZONES = [
  { name: "都市・市街地", sky: 0x88c2eb, fog: 0x9bcce8, ground: 0x526456 },
  { name: "田園・郊外",   sky: 0x8ed1fc, fog: 0xa7dcfa, ground: 0x58823b },
  { name: "山岳・渓谷",   sky: 0x7cb9e8, fog: 0x8ec3eb, ground: 0x385e34 },
  { name: "海岸・オーシャン", sky: 0x70c5f8, fog: 0x9ad8fc, ground: 0x3b7a9e }
];

class ToshibaGTOSoundEngine {
  constructor() {
    this.ctx = null;
    this.initialized = false;
    this.masterGain = null;
    this.compressor = null;
    this.cabinReverb = null;
    this.reverbSend = null;
    this.noiseBuffer = null;

    this.vvvfOscA = null;
    this.vvvfOscB = null;
    this.vvvfOscSub = null;
    this.vvvfLfo = null;
    this.vvvfLfoGain = null;
    this.vvvfFormant1 = null;
    this.vvvfLowpass = null;
    this.vvvfGain = null;

    this.motorOscLowBoom1 = null;
    this.motorOscLowBoom2 = null;
    this.motorOscMid = null;
    this.motorOscHarm = null;
    this.motorFilter = null;
    this.motorGain = null;

    // 全区間常時鳴る「ブーン」音用オシレーター
    this.baseHumOsc1 = null;
    this.baseHumOsc2 = null;
    this.baseHumFilter = null;
    this.baseHumGain = null;

    this.rollFilter = null;
    this.rollGain = null;
    this.windBoomFilter = null;
    this.windBoomGain = null;
    this.blowerGain = null;
  }

  createWarmGTOWave(ctx) {
    const harmonics = 12;
    const real = new Float32Array(harmonics);
    const imag = new Float32Array(harmonics);
    for (let n = 1; n < harmonics; n++) {
      if (n % 2 === 1) {
        imag[n] = (1 / Math.pow(n, 2.2)) * (n === 3 ? 0.45 : 1.0);
      } else {
        imag[n] = 0.14 / Math.pow(n, 2.5);
      }
    }
    return ctx.createPeriodicWave(real, imag, { disableNormalization: false });
  }

  createCabinImpulseResponse(ctx) {
    const duration = 0.58;
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch++) {
      const channelData = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / rate;
        const early = t < 0.038 ? Math.sin(t * 720 + ch * 1.1) * 0.35 : 0;
        const decay = Math.exp(-t * 9.0);
        const white = (Math.random() * 2 - 1);
        channelData[i] = (white * 0.55 + early) * decay;
      }
    }
    return impulse;
  }

  init() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();

    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -16;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 4.0;
    this.compressor.attack.value = 0.008;
    this.compressor.release.value = 0.18;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.50;

    this.compressor.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    this.cabinReverb = this.ctx.createConvolver();
    this.cabinReverb.buffer = this.createCabinImpulseResponse(this.ctx);

    this.reverbSend = this.ctx.createGain();
    this.reverbSend.gain.value = 0.32;
    this.reverbSend.connect(this.cabinReverb);
    this.cabinReverb.connect(this.compressor);

    const bufferSize = this.ctx.sampleRate * 3;
    this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      data[i] = (b0 + b1 + b2 + b3 + white * 0.5362) * 0.085;
    }

    const warmWave = this.createWarmGTOWave(this.ctx);

    // 1. VVVF加速音（起動直後に低く落とし、その後ゆっくり上昇）
    this.vvvfFormant1 = this.ctx.createBiquadFilter();
    this.vvvfFormant1.type = 'peaking';
    this.vvvfFormant1.frequency.value = 260;
    this.vvvfFormant1.Q.value = 1.6;
    this.vvvfFormant1.gain.value = 6.5;

    this.vvvfLowpass = this.ctx.createBiquadFilter();
    this.vvvfLowpass.type = 'lowpass';
    this.vvvfLowpass.frequency.value = 620;
    this.vvvfLowpass.Q.value = 0.85;

    this.vvvfGain = this.ctx.createGain();
    this.vvvfGain.gain.value = 0.0;

    this.vvvfOscA = this.ctx.createOscillator();
    this.vvvfOscA.setPeriodicWave(warmWave);
    this.vvvfOscA.frequency.value = 175;

    this.vvvfOscB = this.ctx.createOscillator();
    this.vvvfOscB.type = 'sine';
    this.vvvfOscB.frequency.value = 176.4;

    this.vvvfOscSub = this.ctx.createOscillator();
    this.vvvfOscSub.type = 'sine';
    this.vvvfOscSub.frequency.value = 87.5;

    this.vvvfLfo = this.ctx.createOscillator();
    this.vvvfLfo.type = 'sine';
    this.vvvfLfo.frequency.value = 4.2;
    this.vvvfLfoGain = this.ctx.createGain();
    this.vvvfLfoGain.gain.value = 1.1;
    this.vvvfLfo.connect(this.vvvfLfoGain);
    this.vvvfLfoGain.connect(this.vvvfOscA.frequency);
    this.vvvfLfoGain.connect(this.vvvfOscB.frequency);

    const gA = this.ctx.createGain();
    gA.gain.value = 0.34;
    const gB = this.ctx.createGain();
    gB.gain.value = 0.44;
    const gSub = this.ctx.createGain();
    gSub.gain.value = 0.86;

    this.vvvfOscA.connect(gA);
    this.vvvfOscB.connect(gB);
    this.vvvfOscSub.connect(gSub);

    gA.connect(this.vvvfFormant1);
    gB.connect(this.vvvfFormant1);
    gSub.connect(this.vvvfFormant1);

    this.vvvfFormant1.connect(this.vvvfLowpass);
    this.vvvfLowpass.connect(this.vvvfGain);

    this.vvvfGain.connect(this.compressor);
    this.vvvfGain.connect(this.reverbSend);

    this.vvvfOscA.start();
    this.vvvfOscB.start();
    this.vvvfOscSub.start();
    this.vvvfLfo.start();

    // 2. 全区間常時鳴る床下「ブーン」重低音（停車中〜高速域まで常時稼働）
    this.baseHumFilter = this.ctx.createBiquadFilter();
    this.baseHumFilter.type = 'lowpass';
    this.baseHumFilter.frequency.value = 160;
    this.baseHumFilter.Q.value = 1.2;

    this.baseHumGain = this.ctx.createGain();
    this.baseHumGain.gain.value = 0.16;

    this.baseHumOsc1 = this.ctx.createOscillator();
    this.baseHumOsc1.type = 'sine';
    this.baseHumOsc1.frequency.value = 54.0;

    this.baseHumOsc2 = this.ctx.createOscillator();
    this.baseHumOsc2.type = 'triangle';
    this.baseHumOsc2.frequency.value = 55.6; // 1.6Hzのうなりで「ブーン…」感を生成

    const gHum1 = this.ctx.createGain();
    gHum1.gain.value = 0.85;
    const gHum2 = this.ctx.createGain();
    gHum2.gain.value = 0.32;

    this.baseHumOsc1.connect(gHum1);
    this.baseHumOsc2.connect(gHum2);
    gHum1.connect(this.baseHumFilter);
    gHum2.connect(this.baseHumFilter);
    this.baseHumFilter.connect(this.baseHumGain);
    this.baseHumGain.connect(this.compressor);

    this.baseHumOsc1.start();
    this.baseHumOsc2.start();

    // 3. 主電動機（モーター）回転音
    this.motorGain = this.ctx.createGain();
    this.motorGain.gain.value = 0.0;

    this.motorFilter = this.ctx.createBiquadFilter();
    this.motorFilter.type = 'lowpass';
    this.motorFilter.frequency.value = 640;
    this.motorFilter.Q.value = 0.9;

    this.motorOscLowBoom1 = this.ctx.createOscillator();
    this.motorOscLowBoom1.type = 'sine';
    this.motorOscLowBoom1.frequency.value = 62;

    this.motorOscLowBoom2 = this.ctx.createOscillator();
    this.motorOscLowBoom2.type = 'sine';
    this.motorOscLowBoom2.frequency.value = 64.2;

    this.motorOscMid = this.ctx.createOscillator();
    this.motorOscMid.type = 'sine';
    this.motorOscMid.frequency.value = 124;

    this.motorOscHarm = this.ctx.createOscillator();
    this.motorOscHarm.setPeriodicWave(warmWave);
    this.motorOscHarm.frequency.value = 186;

    const gBoom1 = this.ctx.createGain();
    gBoom1.gain.value = 0.82;
    const gBoom2 = this.ctx.createGain();
    gBoom2.gain.value = 0.76;
    const gMid = this.ctx.createGain();
    gMid.gain.value = 0.34;
    const gMotorHarm = this.ctx.createGain();
    gMotorHarm.gain.value = 0.12;

    this.motorOscLowBoom1.connect(gBoom1);
    this.motorOscLowBoom2.connect(gBoom2);
    this.motorOscMid.connect(gMid);
    this.motorOscHarm.connect(gMotorHarm);

    gBoom1.connect(this.motorFilter);
    gBoom2.connect(this.motorFilter);
    gMid.connect(this.motorFilter);
    gMotorHarm.connect(this.motorFilter);

    this.motorFilter.connect(this.motorGain);
    this.motorGain.connect(this.compressor);
    this.motorGain.connect(this.reverbSend);

    this.motorOscLowBoom1.start();
    this.motorOscLowBoom2.start();
    this.motorOscMid.start();
    this.motorOscHarm.start();

    // 4. 走行ロードノイズ＆風切り低音
    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = this.noiseBuffer;
    noiseSource.loop = true;

    this.rollFilter = this.ctx.createBiquadFilter();
    this.rollFilter.type = 'lowpass';
    this.rollFilter.frequency.value = 135;

    this.rollGain = this.ctx.createGain();
    this.rollGain.gain.value = 0.0;

    noiseSource.connect(this.rollFilter);
    this.rollFilter.connect(this.rollGain);
    this.rollGain.connect(this.compressor);
    this.rollGain.connect(this.reverbSend);
    noiseSource.start();

    const windBoomSource = this.ctx.createBufferSource();
    windBoomSource.buffer = this.noiseBuffer;
    windBoomSource.loop = true;

    this.windBoomFilter = this.ctx.createBiquadFilter();
    this.windBoomFilter.type = 'bandpass';
    this.windBoomFilter.frequency.value = 100;
    this.windBoomFilter.Q.value = 2.0;

    this.windBoomGain = this.ctx.createGain();
    this.windBoomGain.gain.value = 0.0;

    windBoomSource.connect(this.windBoomFilter);
    this.windBoomFilter.connect(this.windBoomGain);
    this.windBoomGain.connect(this.compressor);
    windBoomSource.start(0, 1.2);

    const blowerSource = this.ctx.createBufferSource();
    blowerSource.buffer = this.noiseBuffer;
    blowerSource.loop = true;

    const blowerBand = this.ctx.createBiquadFilter();
    blowerBand.type = 'bandpass';
    blowerBand.frequency.value = 120;
    blowerBand.Q.value = 1.4;

    this.blowerGain = this.ctx.createGain();
    this.blowerGain.gain.value = 0.085;

    blowerSource.connect(blowerBand);
    blowerBand.connect(this.blowerGain);
    this.blowerGain.connect(this.compressor);
    blowerSource.start(0, 0.7);

    this.initialized = true;
  }

  // 対向列車とのすれ違い風圧＆ドップラー音（「ビュオォォーン！」）
  playPassBySound(relativeSpeedKmh, numCars = 4) {
    if (!this.initialized || !this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const relSpd = Math.max(40, Math.min(260, relativeSpeedKmh));
    const intensity = Math.min(1.0, relSpd / 185);
    const passDuration = Math.max(0.75, Math.min(2.1, (numCars * 20) / (relSpd / 3.6)));

    // 1) 風圧ノイズ（ドップラー効果でフィルター周波数と音量が急上昇→急降下）
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = this.noiseBuffer;

    const windBp = this.ctx.createBiquadFilter();
    windBp.type = 'bandpass';
    windBp.Q.value = 1.35;
    windBp.frequency.setValueAtTime(160 + intensity * 90, now);
    windBp.frequency.exponentialRampToValueAtTime(420 + intensity * 260, now + passDuration * 0.36);
    windBp.frequency.exponentialRampToValueAtTime(125 + intensity * 55, now + passDuration);

    const windGain = this.ctx.createGain();
    const peakWindVol = 0.34 + intensity * 0.42;
    windGain.gain.setValueAtTime(0.001, now);
    windGain.gain.exponentialRampToValueAtTime(peakWindVol, now + passDuration * 0.34);
    windGain.gain.setValueAtTime(peakWindVol * 0.88, now + passDuration * 0.65);
    windGain.gain.exponentialRampToValueAtTime(0.0008, now + passDuration + 0.18);

    windSrc.connect(windBp);
    windBp.connect(windGain);
    windGain.connect(this.compressor);
    windGain.connect(this.reverbSend);
    windSrc.start(now, Math.random() * 1.2, passDuration + 0.25);

    // 2) 車体すれ違いの重低音「ゴォォォーン！」（ドップラーピッチ変化）
    const whooshOsc = this.ctx.createOscillator();
    whooshOsc.type = 'triangle';
    const startFreq = 112 + intensity * 38;
    const endFreq = 64 + intensity * 18;
    whooshOsc.frequency.setValueAtTime(startFreq, now);
    whooshOsc.frequency.linearRampToValueAtTime(startFreq * 1.06, now + passDuration * 0.28);
    whooshOsc.frequency.exponentialRampToValueAtTime(endFreq, now + passDuration + 0.12);

    const whooshLp = this.ctx.createBiquadFilter();
    whooshLp.type = 'lowpass';
    whooshLp.frequency.value = 220;

    const whooshGain = this.ctx.createGain();
    const peakLowVol = 0.28 + intensity * 0.34;
    whooshGain.gain.setValueAtTime(0.001, now);
    whooshGain.gain.exponentialRampToValueAtTime(peakLowVol, now + passDuration * 0.32);
    whooshGain.gain.exponentialRampToValueAtTime(0.0008, now + passDuration + 0.16);

    whooshOsc.connect(whooshLp);
    whooshLp.connect(whooshGain);
    whooshGain.connect(this.compressor);
    whooshOsc.start(now);
    whooshOsc.stop(now + passDuration + 0.2);
  }

  playJointClack(speedKmh, isSecondAxle = false) {
    if (!this.initialized || !this.ctx || !this.noiseBuffer || speedKmh < 2.0) return;
    const now = this.ctx.currentTime;
    const intensity = Math.min(1.0, speedKmh / 95);
    const pitchScale = isSecondAxle ? 0.91 : 1.04;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime((390 + intensity * 210) * pitchScale, now);
    bp.Q.value = 2.6;

    const g = this.ctx.createGain();
    const vol = (0.22 + intensity * 0.34) * (isSecondAxle ? 0.88 : 1.0);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.072);

    src.connect(bp);
    bp.connect(g);
    g.connect(this.compressor);
    g.connect(this.reverbSend);
    src.start(now, Math.random() * 1.5, 0.09);

    const thudOsc = this.ctx.createOscillator();
    thudOsc.type = 'sine';
    thudOsc.frequency.setValueAtTime(84 * pitchScale, now);
    thudOsc.frequency.exponentialRampToValueAtTime(32, now + 0.095);

    const thudGain = this.ctx.createGain();
    thudGain.gain.setValueAtTime(vol * 1.08, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.105);

    thudOsc.connect(thudGain);
    thudGain.connect(this.compressor);
    thudOsc.start(now);
    thudOsc.stop(now + 0.11);
  }

  playDoorChime(isOpening) {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const freq = 493.88;
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    const g1 = this.ctx.createGain();
    g1.gain.setValueAtTime(0.001, now);
    g1.gain.linearRampToValueAtTime(0.16, now + 0.012);
    g1.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);

    osc1.connect(g1);
    g1.connect(this.compressor);
    g1.connect(this.reverbSend);
    osc1.start(now);
    osc1.stop(now + 0.98);

    const actionDelay = 0.14;
    if (this.noiseBuffer) {
      const valveStart = now + actionDelay;
      const valveSrc = this.ctx.createBufferSource();
      valveSrc.buffer = this.noiseBuffer;

      const valveFilter = this.ctx.createBiquadFilter();
      valveFilter.type = 'highpass';
      valveFilter.frequency.setValueAtTime(2000, valveStart);

      const valveGain = this.ctx.createGain();
      valveGain.gain.setValueAtTime(0.001, valveStart);
      valveGain.gain.linearRampToValueAtTime(0.26, valveStart + 0.012);
      valveGain.gain.exponentialRampToValueAtTime(0.001, valveStart + 0.16);

      valveSrc.connect(valveFilter);
      valveFilter.connect(valveGain);
      valveGain.connect(this.compressor);
      valveGain.connect(this.reverbSend);
      valveSrc.start(valveStart, 0.1, 0.18);

      const airStart = valveStart + 0.06;
      const airDur = isOpening ? 0.92 : 1.15;
      const airSrc = this.ctx.createBufferSource();
      airSrc.buffer = this.noiseBuffer;

      const airFilter = this.ctx.createBiquadFilter();
      airFilter.type = 'bandpass';
      airFilter.frequency.setValueAtTime(1420, airStart);
      airFilter.frequency.linearRampToValueAtTime(920, airStart + airDur);
      airFilter.Q.value = 1.3;

      const airGain = this.ctx.createGain();
      airGain.gain.setValueAtTime(0.001, airStart);
      airGain.gain.linearRampToValueAtTime(0.24, airStart + 0.09);
      airGain.gain.setValueAtTime(0.19, airStart + airDur * 0.68);
      airGain.gain.exponentialRampToValueAtTime(0.0008, airStart + airDur);

      airSrc.connect(airFilter);
      airFilter.connect(airGain);
      airGain.connect(this.compressor);
      airGain.connect(this.reverbSend);
      airSrc.start(airStart, 0.2, airDur + 0.05);
    }

    const slamTime = now + actionDelay + (isOpening ? 0.94 : 1.16);
    const slamOsc = this.ctx.createOscillator();
    slamOsc.type = 'sine';
    slamOsc.frequency.setValueAtTime(isOpening ? 70 : 84, slamTime);
    slamOsc.frequency.exponentialRampToValueAtTime(28, slamTime + 0.18);

    const slamGain = this.ctx.createGain();
    slamGain.gain.setValueAtTime(0.001, slamTime);
    slamGain.gain.linearRampToValueAtTime(isOpening ? 0.34 : 0.48, slamTime + 0.007);
    slamGain.gain.exponentialRampToValueAtTime(0.0008, slamTime + 0.20);

    slamOsc.connect(slamGain);
    slamGain.connect(this.compressor);
    slamGain.connect(this.reverbSend);
    slamOsc.start(slamTime);
    slamOsc.stop(slamTime + 0.22);

    if (!isOpening && this.noiseBuffer) {
      const latchSrc = this.ctx.createBufferSource();
      latchSrc.buffer = this.noiseBuffer;
      const latchFilter = this.ctx.createBiquadFilter();
      latchFilter.type = 'bandpass';
      latchFilter.frequency.setValueAtTime(1140, slamTime);
      latchFilter.Q.value = 3.2;

      const latchGain = this.ctx.createGain();
      latchGain.gain.setValueAtTime(0.001, slamTime);
      latchGain.gain.linearRampToValueAtTime(0.35, slamTime + 0.006);
      latchGain.gain.exponentialRampToValueAtTime(0.001, slamTime + 0.12);

      latchSrc.connect(latchFilter);
      latchFilter.connect(latchGain);
      latchGain.connect(this.compressor);
      latchGain.connect(this.reverbSend);
      latchSrc.start(slamTime, 0.5, 0.14);
    }
  }

  update(speedKmh, notch, doorsOpen) {
    if (!this.initialized || !this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const isPowering = !doorsOpen && notch > 0;
    const isRegenBraking = !doorsOpen && notch < 0 && speedKmh > 6.0;
    const effort = isPowering
      ? (0.58 + (notch / 5) * 0.42)
      : isRegenBraking
        ? (0.45 + (Math.min(7, Math.abs(notch)) / 7) * 0.45)
        : 0;

    // 1. 加速音（起動直後 0〜5km/h ですぐ低い音に落ち、その後 5〜85km/h でゆっくり上昇）
    let carrierFreq = 120;
    let vvvfVol = 0;
    let formantFreq = 260;

    if (effort > 0 && speedKmh < 92) {
      if (speedKmh < 4.5) {
        // 起動直後に 175Hz → 116Hz へすぐ低く落とす
        const t = speedKmh / 4.5;
        carrierFreq = 175 - t * 59;
        formantFreq = 240;
        vvvfVol = 0.46 * effort;
      } else if (speedKmh < 75.0) {
        // 低い音（116Hz）から一気に上がらず、ゆっくり滑らかに上昇（116Hz → 345Hz）
        const t = (speedKmh - 4.5) / 70.5;
        const slowCurve = Math.pow(t, 1.18);
        carrierFreq = 116 + slowCurve * 229;
        formantFreq = 240 + slowCurve * 170;
        vvvfVol = 0.44 * effort;
      } else {
        // 75〜92km/h で自然にフェードアウト
        const fade = Math.max(0, 1 - (speedKmh - 75.0) / 17.0);
        carrierFreq = 345 + ((speedKmh - 75.0) / 17.0) * 45;
        formantFreq = 410;
        vvvfVol = fade * 0.34 * effort;
      }
    }

    this.vvvfOscA.frequency.setTargetAtTime(carrierFreq, now, 0.045);
    this.vvvfOscB.frequency.setTargetAtTime(carrierFreq * 1.006, now, 0.048);
    this.vvvfOscSub.frequency.setTargetAtTime(carrierFreq * 0.5, now, 0.048);
    this.vvvfFormant1.frequency.setTargetAtTime(formantFreq, now, 0.06);
    this.vvvfGain.gain.setTargetAtTime(vvvfVol, now, 0.055);

    // 2. 全区間「ブーン」音（停車中 0.16 〜 走行中最大 0.30 まで全区間で常時鳴動）
    const humFreq = 53.0 + Math.min(24.0, speedKmh * 0.18);
    const humVol = 0.16 + Math.min(0.14, (speedKmh / 130) * 0.14);
    this.baseHumOsc1.frequency.setTargetAtTime(humFreq, now, 0.08);
    this.baseHumOsc2.frequency.setTargetAtTime(humFreq * 1.028, now, 0.08);
    this.baseHumGain.gain.setTargetAtTime(humVol, now, 0.08);

    // 3. 主電動機音（低速〜高速まで連続的に低い「ブーン」成分を補強）
    const boomFreq = 56 + speedKmh * 0.85;
    const midMotorFreq = 104 + speedKmh * 3.8;
    const speedRatio = Math.min(1.0, speedKmh / 115);
    const motorVol = speedKmh > 0.3
      ? Math.min(0.64, 0.10 + speedRatio * 0.44 + effort * 0.14)
      : 0;

    this.motorOscLowBoom1.frequency.setTargetAtTime(boomFreq, now, 0.05);
    this.motorOscLowBoom2.frequency.setTargetAtTime(boomFreq * 1.028, now, 0.05);
    this.motorOscMid.frequency.setTargetAtTime(midMotorFreq, now, 0.05);
    this.motorOscHarm.frequency.setTargetAtTime(midMotorFreq * 1.5, now, 0.05);
    this.motorGain.gain.setTargetAtTime(motorVol, now, 0.06);

    // 4. 走行ノイズ＆風圧低音
    const rollVol = speedKmh > 0.5 ? Math.min(0.50, (speedKmh / 120) * 0.46) : 0;
    const rollCutoff = 115 + speedKmh * 4.0;
    this.rollGain.gain.setTargetAtTime(rollVol, now, 0.08);
    this.rollFilter.frequency.setTargetAtTime(rollCutoff, now, 0.08);

    const windBoomVol = speedKmh > 40 ? Math.min(0.44, ((speedKmh - 40) / 90) * 0.44) : 0;
    this.windBoomFilter.frequency.setTargetAtTime(86 + speedKmh * 0.42, now, 0.08);
    this.windBoomGain.gain.setTargetAtTime(windBoomVol, now, 0.08);
  }
}

class KyushuRailwaySim {
  constructor() {
    this.trainType = 'express';
    this.notch = 0;
    this.speedKmh = 0;
    this.distance = 0;
    this.cameraMode = 0;
    this.doorsOpen = false;
    this.stoppedCount = 0;
    this.lastStoppedStationIdx = -1;

    this.ribbonSegments = 340;
    this.trackSpan = 960;
    this.stations = [];
    this.generatedUntil = 0;
    this.nextStationSeq = 0;

    this.catenaryPoles = [];
    this.sceneryProps = [];
    this.stationMeshes = new Map();
    this.oncomingTrains = [];
    this.nextOncomingSpawn = 650;

    this.turnoutShock = 0;
    this.lastJointPhase = 0;
    this.jointAxle2Played = false;
    this.audioCtx = null;
    this.soundEngine = new ToshibaGTOSoundEngine();

    this.cab883Group = null;
    this.cabHandlePivot = null;
    this.cabGaugeCanvas = null;
    this.cabGaugeCtx = null;
    this.cabGaugeTex = null;
    this.cabMonitorCanvas = null;
    this.cabMonitorCtx = null;
    this.cabMonitorTex = null;

    this.initThree();
    this.initTextures();
    this.buildCab883Cockpit();
    this.buildTrackRibbons();
    this.buildSleepersAndPoles();
    this.extendRoute(4600);
    this.setupInputs();
    this.updateTrackGeometry();
    this.updateCamera();
    this.updateHUD();

    this.lastTime = performance.now();
    requestAnimationFrame((t) => this.animate(t));
  }

  initThree() {
    const container = document.getElementById('canvas-container');
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x88c2eb);
    this.scene.fog = new THREE.FogExp2(0x9bcce8, 0.00112);

    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.08, 1250);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(this.renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xf4faff, 0x556850, 1.08);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffaf0, 1.25);
    sun.position.set(130, 230, 150);
    this.scene.add(sun);

    const frontFill = new THREE.DirectionalLight(0xe3f2fd, 0.55);
    frontFill.position.set(-100, 90, -140);
    this.scene.add(frontFill);

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  initTextures() {
    // バラスト（砕石）テクスチャ
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 512; bCanvas.height = 512;
    const bCtx = bCanvas.getContext('2d');
    bCtx.fillStyle = '#2d2f33';
    bCtx.fillRect(0, 0, 512, 512);

    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const layers = [
      { count: 1600, minR: 4, maxR: 8, lumMin: 56, lumMax: 84 },
      { count: 1400, minR: 6, maxR: 11, lumMin: 82, lumMax: 124 },
      { count: 900, minR: 5, maxR: 10, lumMin: 110, lumMax: 162 }
    ];

    layers.forEach((layer) => {
      for (let i = 0; i < layer.count; i++) {
        const cx = rand() * 512;
        const cy = rand() * 512;
        const rad = layer.minR + rand() * (layer.maxR - layer.minR);
        const sides = 5 + Math.floor(rand() * 4);
        const baseLum = layer.lumMin + rand() * (layer.lumMax - layer.lumMin);
        const tint = rand();
        let r = baseLum, g = baseLum, b = baseLum;
        if (tint < 0.25) { r += 10; g += 4; b -= 5; }
        else if (tint < 0.55) { r -= 3; g += 2; b += 8; }
        else { r += 3; g += 3; b += 3; }

        for (let ox = -512; ox <= 512; ox += 512) {
          for (let oy = -512; oy <= 512; oy += 512) {
            const px = cx + ox;
            const py = cy + oy;
            if (px < -20 || px > 532 || py < -20 || py > 532) continue;

            const pts = [];
            for (let s = 0; s < sides; s++) {
              const ang = (s / sides) * Math.PI * 2 + (rand() - 0.5) * 0.45;
              const dist = rad * (0.68 + rand() * 0.45);
              pts.push([px + Math.cos(ang) * dist, py + Math.sin(ang) * dist]);
            }

            bCtx.beginPath();
            pts.forEach(([x, y], idx) => idx === 0 ? bCtx.moveTo(x, y) : bCtx.lineTo(x, y));
            bCtx.closePath();
            bCtx.fillStyle = `rgb(${Math.max(18, r - 34)|0}, ${Math.max(18, g - 34)|0}, ${Math.max(18, b - 34)|0})`;
            bCtx.fill();

            bCtx.beginPath();
            pts.forEach(([x, y], idx) => idx === 0 ? bCtx.moveTo(x - 1.2, y - 1.2) : bCtx.lineTo(x - 1.2, y - 1.2));
            bCtx.closePath();
            bCtx.fillStyle = `rgb(${Math.min(220, r)|0}, ${Math.min(220, g)|0}, ${Math.min(220, b)|0})`;
            bCtx.fill();
          }
        }
      }
    });

    this.ballastTex = new THREE.CanvasTexture(bCanvas);
    this.ballastTex.wrapS = THREE.RepeatWrapping;
    this.ballastTex.wrapT = THREE.RepeatWrapping;
    this.ballastTex.anisotropy = 8;

    // アスファルト舗装テクスチャ（ホーム床用）
    const aCanvas = document.createElement('canvas');
    aCanvas.width = 256; aCanvas.height = 256;
    const aCtx = aCanvas.getContext('2d');
    aCtx.fillStyle = '#363b42';
    aCtx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 5200; i++) {
      const ax = rand() * 256;
      const ay = rand() * 256;
      const lum = 40 + Math.floor(rand() * 34);
      aCtx.fillStyle = `rgb(${lum}, ${lum + 3}, ${lum + 7})`;
      aCtx.fillRect(ax, ay, 2, 2);
    }
    this.asphaltTex = new THREE.CanvasTexture(aCanvas);
    this.asphaltTex.wrapS = THREE.RepeatWrapping;
    this.asphaltTex.wrapT = THREE.RepeatWrapping;
    this.asphaltTex.anisotropy = 4;

    const sCanvas = document.createElement('canvas');
    sCanvas.width = 256; sCanvas.height = 64;
    const sCtx = sCanvas.getContext('2d');
    sCtx.fillStyle = '#3b281c';
    sCtx.fillRect(0, 0, 256, 64);
    for (let y = 0; y < 64; y += 3) {
      sCtx.fillStyle = y % 6 === 0 ? 'rgba(20,12,6,0.45)' : 'rgba(82,56,38,0.3)';
      sCtx.fillRect(0, y, 256, 2);
    }
    this.sleeperTex = new THREE.CanvasTexture(sCanvas);

    // 813系側面テクスチャ
    const wCanvas = document.createElement('canvas');
    wCanvas.width = 1024; wCanvas.height = 256;
    const wCtx = wCanvas.getContext('2d');
    const grad813 = wCtx.createLinearGradient(0, 0, 0, 256);
    grad813.addColorStop(0, '#f4f7fa');
    grad813.addColorStop(0.45, '#dde5ed');
    grad813.addColorStop(0.52, '#ffffff');
    grad813.addColorStop(1, '#c8d2dc');
    wCtx.fillStyle = grad813;
    wCtx.fillRect(0, 0, 1024, 256);
    wCtx.fillStyle = '#aeb9c4';
    for (let y = 16; y < 238; y += 9) wCtx.fillRect(0, y, 1024, 3);
    wCtx.fillStyle = '#d32f2f';
    wCtx.fillRect(0, 146, 1024, 28);
    wCtx.fillStyle = '#1e293b';
    wCtx.fillRect(0, 144, 1024, 3);
    wCtx.fillRect(0, 174, 1024, 3);
    wCtx.fillStyle = '#1e293b';
    wCtx.fillRect(306, 186, 62, 22);
    wCtx.fillStyle = '#ffffff';
    wCtx.font = 'bold 11px sans-serif';
    wCtx.fillText('クハ813', 312, 201);

    [130, 470, 810].forEach((dx) => {
      wCtx.fillStyle = '#d32f2f';
      wCtx.fillRect(dx, 32, 84, 218);
      wCtx.fillStyle = '#0f172a';
      wCtx.fillRect(dx + 41, 32, 2, 218);
      wCtx.fillStyle = '#1e293b';
      wCtx.fillRect(dx + 10, 46, 26, 76);
      wCtx.fillRect(dx + 48, 46, 26, 76);
      wCtx.fillStyle = '#bae6fd';
      wCtx.fillRect(dx + 12, 48, 22, 8);
      wCtx.fillRect(dx + 50, 48, 22, 8);
    });
    [28, 232, 348, 572, 688, 912].forEach((wx) => {
      const ww = (wx === 28 || wx === 912) ? 84 : 102;
      wCtx.fillStyle = '#334155';
      wCtx.fillRect(wx - 3, 43, ww + 6, 82);
      wCtx.fillStyle = '#141e2b';
      wCtx.fillRect(wx, 46, ww, 76);
      wCtx.fillStyle = 'rgba(186, 230, 253, 0.25)';
      wCtx.fillRect(wx + 4, 50, ww - 8, 16);
      wCtx.fillStyle = '#64748b';
      wCtx.fillRect(wx + ww * 0.5 - 1, 46, 2, 76);
    });
    this.side813Tex = new THREE.CanvasTexture(wCanvas);

    // 811系側面テクスチャ（ステンレス車体＋JR九州ブルー＆レッド帯＋3ドア）
    const c811Canvas = document.createElement('canvas');
    c811Canvas.width = 1024; c811Canvas.height = 256;
    const c811 = c811Canvas.getContext('2d');
    const grad811 = c811.createLinearGradient(0, 0, 0, 256);
    grad811.addColorStop(0, '#eef2f6');
    grad811.addColorStop(0.45, '#d5dde5');
    grad811.addColorStop(0.52, '#ffffff');
    grad811.addColorStop(1, '#bcc6d2');
    c811.fillStyle = grad811;
    c811.fillRect(0, 0, 1024, 256);
    c811.fillStyle = '#9aa6b4';
    for (let y = 18; y < 238; y += 8) c811.fillRect(0, y, 1024, 2.5);
    c811.fillStyle = '#0066cc';
    c811.fillRect(0, 138, 1024, 15);
    c811.fillStyle = '#ffffff';
    c811.fillRect(0, 153, 1024, 3);
    c811.fillStyle = '#d32f2f';
    c811.fillRect(0, 156, 1024, 15);
    c811.fillStyle = '#0066cc';
    c811.fillRect(306, 184, 72, 22);
    c811.fillStyle = '#ffffff';
    c811.font = 'bold 11px sans-serif';
    c811.fillText('クハ811', 313, 199);

    [130, 470, 810].forEach((dx) => {
      c811.fillStyle = '#cbd5e1';
      c811.fillRect(dx, 32, 84, 218);
      c811.fillStyle = '#0066cc';
      c811.fillRect(dx, 138, 84, 15);
      c811.fillStyle = '#d32f2f';
      c811.fillRect(dx, 156, 84, 15);
      c811.fillStyle = '#1e293b';
      c811.fillRect(dx + 41, 32, 2, 218);
      c811.fillStyle = '#0f172a';
      c811.fillRect(dx + 10, 46, 26, 74);
      c811.fillRect(dx + 48, 46, 26, 74);
      c811.fillStyle = '#bae6fd';
      c811.fillRect(dx + 12, 48, 22, 8);
      c811.fillRect(dx + 50, 48, 22, 8);
    });
    [28, 232, 348, 572, 688, 912].forEach((wx) => {
      const ww = (wx === 28 || wx === 912) ? 84 : 102;
      c811.fillStyle = '#475569';
      c811.fillRect(wx - 3, 43, ww + 6, 82);
      c811.fillStyle = '#131e2c';
      c811.fillRect(wx, 46, ww, 76);
      c811.fillStyle = 'rgba(186, 230, 253, 0.28)';
      c811.fillRect(wx + 4, 50, ww - 8, 16);
      c811.fillStyle = '#94a3b8';
      c811.fillRect(wx, 83, ww, 2);
      c811.fillRect(wx + ww * 0.5 - 1, 46, 2, 76);
    });
    this.side811Tex = new THREE.CanvasTexture(c811Canvas);

    // 883系ソニック側面テクスチャ
    const s883Canvas = document.createElement('canvas');
    s883Canvas.width = 1024; s883Canvas.height = 256;
    const c883 = s883Canvas.getContext('2d');
    const grad883 = c883.createLinearGradient(0, 0, 0, 256);
    grad883.addColorStop(0, '#0055cc');
    grad883.addColorStop(0.44, '#1e88e5');
    grad883.addColorStop(0.52, '#64b5f6');
    grad883.addColorStop(0.62, '#0266d6');
    grad883.addColorStop(1, '#003d99');
    c883.fillStyle = grad883;
    c883.fillRect(0, 0, 1024, 256);
    c883.fillStyle = '#ffea00';
    c883.fillRect(0, 152, 1024, 16);
    c883.fillStyle = '#f44336';
    c883.fillRect(442, 142, 140, 32);
    c883.fillStyle = '#ffffff';
    c883.font = 'bold 18px sans-serif';
    c883.fillText('SONIC 883', 462, 164);
    [76, 868].forEach((dx) => {
      c883.fillStyle = '#0044aa';
      c883.fillRect(dx, 34, 68, 216);
      c883.fillStyle = '#ffea00';
      c883.fillRect(dx, 152, 68, 16);
      c883.fillStyle = '#0f172a';
      c883.fillRect(dx + 18, 50, 32, 74);
    });
    for (let wx = 175; wx <= 775; wx += 98) {
      c883.fillStyle = '#0d192b';
      c883.fillRect(wx, 48, 84, 76);
      c883.fillStyle = 'rgba(187, 222, 251, 0.35)';
      c883.fillRect(wx + 2, 50, 80, 12);
    }
    this.side883Tex = new THREE.CanvasTexture(s883Canvas);

    // 787系つばめ側面テクスチャ
    const s787Canvas = document.createElement('canvas');
    s787Canvas.width = 1024; s787Canvas.height = 256;
    const c787 = s787Canvas.getContext('2d');
    const grad787 = c787.createLinearGradient(0, 0, 0, 256);
    grad787.addColorStop(0, '#5a636e');
    grad787.addColorStop(0.5, '#788390');
    grad787.addColorStop(0.55, '#48505a');
    grad787.addColorStop(1, '#343a42');
    c787.fillStyle = grad787;
    c787.fillRect(0, 0, 1024, 256);
    c787.fillStyle = '#141920';
    c787.fillRect(0, 42, 1024, 88);
    c787.fillStyle = '#e0e7ec';
    c787.fillRect(0, 154, 1024, 18);
    c787.fillStyle = '#f5f7fa';
    c787.fillRect(456, 140, 112, 40);
    c787.fillStyle = '#d32f2f';
    c787.fillRect(466, 152, 92, 18);
    c787.fillStyle = '#ffffff';
    c787.font = 'bold 13px sans-serif';
    c787.fillText('TSUBAME 787', 470, 166);
    [72, 872].forEach((dx) => {
      c787.fillStyle = '#383f47';
      c787.fillRect(dx, 32, 68, 218);
      c787.fillStyle = '#0d131a';
      c787.fillRect(dx + 18, 48, 32, 74);
    });
    for (let wx = 172; wx <= 772; wx += 98) {
      c787.fillStyle = '#091018';
      c787.fillRect(wx, 48, 84, 76);
      c787.fillStyle = 'rgba(207, 216, 220, 0.32)';
      c787.fillRect(wx, 48, 84, 8);
    }
    this.side787Tex = new THREE.CanvasTexture(s787Canvas);

    // ライトの光芒テクスチャ
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 128; glowCanvas.height = 128;
    const gCtx = glowCanvas.getContext('2d');
    const radGrad = gCtx.createRadialGradient(64, 64, 2, 64, 64, 62);
    radGrad.addColorStop(0, 'rgba(255, 255, 250, 1.0)');
    radGrad.addColorStop(0.28, 'rgba(255, 252, 220, 0.92)');
    radGrad.addColorStop(0.58, 'rgba(255, 240, 175, 0.36)');
    radGrad.addColorStop(1, 'rgba(255, 235, 160, 0.0)');
    gCtx.fillStyle = radGrad;
    gCtx.fillRect(0, 0, 128, 128);
    this.headlightGlowTex = new THREE.CanvasTexture(glowCanvas);

    const bldgCanvas = document.createElement('canvas');
    bldgCanvas.width = 512; bldgCanvas.height = 256;
    const bc = bldgCanvas.getContext('2d');
    bc.fillStyle = '#cfd8dc';
    bc.fillRect(0, 0, 512, 256);
    for (let y = 20; y < 230; y += 44) {
      for (let x = 16; x < 490; x += 40) {
        bc.fillStyle = '#1e3a5f';
        bc.fillRect(x, y, 30, 32);
        bc.fillStyle = 'rgba(135, 206, 250, 0.35)';
        bc.fillRect(x + 2, y + 2, 12, 28);
      }
    }
    this.terminalGlassTex = new THREE.CanvasTexture(bldgCanvas);

    const cvsCanvas = document.createElement('canvas');
    cvsCanvas.width = 512; cvsCanvas.height = 256;
    const cv = cvsCanvas.getContext('2d');
    cv.fillStyle = '#f8fafc';
    cv.fillRect(0, 0, 512, 256);
    cv.fillStyle = '#00a651';
    cv.fillRect(0, 0, 512, 34);
    cv.fillStyle = '#ffffff';
    cv.fillRect(0, 34, 512, 10);
    cv.fillStyle = '#0072bc';
    cv.fillRect(0, 44, 512, 22);
    cv.fillStyle = '#ffffff';
    cv.font = 'bold 26px sans-serif';
    cv.textAlign = 'center';
    cv.fillText('JR-MART / CONVENIENCE', 256, 26);

    cv.fillStyle = '#1e293b';
    cv.fillRect(36, 82, 180, 168);
    cv.fillStyle = '#38bdf8';
    cv.fillRect(42, 88, 168, 156);
    cv.fillStyle = '#fef08a';
    cv.fillRect(48, 96, 156, 22);
    cv.fillStyle = '#f97316';
    cv.fillRect(54, 145, 65, 85);
    cv.fillStyle = '#22c55e';
    cv.fillRect(130, 145, 70, 85);

    cv.fillStyle = '#0f172a';
    cv.fillRect(246, 82, 230, 120);
    cv.fillStyle = '#7dd3fc';
    cv.fillRect(252, 88, 218, 108);
    cv.fillStyle = '#ef4444';
    cv.fillRect(264, 130, 194, 55);
    this.convenienceTex = new THREE.CanvasTexture(cvsCanvas);
  }

  // 883系ソニック運転台（計器盤上の黒い線・ピラー干渉を完全排除）
  buildCab883Cockpit() {
    this.cab883Group = new THREE.Group();

    this.cabGaugeCanvas = document.createElement('canvas');
    this.cabGaugeCanvas.width = 640;
    this.cabGaugeCanvas.height = 320;
    this.cabGaugeCtx = this.cabGaugeCanvas.getContext('2d');
    this.cabGaugeTex = new THREE.CanvasTexture(this.cabGaugeCanvas);
    this.cabGaugeTex.anisotropy = 4;

    this.cabMonitorCanvas = document.createElement('canvas');
    this.cabMonitorCanvas.width = 256;
    this.cabMonitorCanvas.height = 192;
    this.cabMonitorCtx = this.cabMonitorCanvas.getContext('2d');
    this.cabMonitorTex = new THREE.CanvasTexture(this.cabMonitorCanvas);

    const deskDarkMat = new THREE.MeshLambertMaterial({ color: 0x1b222c });
    const deskBlueGreyMat = new THREE.MeshLambertMaterial({ color: 0x263242 });
    const sonicBlueTrimMat = new THREE.MeshStandardMaterial({
      color: 0x0055cc,
      metalness: 0.6,
      roughness: 0.25
    });
    const pillarBlackMat = new THREE.MeshLambertMaterial({ color: 0x11151c });
    const metalChromeMat = new THREE.MeshStandardMaterial({
      color: 0xd8e0e8,
      metalness: 0.88,
      roughness: 0.18
    });
    const yellowBtnMat = new THREE.MeshBasicMaterial({ color: 0xffd600 });
    const redBtnMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const greenLampMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });

    const mainDesk = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.48, 0.72), deskDarkMat);
    mainDesk.position.set(0.08, -0.66, -0.68);
    this.cab883Group.add(mainDesk);

    const deskTopSlope = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.08, 0.68), deskBlueGreyMat);
    deskTopSlope.position.set(0.08, -0.41, -0.66);
    deskTopSlope.rotation.x = 0.22;
    this.cab883Group.add(deskTopSlope);

    const sonicAccentBar = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.032, 0.04), sonicBlueTrimMat);
    sonicAccentBar.position.set(0.08, -0.35, -0.96);
    this.cab883Group.add(sonicAccentBar);

    const meterHood = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.33, 0.24), pillarBlackMat);
    meterHood.position.set(0.02, -0.285, -0.78);
    meterHood.rotation.x = 0.36;
    this.cab883Group.add(meterHood);

    const gaugeScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.86, 0.29),
      new THREE.MeshBasicMaterial({ map: this.cabGaugeTex, depthTest: true })
    );
    gaugeScreen.position.set(0.02, -0.272, -0.555);
    gaugeScreen.rotation.x = -0.28;
    gaugeScreen.renderOrder = 10;
    this.cab883Group.add(gaugeScreen);

    const monFrame = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.26, 0.08), pillarBlackMat);
    monFrame.position.set(-0.64, -0.28, -0.71);
    monFrame.rotation.y = 0.22;
    monFrame.rotation.x = -0.22;
    this.cab883Group.add(monFrame);

    const monScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 0.22),
      new THREE.MeshBasicMaterial({ map: this.cabMonitorTex })
    );
    monScreen.position.set(-0.632, -0.278, -0.665);
    monScreen.rotation.y = 0.22;
    monScreen.rotation.x = -0.22;
    this.cab883Group.add(monScreen);

    const masconBase = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.34), pillarBlackMat);
    masconBase.position.set(-0.42, -0.36, -0.52);
    this.cab883Group.add(masconBase);

    const masconScalePlate = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.26), metalChromeMat);
    masconScalePlate.position.set(-0.29, -0.31, -0.52);
    this.cab883Group.add(masconScalePlate);

    this.cabHandlePivot = new THREE.Group();
    this.cabHandlePivot.position.set(-0.42, -0.33, -0.52);

    const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.18, 10), metalChromeMat);
    armL.position.set(-0.08, 0.08, 0);
    const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.18, 10), metalChromeMat);
    armR.position.set(0.08, 0.08, 0);

    const gripBar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.24, 14), pillarBlackMat);
    gripBar.rotation.z = Math.PI / 2;
    gripBar.position.set(0, 0.17, 0);

    const gripYellowRing = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.03, 14), yellowBtnMat);
    gripYellowRing.rotation.z = Math.PI / 2;
    gripYellowRing.position.set(-0.05, 0.17, 0);

    this.cabHandlePivot.add(armL, armR, gripBar, gripYellowRing);
    this.cab883Group.add(this.cabHandlePivot);

    const rightBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.28), pillarBlackMat);
    rightBox.position.set(0.58, -0.36, -0.56);
    this.cab883Group.add(rightBox);

    const ebBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 12), redBtnMat);
    ebBtn.position.set(0.52, -0.285, -0.54);
    const buzzerBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 12), yellowBtnMat);
    buzzerBtn.position.set(0.60, -0.285, -0.54);
    const atsConfirmBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 12), greenLampMat);
    atsConfirmBtn.position.set(0.67, -0.285, -0.54);
    this.cab883Group.add(ebBtn, buzzerBtn, atsConfirmBtn);

    const centerPillar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.95, 0.06), pillarBlackMat);
    centerPillar.position.set(0.54, 0.28, -0.96);
    centerPillar.rotation.x = 0.22;
    this.cab883Group.add(centerPillar);

    const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.38, 0.14), pillarBlackMat);
    leftPillar.position.set(-0.88, 0.18, -0.84);
    leftPillar.rotation.x = 0.24;
    this.cab883Group.add(leftPillar);

    const roofHeader = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.22, 0.35), pillarBlackMat);
    roofHeader.position.set(0.08, 0.68, -0.78);
    this.cab883Group.add(roofHeader);

    const sunVisor = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.14, 0.012),
      new THREE.MeshBasicMaterial({ color: 0x09131f, transparent: true, opacity: 0.62 })
    );
    sunVisor.position.set(-0.08, 0.52, -0.84);
    sunVisor.rotation.x = 0.18;
    this.cab883Group.add(sunVisor);

    this.camera.add(this.cab883Group);
    this.scene.add(this.camera);

    this.updateCab883Instruments();
  }

  updateCab883Instruments() {
    if (!this.cab883Group) return;

    this.cab883Group.visible = (this.cameraMode === 0);
    if (!this.cab883Group.visible) return;

    if (this.cabHandlePivot) {
      let targetAngle = 0;
      if (this.notch < 0) {
        targetAngle = (this.notch / 8) * 0.42;
      } else if (this.notch > 0) {
        targetAngle = (this.notch / 5) * 0.38;
      }
      this.cabHandlePivot.rotation.x = targetAngle;
    }

    const ctx = this.cabGaugeCtx;
    if (ctx) {
      ctx.fillStyle = '#0b1017';
      ctx.fillRect(0, 0, 640, 320);

      ctx.fillStyle = '#131d29';
      ctx.fillRect(14, 14, 300, 292);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.strokeRect(14, 14, 300, 292);

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 17px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('SPEEDOMETER', 28, 40);

      ctx.fillStyle = this.speedKmh > 130 ? '#ef4444' : '#facc15';
      ctx.font = 'bold 15px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('制限 130', 300, 40);

      const cx = 164, cy = 172, rad = 104;
      const startAng = Math.PI * 0.78;
      const sweepAng = Math.PI * 1.44;
      const maxDialKmh = 160;

      ctx.beginPath();
      ctx.arc(cx, cy, rad, startAng, startAng + sweepAng);
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 14;
      ctx.stroke();

      const spdRatio = Math.min(1.0, this.speedKmh / maxDialKmh);
      ctx.beginPath();
      ctx.arc(cx, cy, rad, startAng, startAng + spdRatio * sweepAng);
      ctx.strokeStyle = this.speedKmh > 130 ? '#ef4444' : '#38bdf8';
      ctx.lineWidth = 14;
      ctx.stroke();

      const limStart = startAng + (130 / maxDialKmh) * sweepAng;
      ctx.beginPath();
      ctx.arc(cx, cy, rad + 10, limStart, startAng + sweepAng);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 4;
      ctx.stroke();

      for (let v = 0; v <= maxDialKmh; v += 10) {
        const ang = startAng + (v / maxDialKmh) * sweepAng;
        const isMajor = (v % 20 === 0);
        const rIn = isMajor ? rad - 16 : rad - 10;
        const rOut = rad + 4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
        ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
        ctx.strokeStyle = v >= 130 ? '#f87171' : '#cbd5e1';
        ctx.lineWidth = isMajor ? 2.5 : 1.5;
        ctx.stroke();

        if (isMajor) {
          const rTxt = rad - 30;
          ctx.fillStyle = v >= 130 ? '#fca5a5' : '#e2e8f0';
          ctx.font = 'bold 14px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${v}`, cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt);
        }
      }
      ctx.textBaseline = 'alphabetic';

      const needleAng = startAng + spdRatio * sweepAng;
      ctx.beginPath();
      ctx.moveTo(cx - Math.cos(needleAng) * 18, cy - Math.sin(needleAng) * 18);
      ctx.lineTo(cx + Math.cos(needleAng) * (rad - 6), cy + Math.sin(needleAng) * (rad - 6));
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#f8fafc';
      ctx.fill();

      ctx.fillStyle = '#090d14';
      ctx.fillRect(cx - 56, cy + 32, 112, 54);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx - 56, cy + 32, 112, 54);

      ctx.fillStyle = this.speedKmh > 130 ? '#f87171' : '#ffffff';
      ctx.font = 'bold 38px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(this.speedKmh)}`, cx, cy + 68);
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('km/h', cx, cy + 82);

      ctx.fillStyle = '#131d29';
      ctx.fillRect(328, 14, 148, 292);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.strokeRect(328, 14, 148, 292);

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 15px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('MR / BC kPa', 402, 42);

      ctx.beginPath();
      ctx.arc(402, 108, 44, 0, Math.PI * 2);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(402, 108);
      ctx.lineTo(402 + Math.cos(-0.4) * 36, 108 + Math.sin(-0.4) * 36);
      ctx.strokeStyle = '#f8fafc';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(402, 224, 44, 0, Math.PI * 2);
      ctx.strokeStyle = '#475569';
      ctx.stroke();
      const bcAng = Math.PI * 0.75 + (this.notch < 0 ? (Math.abs(this.notch) / 8) * 1.4 : 0);
      ctx.beginPath();
      ctx.moveTo(402, 224);
      ctx.lineTo(402 + Math.cos(bcAng) * 36, 224 + Math.sin(bcAng) * 36);
      ctx.strokeStyle = '#f97316';
      ctx.stroke();

      const lamps = [
        { label: '戸閉', active: !this.doorsOpen, onColor: '#22c55e' },
        { label: 'ATS-SK', active: true, onColor: '#22c55e' },
        { label: 'EB', active: this.notch === -8, onColor: '#ef4444' },
        { label: '力行', active: this.notch > 0, onColor: '#f59e0b' },
        { label: '回生', active: this.notch < 0 && this.speedKmh > 6, onColor: '#38bdf8' }
      ];
      lamps.forEach((lp, idx) => {
        const ly = 18 + idx * 57;
        ctx.fillStyle = lp.active ? lp.onColor : '#1e293b';
        ctx.fillRect(490, ly, 136, 46);
        ctx.fillStyle = lp.active ? '#090d12' : '#64748b';
        ctx.font = 'bold 20px "Hiragino Kaku Gothic ProN", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lp.label, 558, ly + 30);
      });

      this.cabGaugeTex.needsUpdate = true;
    }

    const mCtx = this.cabMonitorCtx;
    if (mCtx) {
      mCtx.fillStyle = '#07131f';
      mCtx.fillRect(0, 0, 256, 192);
      mCtx.strokeStyle = '#0284c7';
      mCtx.lineWidth = 4;
      mCtx.strokeRect(2, 2, 252, 188);

      mCtx.fillStyle = '#0284c7';
      mCtx.fillRect(4, 4, 248, 28);
      mCtx.fillStyle = '#ffffff';
      mCtx.font = 'bold 15px sans-serif';
      mCtx.textAlign = 'left';
      mCtx.fillText('883系 ソニック 車両モニタ', 12, 23);

      for (let c = 0; c < 7; c++) {
        const cx = 14 + c * 33;
        mCtx.fillStyle = this.doorsOpen ? '#f97316' : '#0ea5e9';
        mCtx.fillRect(cx, 50, 29, 22);
        mCtx.fillStyle = '#ffffff';
        mCtx.font = 'bold 11px sans-serif';
        mCtx.fillText(`${c + 1}`, cx + 11, 65);
      }

      const nextSt = this.getNextStation();
      mCtx.fillStyle = '#facc15';
      mCtx.font = 'bold 16px "Hiragino Kaku Gothic ProN", sans-serif';
      mCtx.fillText(`次駅: ${nextSt ? nextSt.name : '博多'}`, 14, 108);

      mCtx.fillStyle = '#4ade80';
      mCtx.font = 'bold 15px monospace';
      const dist = nextSt ? Math.max(0, Math.round(nextSt.z - this.distance)) : 0;
      mCtx.fillText(`残距離: ${dist} m`, 14, 134);

      mCtx.fillStyle = '#e2e8f0';
      mCtx.font = 'bold 14px sans-serif';
      mCtx.fillText(`ノッチ: ${this.notch === 0 ? 'N' : this.notch > 0 ? 'P' + this.notch : this.notch === -8 ? 'EB' : 'B' + Math.abs(this.notch)}`, 14, 162);

      this.cabMonitorTex.needsUpdate = true;
    }
  }

  getTrackCenterX(z) {
    return (
      Math.sin(z * 0.00235) * 92 +
      Math.sin(z * 0.00088) * 124 +
      Math.cos(z * 0.0041) * 38
    );
  }

  getCurveAndCantInfo(z) {
    const h = 2.0;
    const xm = this.getTrackCenterX(z - h);
    const x0 = this.getTrackCenterX(z);
    const xp = this.getTrackCenterX(z + h);

    const dx = (xp - xm) / (2 * h);
    const d2x = (xp - 2 * x0 + xm) / (h * h);
    const curvature = d2x / Math.pow(1 + dx * dx, 1.5);

    const absCurv = Math.abs(curvature);
    const radius = absCurv > 0.00012 ? Math.round(1 / absCurv) : Infinity;

    const maxCantRad = 9.5 * (Math.PI / 180);
    const rawCant = curvature * 48.0;
    const cantRad = Math.max(-maxCantRad, Math.min(maxCantRad, rawCant));
    const cantDeg = cantRad * (180 / Math.PI);

    return { curvature, radius, cantRad, cantDeg };
  }

  getTrackY(z) {
    let baseH =
      Math.sin(z * 0.00065) * 6.5 +
      Math.cos(z * 0.00028) * 7.5 +
      28.0;

    for (let i = 0; i < this.stations.length; i++) {
      const st = this.stations[i];
      const dz = Math.abs(z - st.z);

      if (st.isTerminal) {
        const flatHalf = 480;
        const rampLen = 420;
        if (dz < flatHalf + rampLen) {
          let w = 1.0;
          if (dz > flatHalf) {
            const t = (dz - flatHalf) / rampLen;
            w = 1.0 - (t * t * (3 - 2 * t));
          }
          const terminalLevel = 34.0;
          baseH = baseH * (1 - w) + terminalLevel * w;
        }
      } else {
        const flatHalf = 220;
        const rampLen = 240;
        if (dz < flatHalf + rampLen) {
          let w = 1.0;
          if (dz > flatHalf) {
            const t = (dz - flatHalf) / rampLen;
            w = 1.0 - (t * t * (3 - 2 * t));
          }
          const stCenterH =
            Math.sin(st.z * 0.00065) * 6.5 +
            Math.cos(st.z * 0.00028) * 7.5 +
            28.0;
          baseH = baseH * (1 - w) + stCenterH * w;
        }
      }
    }
    return baseH;
  }

  getGroundBaseY(z) {
    const trackY = this.getTrackY(z);
    let clearance = 0.65;

    for (let i = 0; i < this.stations.length; i++) {
      const st = this.stations[i];
      if (!st.isTerminal) continue;
      const dz = Math.abs(z - st.z);
      if (dz < 560) {
        const w = dz <= 320 ? 1.0 : Math.cos(((dz - 320) / 240) * (Math.PI * 0.5));
        clearance = Math.max(clearance, 12.5 * w);
      }
    }

    const bridgeWave = Math.sin(z * 0.0009);
    if (bridgeWave > 0.55) {
      clearance = Math.max(clearance, (bridgeWave - 0.55) * 22.0);
    }

    return trackY - clearance;
  }

  getGradePermil(z) {
    const dy = this.getTrackY(z + 5) - this.getTrackY(z - 5);
    const permil = (dy / 10) * 1000;
    return Math.abs(permil) < 0.08 ? 0 : permil;
  }

  getSceneryZoneAt(z) {
    const idx = Math.floor(Math.max(0, z) / 2600) % SCENERY_ZONES.length;
    return { index: idx, ...SCENERY_ZONES[idx] };
  }

  getStationInfoAt(z) {
    for (let i = 0; i < this.stations.length; i++) {
      const st = this.stations[i];
      const halfZone = st.isTerminal ? 275 : 215;
      if (z >= st.z - halfZone && z <= st.z + halfZone) {
        return { station: st, index: i };
      }
    }
    return null;
  }

  isStoppingStation(st) {
    return this.trainType === 'local' || st.expressStop;
  }

  getSidingSpreadFactor(z) {
    const info = this.getStationInfoAt(z);
    if (!info) return 0;
    const st = info.station;
    const absDz = Math.abs(z - st.z);
    const platHalf = st.isTerminal ? 150 : 115;
    const turnoutOuter = st.isTerminal ? 245 : 185;
    if (absDz <= platHalf) return 1.0;
    if (absDz < turnoutOuter) {
      const t = (turnoutOuter - absDz) / (turnoutOuter - platHalf);
      return t * t * (3 - 2 * t);
    }
    return 0;
  }

  getOwnTrackOffsetX(z) {
    const base = TRACK_X.DOWN_MAIN;
    const info = this.getStationInfoAt(z);
    if (!info) return base;
    const st = info.station;
    if (!this.isStoppingStation(st)) return base;

    const targetOffset = st.assignedTrackOffset;
    const spread = this.getSidingSpreadFactor(z);
    return base + (targetOffset - base) * spread;
  }

  createRibbonMesh(material, renderOrder = 0) {
    const segs = this.ribbonSegments;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array((segs + 1) * 2 * 3);
    const uvs = new Float32Array((segs + 1) * 2 * 2);
    const indices = [];

    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    material.side = THREE.DoubleSide;

    const mesh = new THREE.Mesh(geo, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = renderOrder;
    this.scene.add(mesh);
    return mesh;
  }

  buildTrackRibbons() {
    this.groundMat = new THREE.MeshBasicMaterial({ color: 0x526456 });
    this.groundRibbon = this.createRibbonMesh(this.groundMat, 0);

    const ballastTopMat = new THREE.MeshBasicMaterial({ map: this.ballastTex });
    const ballastSlopeMat = new THREE.MeshBasicMaterial({ map: this.ballastTex, color: 0xaeb2b8 });
    const viaductDeckMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });

    this.ballastSlopeLeft = this.createRibbonMesh(ballastSlopeMat, 1);
    this.ballastTopMain = this.createRibbonMesh(ballastTopMat, 1);
    this.ballastSlopeRight = this.createRibbonMesh(ballastSlopeMat, 1);
    this.viaductDeckRibbon = this.createRibbonMesh(viaductDeckMat, 1);

    const railMat = new THREE.MeshStandardMaterial({
      color: 0x89949e,
      metalness: 0.85,
      roughness: 0.2
    });
    this.downMainRailL = this.createRibbonMesh(railMat, 3);
    this.downMainRailR = this.createRibbonMesh(railMat, 3);
    this.upMainRailL = this.createRibbonMesh(railMat, 3);
    this.upMainRailR = this.createRibbonMesh(railMat, 3);

    this.downSidingRailL = this.createRibbonMesh(railMat, 3);
    this.downSidingRailR = this.createRibbonMesh(railMat, 3);
    this.upSidingRailL = this.createRibbonMesh(railMat, 3);
    this.upSidingRailR = this.createRibbonMesh(railMat, 3);

    this.downOuterRailL = this.createRibbonMesh(railMat, 3);
    this.downOuterRailR = this.createRibbonMesh(railMat, 3);
    this.upOuterRailL = this.createRibbonMesh(railMat, 3);
    this.upOuterRailR = this.createRibbonMesh(railMat, 3);

    const wireMat = new THREE.MeshBasicMaterial({ color: 0x1e242b });
    this.downMainWireT = this.createRibbonMesh(wireMat, 4);
    this.downMainWireM = this.createRibbonMesh(wireMat, 4);
    this.upMainWireT = this.createRibbonMesh(wireMat, 4);
    this.upMainWireM = this.createRibbonMesh(wireMat, 4);
    this.downSidingWireT = this.createRibbonMesh(wireMat, 4);
    this.upSidingWireT = this.createRibbonMesh(wireMat, 4);
  }

  buildSleepersAndPoles() {
    const sleeperGeo = new THREE.BoxGeometry(2.15, 0.14, 0.24);
    const sleeperMat = new THREE.MeshLambertMaterial({ map: this.sleeperTex });

    const totalSleepers = 3200;
    this.sleeperInst = new THREE.InstancedMesh(sleeperGeo, sleeperMat, totalSleepers);
    this.sleeperInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.sleeperInst.frustumCulled = false;
    this.sleeperInst.renderOrder = 2;
    this.scene.add(this.sleeperInst);

    const pierGeo = new THREE.BoxGeometry(2.2, 22, 1.8);
    const pierMat = new THREE.MeshLambertMaterial({ color: 0x7c8b99 });
    this.pierInst = new THREE.InstancedMesh(pierGeo, pierMat, 120);
    this.pierInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.pierInst.frustumCulled = false;
    this.scene.add(this.pierInst);

    const poleMat = new THREE.MeshLambertMaterial({ color: 0x788490 });
    this.poleGroup = new THREE.Group();
    this.scene.add(this.poleGroup);
    for (let i = 0; i < 24; i++) {
      const g = new THREE.Group();
      const postL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 7.6, 0.24), poleMat);
      postL.position.set(4.6, 3.6, 0);
      const postR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 7.6, 0.24), poleMat);
      postR.position.set(-4.6, 3.6, 0);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.24, 0.22), poleMat);
      beam.position.set(0, 6.9, 0);
      g.add(postL, postR, beam);
      this.poleGroup.add(g);
      this.catenaryPoles.push(g);
    }

    const treeTrunkMat = new THREE.MeshLambertMaterial({ color: 0x4e342e });
    const treeLeafMat = new THREE.MeshLambertMaterial({ color: 0x2e7d32 });
    const bldgMats = [
      new THREE.MeshLambertMaterial({ color: 0xd7ccc8 }),
      new THREE.MeshLambertMaterial({ color: 0xcfd8dc }),
      new THREE.MeshLambertMaterial({ color: 0x90a4ae })
    ];

    for (let i = 0; i < 96; i++) {
      const prop = new THREE.Group();
      const h = 8 + (i % 6) * 4.5;
      const w = 7 + (i % 4) * 2.5;
      const bldg = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), bldgMats[i % bldgMats.length]);
      bldg.position.y = h / 2;
      bldg.name = 'bldg';

      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.38, 2.6, 6), treeTrunkMat);
      trunk.position.y = 1.3;
      const crown = new THREE.Mesh(new THREE.ConeGeometry(2.3, 6.0, 7), treeLeafMat);
      crown.position.y = 4.8;
      tree.add(trunk, crown);
      tree.name = 'tree';

      prop.add(bldg, tree);
      prop.userData = {
        slotIndex: i,
        side: i % 2 === 0 ? 1 : -1,
        offset: 25 + (i % 8) * 7.5
      };
      this.scene.add(prop);
      this.sceneryProps.push(prop);
    }
  }

  // 大きい駅は1・2・3番線、小さい駅はすべて1番線（待避線）に統一
  assignRandomTrackForStation(stObj) {
    if (stObj.seq === 0) {
      const choices = [
        { bansen: '1番線', offset: TRACK_X.DOWN_OUTER },
        { bansen: '2番線', offset: TRACK_X.DOWN_SIDING }
      ];
      const pick = choices[Math.floor(Math.random() * choices.length)];
      stObj.assignedBansen = pick.bansen;
      stObj.assignedTrackOffset = pick.offset;
      return;
    }

    if (stObj.isTerminal) {
      const choices = [
        { bansen: '1番線', offset: TRACK_X.DOWN_OUTER },
        { bansen: '2番線', offset: TRACK_X.DOWN_SIDING },
        { bansen: '3番線', offset: TRACK_X.DOWN_MAIN }
      ];
      const pick = choices[Math.floor(Math.random() * choices.length)];
      stObj.assignedBansen = pick.bansen;
      stObj.assignedTrackOffset = pick.offset;
    } else {
      stObj.assignedBansen = '1番線';
      stObj.assignedTrackOffset = TRACK_X.DOWN_SIDING;
    }
  }

  extendRoute(targetZ) {
    while (this.generatedUntil < targetZ) {
      const stData = KYUSHU_LOOP_STATIONS[this.nextStationSeq % KYUSHU_LOOP_STATIONS.length];
      const prevData = KYUSHU_LOOP_STATIONS[(this.nextStationSeq - 1 + KYUSHU_LOOP_STATIONS.length) % KYUSHU_LOOP_STATIONS.length];
      const nextData = KYUSHU_LOOP_STATIONS[(this.nextStationSeq + 1) % KYUSHU_LOOP_STATIONS.length];

      let spacing = 0;
      if (this.nextStationSeq > 0) {
        const isLocalInterval = (!stData.expressStop || !prevData.expressStop);
        spacing = isLocalInterval
          ? (880 + (this.nextStationSeq % 3) * 110)
          : (1320 + (this.nextStationSeq % 3) * 120);
      }
      this.generatedUntil += spacing;

      const stationObj = {
        seq: this.nextStationSeq,
        z: this.generatedUntil,
        name: stData.name,
        kana: stData.kana,
        line: stData.line,
        expressStop: stData.expressStop,
        isTerminal: !!stData.isTerminal,
        prevName: prevData.name,
        nextName: nextData.name,
        hasLocalWaiting: (!stData.expressStop && (this.nextStationSeq % 2 === 1)),
        waitingTrains: []
      };

      this.assignRandomTrackForStation(stationObj);
      this.stations.push(stationObj);
      this.buildStation3D(stationObj);
      this.nextStationSeq++;
    }

    while (this.stations.length > 0 && this.stations[0].z < this.distance - 500) {
      const oldSt = this.stations.shift();
      const meshGroup = this.stationMeshes.get(oldSt.seq);
      if (meshGroup) {
        this.scene.remove(meshGroup);
        meshGroup.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (obj.material.map) obj.material.map.dispose();
            obj.material.dispose();
          }
        });
        this.stationMeshes.delete(oldSt.seq);
      }
    }
  }

  createJRKyushuSignTexture(st) {
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, 504, 248);

    ctx.fillStyle = st.line === '日豊本線' ? '#0277bd' : '#d32f2f';
    ctx.fillRect(8, 152, 496, 36);

    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'center';
    ctx.font = 'bold 64px "Hiragino Kaku Gothic ProN", "Meiryo", sans-serif';
    ctx.fillText(st.name, 256, 86);

    ctx.fillStyle = '#334155';
    ctx.font = 'bold 28px "Hiragino Kaku Gothic ProN", "Meiryo", sans-serif';
    ctx.fillText(st.kana, 256, 134);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`◀  ${st.line}${st.isTerminal ? '（高架ターミナル）' : ''}  ▶`, 256, 177);

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 24px "Hiragino Kaku Gothic ProN", "Meiryo", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`← ${st.prevName}`, 24, 228);
    ctx.textAlign = 'right';
    ctx.fillText(`${st.nextName} →`, 488, 228);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }

  createDepartureBoardTexture(st) {
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 192;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#090d12';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 506, 186);

    ctx.fillStyle = '#ef4444';
    ctx.fillRect(16, 22, 92, 36);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('特急', 38, 48);

    ctx.fillStyle = '#4ade80';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('17:24', 124, 49);

    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 26px "Hiragino Kaku Gothic ProN", sans-serif';
    ctx.fillText(`${st.nextName} 方面`, 216, 49);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(st.assignedBansen || '1番線', 424, 49);

    ctx.fillStyle = '#2563eb';
    ctx.fillRect(16, 78, 92, 36);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('普通', 38, 104);

    ctx.fillStyle = '#4ade80';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('17:38', 124, 105);

    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 26px "Hiragino Kaku Gothic ProN", sans-serif';
    ctx.fillText('各駅停車', 216, 105);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('2番線', 424, 105);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(12, 134, 488, 42);
    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 20px "Hiragino Kaku Gothic ProN", sans-serif';
    ctx.fillText('黄色い点字ブロックの内側でお待ちください', 36, 162);

    return new THREE.CanvasTexture(canvas);
  }

  createTerminalFacadeTexture(st) {
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#102030';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#d32f2f';
    ctx.fillRect(14, 18, 86, 92);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px sans-serif';
    ctx.fillText('JR', 26, 80);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 54px "Hiragino Kaku Gothic ProN", "Meiryo", sans-serif';
    ctx.fillText(`JR ${st.name}駅`, 122, 78);
    ctx.fillStyle = '#90caf9';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`${st.line}  ELEVATED TERMINAL`, 124, 108);

    return new THREE.CanvasTexture(canvas);
  }

  buildCurvedPlatformStrip(stZ, halfLen, offsetFromCenter, width, height, material) {
    const segs = 36;
    const geo = new THREE.BufferGeometry();
    const positions = [];
    const uvs = [];
    const indices = [];

    const xInner = offsetFromCenter - width / 2;
    const xOuter = offsetFromCenter + width / 2;

    for (let i = 0; i <= segs; i++) {
      const frac = i / segs;
      const z = stZ - halfLen + frac * (halfLen * 2);
      const cx = this.getTrackCenterX(z);
      const cy = this.getTrackY(z);
      const { cantRad } = this.getCurveAndCantInfo(z);
      const yOff = Math.sin(cantRad) * offsetFromCenter;
      const vCoord = frac * (halfLen * 0.45);

      positions.push(
        cx + xInner, cy + yOff - 0.1, z,
        cx + xInner, cy + yOff + height, z,
        cx + xOuter, cy + yOff + height, z,
        cx + xOuter, cy + yOff - 0.1, z
      );
      uvs.push(
        0, vCoord,
        0, vCoord,
        width * 0.5, vCoord,
        width * 0.5, vCoord
      );
    }

    for (let i = 0; i < segs; i++) {
      const b = i * 4;
      const n = (i + 1) * 4;
      indices.push(b + 0, n + 0, b + 1, b + 1, n + 0, n + 1);
      indices.push(b + 1, n + 1, b + 2, b + 2, n + 1, n + 2);
      indices.push(b + 2, n + 2, b + 3, b + 3, n + 2, n + 3);
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    material.side = THREE.DoubleSide;
    return new THREE.Mesh(geo, material);
  }

  buildTurnoutPoint3D(zPoint, mainX, sidingX, isEntering) {
    const ptGroup = new THREE.Group();
    const cx = this.getTrackCenterX(zPoint);
    const cy = this.getTrackY(zPoint);
    const yaw = Math.atan2(this.getTrackCenterX(zPoint + 1) - cx, 1);

    ptGroup.position.set(cx + mainX, cy + 0.18, zPoint);
    ptGroup.rotation.y = yaw;

    const steelMat = new THREE.MeshStandardMaterial({ color: 0x909aa3, metalness: 0.85, roughness: 0.22 });
    const guardMat = new THREE.MeshStandardMaterial({ color: 0x525b63, metalness: 0.7, roughness: 0.35 });
    const boxMat = new THREE.MeshLambertMaterial({ color: 0x263238 });
    const signYellow = new THREE.MeshBasicMaterial({ color: 0xffd600 });
    const signBlue = new THREE.MeshBasicMaterial({ color: 0x00b0ff });

    const dirSign = (sidingX > mainX) ? 1 : -1;
    const zSign = isEntering ? 1 : -1;

    [-0.533, 0.533].forEach((rOff) => {
      const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 14.0), steelMat);
      tongue.position.set(rOff + dirSign * 0.35, 0.02, zSign * 5.0);
      tongue.rotation.y = dirSign * zSign * 0.052;
      ptGroup.add(tongue);
    });

    const guardRail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.15, 6.5), guardMat);
    guardRail.position.set(-dirSign * 0.44, 0.03, zSign * 9.5);
    ptGroup.add(guardRail);

    const frog = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.15, 3.2), steelMat);
    frog.position.set(dirSign * 0.533, 0.02, zSign * 10.5);
    ptGroup.add(frog);

    const machineX = dirSign * 1.65;
    const machine = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.42, 0.95), boxMat);
    machine.position.set(machineX, 0.15, 0);

    const rod = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.06, 0.12), guardMat);
    rod.position.set(dirSign * 0.85, 0.06, 0);

    const indicatorPost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.35, 8), boxMat);
    indicatorPost.position.set(machineX, 0.68, 0);

    const indicatorDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 16), signYellow);
    indicatorDisc.rotation.x = Math.PI / 2;
    indicatorDisc.position.set(machineX, 1.25, 0);

    const arrowBar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.1), signBlue);
    arrowBar.position.set(machineX, 1.25, 0);
    arrowBar.rotation.z = dirSign * 0.45;

    ptGroup.add(machine, rod, indicatorPost, indicatorDisc, arrowBar);
    return ptGroup;
  }

  buildPlatformAmenities(st, group, platCenterX, isWidePlatform) {
    const depTex = this.createDepartureBoardTexture(st);
    const depMat = new THREE.MeshBasicMaterial({ map: depTex });
    const frameMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });

    [-22, 22].forEach((zOff) => {
      const bz = st.z + zOff;
      const bcx = this.getTrackCenterX(bz);
      const bcy = this.getTrackY(bz);
      const byaw = Math.atan2(this.getTrackCenterX(bz + 1) - bcx, 1);

      const boardGrp = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.85, 0.22), frameMat);
      const faceF = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.76), depMat);
      faceF.position.z = 0.12;
      const faceB = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.76), depMat);
      faceB.position.z = -0.12;
      faceB.rotation.y = Math.PI;

      const hangerL = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 6), frameMat);
      hangerL.position.set(-0.7, 0.9, 0);
      const hangerR = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 6), frameMat);
      hangerR.position.set(0.7, 0.9, 0);

      boardGrp.add(box, faceF, faceB, hangerL, hangerR);
      boardGrp.position.set(bcx + platCenterX, bcy + 3.85, bz);
      boardGrp.rotation.y = byaw;
      group.add(boardGrp);
    });

    if (isWidePlatform) {
      const sz = st.z + 4;
      const scx = this.getTrackCenterX(sz);
      const scy = this.getTrackY(sz);
      const syaw = Math.atan2(this.getTrackCenterX(sz + 1) - scx, 1);

      const shopGrp = new THREE.Group();
      const shopMat = new THREE.MeshBasicMaterial({ map: this.convenienceTex });
      const wallMat = new THREE.MeshLambertMaterial({ color: 0xe2e8f0 });

      const storeBody = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.6, 11.0), wallMat);
      storeBody.position.y = 1.3;

      const frontSignL = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 2.55), shopMat);
      frontSignL.position.set(1.07, 1.3, 0);
      frontSignL.rotation.y = Math.PI / 2;

      const frontSignR = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 2.55), shopMat);
      frontSignR.position.set(-1.07, 1.3, 0);
      frontSignR.rotation.y = -Math.PI / 2;

      shopGrp.add(storeBody, frontSignL, frontSignR);
      shopGrp.position.set(scx + platCenterX, scy + 1.12, sz);
      shopGrp.rotation.y = syaw;
      group.add(shopGrp);

      const vz = st.z - 12;
      const vcx = this.getTrackCenterX(vz);
      const vcy = this.getTrackY(vz);
      const vyaw = Math.atan2(this.getTrackCenterX(vz + 1) - vcx, 1);
      const vendGrp = new THREE.Group();
      const vm1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.85, 1.1), new THREE.MeshLambertMaterial({ color: 0xdc2626 }));
      vm1.position.set(0, 0.92, -0.65);
      const vm2 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.85, 1.1), new THREE.MeshLambertMaterial({ color: 0x0284c7 }));
      vm2.position.set(0, 0.92, 0.65);
      vendGrp.add(vm1, vm2);
      vendGrp.position.set(vcx + platCenterX, vcy + 1.12, vz);
      vendGrp.rotation.y = vyaw;
      group.add(vendGrp);
    }
  }

  buildTerminalStationBuilding(st, group) {
    const cx = this.getTrackCenterX(st.z);
    const cy = this.getTrackY(st.z);
    const yaw = Math.atan2(this.getTrackCenterX(st.z + 1) - cx, 1);

    const buildingGroup = new THREE.Group();
    buildingGroup.position.set(cx, cy, st.z);
    buildingGroup.rotation.y = yaw;

    const glassWallMat = new THREE.MeshStandardMaterial({
      map: this.terminalGlassTex,
      metalness: 0.45,
      roughness: 0.25
    });
    const concreteMat = new THREE.MeshLambertMaterial({ color: 0xe2e8f0 });
    const steelTrussMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 });
    const glassCanopyMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.56,
      metalness: 0.3,
      roughness: 0.15
    });

    const mainBldg = new THREE.Mesh(new THREE.BoxGeometry(14, 30, 108), glassWallMat);
    mainBldg.position.set(27.0, 3.0, 0);
    const roofParapet = new THREE.Mesh(new THREE.BoxGeometry(14.6, 1.2, 108.6), concreteMat);
    roofParapet.position.set(27.0, 18.2, 0);
    buildingGroup.add(mainBldg, roofParapet);

    const signTex = this.createTerminalFacadeTexture(st);
    const facadeBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(19, 4.8),
      new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide })
    );
    facadeBoard.position.set(19.9, 14.2, 0);
    facadeBoard.rotation.y = -Math.PI / 2;
    buildingGroup.add(facadeBoard);

    const subBldg = new THREE.Mesh(new THREE.BoxGeometry(12, 26, 92), glassWallMat);
    subBldg.position.set(-26.0, 1.0, 0);
    buildingGroup.add(subBldg);

    const concourse = new THREE.Mesh(new THREE.BoxGeometry(38, 4.5, 24), glassWallMat);
    concourse.position.set(0, 8.4, -14);
    const concourseFloor = new THREE.Mesh(new THREE.BoxGeometry(38.4, 0.6, 24.4), concreteMat);
    concourseFloor.position.set(0, 6.0, -14);
    buildingGroup.add(concourse, concourseFloor);

    const shedRoof = new THREE.Mesh(new THREE.BoxGeometry(36.0, 0.35, 156), glassCanopyMat);
    shedRoof.position.set(0, 10.0, 0);
    buildingGroup.add(shedRoof);

    for (let tz = -70; tz <= 70; tz += 20) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(36.2, 0.45, 0.45), steelTrussMat);
      beam.position.set(0, 9.75, tz);
      const colL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 9.8, 0.45), steelTrussMat);
      colL.position.set(17.6, 4.9, tz);
      const colR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 9.8, 0.45), steelTrussMat);
      colR.position.set(-17.6, 4.9, tz);
      buildingGroup.add(beam, colL, colR);
    }

    group.add(buildingGroup);
  }

  buildStation3D(st) {
    const group = new THREE.Group();

    // ホーム床材をリアルなアスファルト舗装色に設定
    const platMat = new THREE.MeshLambertMaterial({ map: this.asphaltTex, color: 0x525862 });
    const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xffd600 });
    const roofMat = new THREE.MeshLambertMaterial({ color: 0x455a64 });
    const halfPlat = st.isTerminal ? 136 : 84;

    if (st.isTerminal) {
      // 1番線外側単式ホーム(x=17.6, 幅3.4m) / 2・3番線島式ホーム(x=11.1, 幅4.8m)
      group.add(
        this.buildCurvedPlatformStrip(st.z, halfPlat, 17.6, 3.4, 1.12, platMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, 16.15, 0.18, 1.14, yellowLineMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, 11.1, 4.8, 1.12, platMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, 13.25, 0.16, 1.14, yellowLineMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, 8.95, 0.16, 1.14, yellowLineMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, 4.85, 1.1, 1.12, platMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, -4.85, 1.1, 1.12, platMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, -11.1, 4.8, 1.12, platMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, -8.95, 0.16, 1.14, yellowLineMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, -13.25, 0.16, 1.14, yellowLineMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, -17.6, 3.4, 1.12, platMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, -16.15, 0.18, 1.14, yellowLineMat)
      );

      this.buildPlatformAmenities(st, group, 11.1, true);
      this.buildPlatformAmenities(st, group, -11.1, true);

      group.add(
        this.buildTurnoutPoint3D(st.z - 225, TRACK_X.DOWN_MAIN, TRACK_X.DOWN_SIDING, true),
        this.buildTurnoutPoint3D(st.z - 200, TRACK_X.DOWN_SIDING, TRACK_X.DOWN_OUTER, true),
        this.buildTurnoutPoint3D(st.z + 200, TRACK_X.DOWN_SIDING, TRACK_X.DOWN_OUTER, false),
        this.buildTurnoutPoint3D(st.z + 225, TRACK_X.DOWN_MAIN, TRACK_X.DOWN_SIDING, false),
        this.buildTurnoutPoint3D(st.z - 225, TRACK_X.UP_MAIN, TRACK_X.UP_SIDING, true),
        this.buildTurnoutPoint3D(st.z + 225, TRACK_X.UP_MAIN, TRACK_X.UP_SIDING, false)
      );

      this.buildTerminalStationBuilding(st, group);
    } else {
      // 小さい駅（1番線＝待避線 X=7.8、2番線＝本線 X=1.9）：相対式アスファルトホーム
      group.add(
        this.buildCurvedPlatformStrip(st.z, halfPlat, 10.9, 3.2, 1.12, platMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, 9.45, 0.18, 1.14, yellowLineMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, -10.9, 3.2, 1.12, platMat),
        this.buildCurvedPlatformStrip(st.z, halfPlat, -9.45, 0.18, 1.14, yellowLineMat)
      );

      this.buildPlatformAmenities(st, group, 10.9, false);

      group.add(
        this.buildTurnoutPoint3D(st.z - 172, TRACK_X.DOWN_MAIN, TRACK_X.DOWN_SIDING, true),
        this.buildTurnoutPoint3D(st.z + 172, TRACK_X.DOWN_MAIN, TRACK_X.DOWN_SIDING, false),
        this.buildTurnoutPoint3D(st.z - 172, TRACK_X.UP_MAIN, TRACK_X.UP_SIDING, true),
        this.buildTurnoutPoint3D(st.z + 172, TRACK_X.UP_MAIN, TRACK_X.UP_SIDING, false)
      );

      for (let rz = -42; rz <= 42; rz += 14) {
        const zPos = st.z + rz;
        const cx = this.getTrackCenterX(zPos);
        const cy = this.getTrackY(zPos);
        const yaw = Math.atan2(this.getTrackCenterX(zPos + 1) - cx, 1);

        [10.9, -10.9].forEach((sideX) => {
          const roofSeg = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.22, 14.2), roofMat);
          roofSeg.position.set(cx + sideX, cy + 4.35, zPos);
          roofSeg.rotation.y = yaw;

          const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 3.3, 8), roofMat);
          pillar.position.set(cx + sideX, cy + 2.7, zPos);
          group.add(roofSeg, pillar);
        });
      }
    }

    const signTex = this.createJRKyushuSignTexture(st);
    const signMat = new THREE.MeshBasicMaterial({ map: signTex });
    const postMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
    const signX = st.isTerminal ? 11.1 : 10.5;

    [-34, 34].forEach((zOff) => {
      const sz = st.z + zOff;
      const scx = this.getTrackCenterX(sz);
      const scy = this.getTrackY(sz);
      const syaw = Math.atan2(this.getTrackCenterX(sz + 1) - scx, 1);

      const signGroup = new THREE.Group();
      const boardFront = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), signMat);
      boardFront.position.set(0, 2.75, 0.03);
      const boardBack = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), signMat);
      boardBack.position.set(0, 2.75, -0.03);
      boardBack.rotation.y = Math.PI;

      const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(2.44, 1.24, 0.05), postMat);
      boardFrame.position.y = 2.75;

      const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 8), postMat);
      p1.position.set(-0.9, 1.4, 0);
      const p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 8), postMat);
      p2.position.set(0.9, 1.4, 0);

      signGroup.add(boardFront, boardBack, boardFrame, p1, p2);
      signGroup.position.set(scx + signX, scy + 1.12, sz);
      signGroup.rotation.y = syaw + Math.PI;
      group.add(signGroup);
    });

    if (st.isTerminal) {
      const candidateLanes = [
        { offset: TRACK_X.DOWN_OUTER, series: '811', cars: 4 },
        { offset: TRACK_X.DOWN_SIDING, series: '883', cars: 5 },
        { offset: TRACK_X.UP_SIDING, series: '787', cars: 5 }
      ];
      candidateLanes.forEach((lane) => {
        if (Math.abs(lane.offset - st.assignedTrackOffset) > 0.5) {
          const isDown = lane.offset > 0;
          const tr = this.createDetailedTrain(lane.series, lane.cars, isDown);
          this.placeArticulatedTrainOnTrack(tr, st.z + (isDown ? 14 : -14), lane.offset, isDown);
          group.add(tr.root);
          st.waitingTrains.push(tr.root);
        }
      });
    } else if (st.hasLocalWaiting && Math.abs(st.assignedTrackOffset - TRACK_X.DOWN_SIDING) > 0.5) {
      const waitingSeries = (st.seq % 4 === 1) ? '811' : '813';
      const waitingCars = waitingSeries === '811' ? 4 : 3;
      const trainObj = this.createDetailedTrain(waitingSeries, waitingCars, true);
      this.placeArticulatedTrainOnTrack(trainObj, st.z + 10, TRACK_X.DOWN_SIDING, true);
      trainObj.root.visible = !this.isStoppingStation(st);
      group.add(trainObj.root);
      st.waitingTrains.push(trainObj.root);
    }

    this.scene.add(group);
    this.stationMeshes.set(st.seq, group);
  }

  // 883系・787系・813系・811系 高精細列車生成
  createDetailedTrain(series, numCars, isDownDirection = false) {
    const root = new THREE.Group();
    const cars = [];

    const is883 = (series === '883');
    const is787 = (series === '787');
    const is811 = (series === '811');

    const bodyMat = is883
      ? new THREE.MeshPhysicalMaterial({
          map: this.side883Tex,
          color: 0xdbeafe,
          emissive: 0x001a4d,
          emissiveIntensity: 0.35,
          metalness: 0.52,
          roughness: 0.16,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08
        })
      : is787
        ? new THREE.MeshPhysicalMaterial({
            map: this.side787Tex,
            color: 0xe2e8f0,
            emissive: 0x161b22,
            emissiveIntensity: 0.28,
            metalness: 0.48,
            roughness: 0.2,
            clearcoat: 0.9,
            clearcoatRoughness: 0.1
          })
        : is811
          ? new THREE.MeshPhysicalMaterial({
              map: this.side811Tex,
              color: 0xf8fafc,
              emissive: 0x0f2544,
              emissiveIntensity: 0.24,
              metalness: 0.54,
              roughness: 0.16,
              clearcoat: 1.0,
              clearcoatRoughness: 0.08
            })
          : new THREE.MeshPhysicalMaterial({
              map: this.side813Tex,
              color: 0xf8fafc,
              emissive: 0x1e293b,
              emissiveIntensity: 0.22,
              metalness: 0.5,
              roughness: 0.18,
              clearcoat: 1.0,
              clearcoatRoughness: 0.09
            });

    const metallicBlueMat = new THREE.MeshPhysicalMaterial({
      color: 0x0066ee,
      emissive: 0x002266,
      emissiveIntensity: 0.42,
      metalness: 0.55,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.07
    });
    const white811Mat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      emissive: 0x1e293b,
      emissiveIntensity: 0.2,
      metalness: 0.32,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08
    });
    const charcoal787Mat = new THREE.MeshPhysicalMaterial({
      color: 0x4b5563,
      emissive: 0x181c22,
      emissiveIntensity: 0.28,
      metalness: 0.48,
      roughness: 0.2,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1
    });
    const roofMat = new THREE.MeshStandardMaterial({
      color: is883 ? 0x0055cc : is787 ? 0x3b424c : 0x8fa0b0,
      emissive: is883 ? 0x001a4d : 0x000000,
      emissiveIntensity: is883 ? 0.3 : 0,
      metalness: 0.45,
      roughness: 0.32
    });
    const underframeMat = new THREE.MeshLambertMaterial({ color: 0x1e242c });
    const darkMaskMat = new THREE.MeshPhysicalMaterial({
      color: 0x0c121a,
      metalness: 0.4,
      roughness: 0.15,
      clearcoat: 0.8
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b192c,
      metalness: 0.85,
      roughness: 0.05,
      clearcoat: 1.0
    });
    const redMat = new THREE.MeshPhysicalMaterial({
      color: 0xdc2626,
      emissive: 0x330505,
      emissiveIntensity: 0.25,
      metalness: 0.35,
      roughness: 0.18,
      clearcoat: 0.9
    });
    const yellowMat = new THREE.MeshBasicMaterial({ color: 0xffea00 });
    const silverMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.72, roughness: 0.18 });

    const headLightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const fogLightMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });
    const tailLightMat = new THREE.MeshBasicMaterial({ color: 0xff1744 });
    const glowHeadMat = new THREE.MeshBasicMaterial({
      map: this.headlightGlowTex,
      color: 0xfffff0,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const glowTailMat = new THREE.MeshBasicMaterial({
      map: this.headlightGlowTex,
      color: 0xff1744,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const addLightGlow = (parent, x, y, z, size, isTail) => {
      const sprite = new THREE.Sprite(isTail ? glowTailMat : glowHeadMat);
      sprite.position.set(x, y, z);
      sprite.scale.set(size, size, 1);
      parent.add(sprite);
    };

    const ledDestMat = new THREE.MeshBasicMaterial({ color: 0xff9100 });
    const gangwayMat = new THREE.MeshLambertMaterial({ color: 0x161b22 });
    const wiperMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });

    const carPitch = (series === '813' || is811) ? 20.3 : 20.8;
    const carBodyLen = (series === '813' || is811) ? 19.5 : 20.0;

    for (let i = 0; i < numCars; i++) {
      const carGroup = new THREE.Group();

      const body = new THREE.Mesh(new THREE.BoxGeometry(2.86, 3.16, carBodyLen), bodyMat);
      body.position.set(0, 2.02, 0);
      carGroup.add(body);

      [-1.44, 1.44].forEach((rx) => {
        const rainGutter = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, carBodyLen), is883 ? metallicBlueMat : silverMat);
        rainGutter.position.set(rx, 3.55, 0);
        const sideSill = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, carBodyLen), is883 ? metallicBlueMat : silverMat);
        sideSill.position.set(rx, 0.52, 0);
        carGroup.add(rainGutter, sideSill);
      });

      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.16, carBodyLen), roofMat);
      roof.position.set(0, 3.64, 0);
      carGroup.add(roof);

      [-4.6, 4.6].forEach((az) => {
        const acUnit = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.3, 4.1), is883 ? metallicBlueMat : silverMat);
        acUnit.position.set(0, 3.83, az);
        const acGrille = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.04, 3.5), underframeMat);
        acGrille.position.set(0, 3.99, az);
        carGroup.add(acUnit, acGrille);
      });

      const hvCable = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, carBodyLen * 0.94), silverMat);
      hvCable.position.set(0.96, 3.74, 0);
      const runBoard = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, carBodyLen * 0.9), silverMat);
      runBoard.position.set(-0.95, 3.73, 0);
      carGroup.add(hvCable, runBoard);

      [-5.4, -2.6, 0.2, 3.0, 5.5].forEach((uz, uIdx) => {
        const eqW = uIdx % 2 === 0 ? 2.42 : 2.24;
        const eqL = uIdx % 2 === 0 ? 2.2 : 1.5;
        const eq = new THREE.Mesh(new THREE.BoxGeometry(eqW, 0.56, eqL), underframeMat);
        eq.position.set(0, 0.55, uz);
        const louver = new THREE.Mesh(new THREE.BoxGeometry(eqW + 0.03, 0.28, eqL * 0.72), silverMat);
        louver.position.set(0, 0.56, uz);
        carGroup.add(eq, louver);
      });

      [-6.9, 6.9].forEach((bz) => {
        const bogieFrame = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.46, 2.54), underframeMat);
        bogieFrame.position.set(0, 0.38, bz);
        carGroup.add(bogieFrame);

        [-1.18, 1.18].forEach((yx) => {
          const damper = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.45, 6), silverMat);
          damper.rotation.x = Math.PI / 2;
          damper.position.set(yx, 0.42, bz);
          carGroup.add(damper);
        });

        [-0.86, 0.86].forEach((wz) => {
          const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.48, 14), underframeMat);
          axle.rotation.z = Math.PI / 2;
          axle.position.set(0, 0.42, bz + wz);
          const wheelL = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.12, 16), silverMat);
          wheelL.rotation.z = Math.PI / 2;
          wheelL.position.set(-0.533, 0.43, bz + wz);
          const wheelR = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.12, 16), silverMat);
          wheelR.rotation.z = Math.PI / 2;
          wheelR.position.set(0.533, 0.43, bz + wz);
          carGroup.add(axle, wheelL, wheelR);
        });
      });

      if (i > 0) {
        const rearBellows = new THREE.Mesh(new THREE.BoxGeometry(1.12, 2.5, 0.52), gangwayMat);
        rearBellows.position.set(0, 1.88, carBodyLen * 0.5 + 0.18);
        carGroup.add(rearBellows);
      }
      if (i < numCars - 1) {
        const frontBellows = new THREE.Mesh(new THREE.BoxGeometry(1.12, 2.5, 0.52), gangwayMat);
        frontBellows.position.set(0, 1.88, -carBodyLen * 0.5 - 0.18);
        carGroup.add(frontBellows);
      }

      if (i === 1 || i === 3) {
        const pZ = 6.2;
        [-0.46, 0.46].forEach((ix) => {
          [-0.45, 0.45].forEach((iz) => {
            const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.24, 8), silverMat);
            ins.position.set(ix, 3.82, pZ + iz);
            carGroup.add(ins);
          });
        });
        const baseFrame = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 1.28), underframeMat);
        baseFrame.position.set(0, 3.96, pZ);
        const lowerArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.74, 0.08), silverMat);
        lowerArm.position.set(0, 4.28, pZ - 0.22);
        lowerArm.rotation.x = 0.55;
        const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.8, 0.07), silverMat);
        upperArm.position.set(0, 4.66, pZ - 0.05);
        upperArm.rotation.x = -0.52;
        const collectorHead = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.05, 0.18), silverMat);
        collectorHead.position.set(0, 4.94, pZ + 0.25);
        const contactStrip = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.03, 0.08), fogLightMat);
        contactStrip.position.set(0, 4.97, pZ + 0.25);
        carGroup.add(baseFrame, lowerArm, upperArm, collectorHead, contactStrip);
      }

      const isLeadCar = (i === 0);
      const isTailCar = (i === numCars - 1);

      if (isLeadCar || isTailCar) {
        const endSign = isLeadCar ? -1 : 1;
        const endZ = endSign * (carBodyLen * 0.5);
        const showTailLight = isTailCar || isDownDirection;
        const lampMat = showTailLight ? tailLightMat : headLightMat;

        [-1.44, 1.44].forEach((dx) => {
          const crewDoor = new THREE.Mesh(
            new THREE.BoxGeometry(0.04, 2.0, 0.64),
            is883 ? metallicBlueMat : is811 ? white811Mat : darkMaskMat
          );
          crewDoor.position.set(dx, 1.86, endZ - endSign * 0.56);
          const crewWin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.62, 0.42), glassMat);
          crewWin.position.set(dx, 2.42, endZ - endSign * 0.56);
          const handRail = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.15, 6), silverMat);
          handRail.position.set(dx + (dx > 0 ? 0.03 : -0.03), 1.65, endZ - endSign * 0.22);
          carGroup.add(crewDoor, crewWin, handRail);
        });

        if (is883) {
          const noseLower = new THREE.Mesh(new THREE.BoxGeometry(2.84, 1.56, 2.45), metallicBlueMat);
          noseLower.position.set(0, 1.24, endZ + endSign * 1.05);
          noseLower.rotation.x = -endSign * 0.14;

          const noseUpper = new THREE.Mesh(new THREE.BoxGeometry(2.68, 1.48, 2.05), metallicBlueMat);
          noseUpper.position.set(0, 2.46, endZ + endSign * 0.72);
          noseUpper.rotation.x = -endSign * 0.26;

          const blackFront = new THREE.Mesh(new THREE.BoxGeometry(2.58, 1.32, 2.1), darkMaskMat);
          blackFront.position.set(0, 2.44, endZ + endSign * 0.76);
          blackFront.rotation.x = -endSign * 0.26;

          const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.92, 2.14), glassMat);
          cabGlass.position.set(0, 2.52, endZ + endSign * 0.75);
          cabGlass.rotation.x = -endSign * 0.26;

          const centerPillar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.96, 2.16), darkMaskMat);
          centerPillar.position.set(0, 2.52, endZ + endSign * 0.75);
          centerPillar.rotation.x = -endSign * 0.26;

          [-0.56, 0.56].forEach((wx) => {
            const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.56, 0.04), wiperMat);
            wiper.position.set(wx, 2.34, endZ + endSign * 1.84);
            wiper.rotation.z = 0.28;
            carGroup.add(wiper);
          });

          const yellowBumper = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.36, 2.52), yellowMat);
          yellowBumper.position.set(0, 1.02, endZ + endSign * 1.08);

          const sonicPlate = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.42, 0.24), yellowMat);
          sonicPlate.position.set(0, 1.56, endZ + endSign * 2.12);
          const sonicCore = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.28, 0.26), redMat);
          sonicCore.position.set(0, 1.56, endZ + endSign * 2.13);

          const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.48, 2.36), metallicBlueMat);
          skirt.position.set(0, 0.46, endZ + endSign * 1.04);

          const coupler = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.26, 0.6), underframeMat);
          coupler.position.set(0, 0.82, endZ + endSign * 2.32);

          const lightZ = endZ + endSign * 2.26;
          const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.24), lampMat);
          hlL.position.set(-0.94, 1.32, lightZ);
          const hlR = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.24), lampMat);
          hlR.position.set(0.94, 1.32, lightZ);
          const fogL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.24), showTailLight ? tailLightMat : fogLightMat);
          fogL.position.set(-0.94, 1.14, lightZ + endSign * 0.02);
          const fogR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.24), showTailLight ? tailLightMat : fogLightMat);
          fogR.position.set(0.94, 1.14, lightZ + endSign * 0.02);

          const glowZ = lightZ + endSign * 0.18;
          const glowSize = showTailLight ? 1.15 : 2.15;
          addLightGlow(carGroup, -0.94, 1.32, glowZ, glowSize, showTailLight);
          addLightGlow(carGroup, 0.94, 1.32, glowZ, glowSize, showTailLight);

          carGroup.add(
            noseLower, noseUpper, blackFront, cabGlass, centerPillar,
            yellowBumper, sonicPlate, sonicCore, skirt, coupler,
            hlL, hlR, fogL, fogR
          );
        } else if (is787) {
          const slantNose = new THREE.Mesh(new THREE.BoxGeometry(2.84, 2.86, 2.5), charcoal787Mat);
          slantNose.position.set(0, 1.78, endZ + endSign * 0.98);
          slantNose.rotation.x = -endSign * 0.25;

          const cabMask = new THREE.Mesh(new THREE.BoxGeometry(2.64, 1.28, 2.54), darkMaskMat);
          cabMask.position.set(0, 2.48, endZ + endSign * 0.95);
          cabMask.rotation.x = -endSign * 0.25;

          const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.9, 2.58), glassMat);
          cabGlass.position.set(0, 2.52, endZ + endSign * 0.93);
          cabGlass.rotation.x = -endSign * 0.25;

          [-0.55, 0.55].forEach((wx) => {
            const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.55, 0.04), wiperMat);
            wiper.position.set(wx, 2.34, endZ + endSign * 2.15);
            wiper.rotation.z = 0.26;
            carGroup.add(wiper);
          });

          const roofPod = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.42, 1.75), roofMat);
          roofPod.position.set(0, 3.8, endZ - endSign * 0.18);
          const podLight = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.2, 0.24), lampMat);
          podLight.position.set(0, 3.8, endZ + endSign * 0.72);
          if (!showTailLight) {
            addLightGlow(carGroup, -0.36, 3.8, endZ + endSign * 0.88, 1.7, false);
            addLightGlow(carGroup, 0.36, 3.8, endZ + endSign * 0.88, 1.7, false);
          }

          const frontSilverBand = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.3, 2.58), silverMat);
          frontSilverBand.position.set(0, 1.06, endZ + endSign * 1.1);

          const tsubameEmblem = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.28, 0.24), redMat);
          tsubameEmblem.position.set(0, 1.54, endZ + endSign * 2.24);

          const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.5, 2.44), underframeMat);
          skirt.position.set(0, 0.46, endZ + endSign * 1.06);

          const coupler = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.26, 0.6), underframeMat);
          coupler.position.set(0, 0.82, endZ + endSign * 2.3);

          const lightZ = endZ + endSign * 2.28;
          const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.22, 0.24), lampMat);
          hlL.position.set(-0.92, 1.3, lightZ);
          const hlR = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.22, 0.24), lampMat);
          hlR.position.set(0.92, 1.3, lightZ);

          const glowZ = lightZ + endSign * 0.18;
          const glowSize = showTailLight ? 1.15 : 2.15;
          addLightGlow(carGroup, -0.92, 1.3, glowZ, glowSize, showTailLight);
          addLightGlow(carGroup, 0.92, 1.3, glowZ, glowSize, showTailLight);

          carGroup.add(
            slantNose, cabMask, cabGlass, roofPod, podLight,
            frontSilverBand, tsubameEmblem, skirt, coupler, hlL, hlR
          );
        } else if (is811) {
          // 811系：白FRP先頭マスク＋青赤2色帯＋黒縁貫通幌＋種別/行先幕＋下部大型スカート＋前照灯光芒
          const whiteFace = new THREE.Mesh(new THREE.BoxGeometry(2.88, 3.18, 0.52), white811Mat);
          whiteFace.position.set(0, 2.02, endZ + endSign * 0.20);

          const frontBlueBand = new THREE.Mesh(new THREE.BoxGeometry(2.90, 0.20, 0.54), metallicBlueMat);
          frontBlueBand.position.set(0, 1.54, endZ + endSign * 0.21);
          const frontRedBand = new THREE.Mesh(new THREE.BoxGeometry(2.90, 0.20, 0.54), redMat);
          frontRedBand.position.set(0, 1.32, endZ + endSign * 0.21);

          const gangwayFrame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 2.58, 0.62), gangwayMat);
          gangwayFrame.position.set(0, 1.88, endZ + endSign * 0.25);
          const gangwayDoor = new THREE.Mesh(new THREE.BoxGeometry(0.76, 2.48, 0.64), white811Mat);
          gangwayDoor.position.set(0, 1.88, endZ + endSign * 0.26);
          const gangwayWindow = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.88, 0.66), glassMat);
          gangwayWindow.position.set(0, 2.48, endZ + endSign * 0.27);

          const upperMask = new THREE.Mesh(new THREE.BoxGeometry(2.78, 1.18, 0.58), darkMaskMat);
          upperMask.position.set(0, 2.54, endZ + endSign * 0.23);
          const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.60, 0.90, 0.60), glassMat);
          windshield.position.set(0, 2.48, endZ + endSign * 0.24);

          [-0.82, 0.82].forEach((wx) => {
            const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.52, 0.04), wiperMat);
            wiper.position.set(wx, 2.32, endZ + endSign * 0.56);
            wiper.rotation.z = 0.24;
            carGroup.add(wiper);
          });

          const typeSign = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.24, 0.62), metallicBlueMat);
          typeSign.position.set(-0.84, 3.24, endZ + endSign * 0.24);
          const destSign = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.24, 0.62), ledDestMat);
          destSign.position.set(0.78, 3.24, endZ + endSign * 0.24);

          const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.54, 0.68), silverMat);
          skirt.position.set(0, 0.46, endZ + endSign * 0.30);

          const coupler = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.78), underframeMat);
          coupler.position.set(0, 0.84, endZ + endSign * 0.48);

          const lightCaseL = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.62), darkMaskMat);
          lightCaseL.position.set(-0.96, 1.12, endZ + endSign * 0.25);
          const lightCaseR = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.62), darkMaskMat);
          lightCaseR.position.set(0.96, 1.12, endZ + endSign * 0.25);

          const lightZ = endZ + endSign * 0.34;
          const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.15, 0.64), lampMat);
          hlL.position.set(-0.96, 1.12, lightZ);
          const hlR = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.15, 0.64), lampMat);
          hlR.position.set(0.96, 1.12, lightZ);

          const glowZ = lightZ + endSign * 0.36;
          const glowSize = showTailLight ? 1.15 : 2.15;
          addLightGlow(carGroup, -0.96, 1.12, glowZ, glowSize, showTailLight);
          addLightGlow(carGroup, 0.96, 1.12, glowZ, glowSize, showTailLight);

          carGroup.add(
            whiteFace, frontBlueBand, frontRedBand,
            gangwayFrame, gangwayDoor, gangwayWindow,
            upperMask, windshield, typeSign, destSign,
            skirt, coupler, lightCaseL, lightCaseR, hlL, hlR
          );
        } else {
          // 813系
          const redFace = new THREE.Mesh(new THREE.BoxGeometry(2.88, 3.18, 0.38), redMat);
          redFace.position.set(0, 2.02, endZ + endSign * 0.14);

          const gangway = new THREE.Mesh(new THREE.BoxGeometry(0.88, 2.54, 0.44), redMat);
          gangway.position.set(0, 1.88, endZ + endSign * 0.18);
          const gangwayWindow = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.9, 0.46), glassMat);
          gangwayWindow.position.set(0, 2.48, endZ + endSign * 0.19);

          const upperMask = new THREE.Mesh(new THREE.BoxGeometry(2.76, 1.2, 0.44), darkMaskMat);
          upperMask.position.set(0, 2.54, endZ + endSign * 0.18);
          const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.92, 0.46), glassMat);
          windshield.position.set(0, 2.48, endZ + endSign * 0.2);

          [-0.78, 0.78].forEach((wx) => {
            const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.5, 0.04), wiperMat);
            wiper.position.set(wx, 2.32, endZ + endSign * 0.44);
            wiper.rotation.z = 0.22;
            carGroup.add(wiper);
          });

          const destLed = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.24, 0.48), ledDestMat);
          destLed.position.set(0, 3.24, endZ + endSign * 0.2);

          const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.5, 0.56), underframeMat);
          skirt.position.set(0, 0.46, endZ + endSign * 0.24);

          const coupler = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.7), underframeMat);
          coupler.position.set(0, 0.84, endZ + endSign * 0.42);

          const lightCaseL = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.24, 0.48), darkMaskMat);
          lightCaseL.position.set(-0.96, 1.22, endZ + endSign * 0.19);
          const lightCaseR = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.24, 0.48), darkMaskMat);
          lightCaseR.position.set(0.96, 1.22, endZ + endSign * 0.19);

          const lightZ = endZ + endSign * 0.26;
          const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.5), lampMat);
          hlL.position.set(-0.96, 1.22, lightZ);
          const hlR = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.5), lampMat);
          hlR.position.set(0.96, 1.22, lightZ);

          const glowZ = lightZ + endSign * 0.3;
          const glowSize = showTailLight ? 1.1 : 2.05;
          addLightGlow(carGroup, -0.96, 1.22, glowZ, glowSize, showTailLight);
          addLightGlow(carGroup, 0.96, 1.22, glowZ, glowSize, showTailLight);

          carGroup.add(
            redFace, gangway, gangwayWindow, upperMask, windshield,
            destLed, skirt, coupler, lightCaseL, lightCaseR, hlL, hlR
          );
        }
      }

      root.add(carGroup);
      cars.push({ mesh: carGroup, index: i, pitch: carPitch });
    }

    return { root, cars, isDownDirection };
  }

  placeArticulatedTrainOnTrack(trainObj, headZ, laneOffset, isDownDirection = false) {
    const dirSign = isDownDirection ? -1 : 1;

    for (let i = 0; i < trainObj.cars.length; i++) {
      const car = trainObj.cars[i];
      const carZ = headZ + dirSign * (i * car.pitch);

      const zFront = carZ - dirSign * 7.0;
      const zRear = carZ + dirSign * 7.0;

      const xF = this.getTrackCenterX(zFront) + laneOffset;
      const yF = this.getTrackY(zFront);
      const xR = this.getTrackCenterX(zRear) + laneOffset;
      const yR = this.getTrackY(zRear);

      const midX = (xF + xR) * 0.5;
      const midY = (yF + yR) * 0.5;
      const { cantRad } = this.getCurveAndCantInfo(carZ);

      const cantHeightOffset = Math.sin(cantRad) * laneOffset;
      car.mesh.position.set(midX, midY + cantHeightOffset + 0.16, carZ);

      const dx = xF - xR;
      const dy = yF - yR;
      const dz = zFront - zRear;
      const horizLen = Math.hypot(dx, dz) || 1;

      const yaw = Math.atan2(-dx, -dz);
      const pitch = Math.atan2(dy, horizLen);
      const roll = isDownDirection ? cantRad : -cantRad;

      car.mesh.rotation.order = 'YXZ';
      car.mesh.rotation.y = yaw;
      car.mesh.rotation.x = pitch;
      car.mesh.rotation.z = roll;
    }
  }

  updateTrackGeometry() {
    const startZ = this.distance - 25;
    const endZ = this.distance + this.trackSpan;
    const segs = this.ribbonSegments;
    const step = (endZ - startZ) / segs;

    const zone = this.getSceneryZoneAt(this.distance);
    this.scene.background.setHex(zone.sky);
    this.scene.fog.color.setHex(zone.fog);
    this.groundMat.color.setHex(zone.ground);

    const setStrip = (mesh, i, x1, y1, z, x2, y2, uScale = 1, vScale = 0.25) => {
      const pos = mesh.geometry.attributes.position.array;
      const uv = mesh.geometry.attributes.uv.array;
      const idx = i * 6;
      pos[idx] = x1; pos[idx + 1] = y1; pos[idx + 2] = z;
      pos[idx + 3] = x2; pos[idx + 4] = y2; pos[idx + 5] = z;

      const uIdx = i * 4;
      uv[uIdx] = 0; uv[uIdx + 1] = z * vScale;
      uv[uIdx + 2] = uScale; uv[uIdx + 3] = z * vScale;
    };

    for (let i = 0; i <= segs; i++) {
      const z = startZ + i * step;
      const cx = this.getTrackCenterX(z);
      const cy = this.getTrackY(z);
      const groundY = this.getGroundBaseY(z);
      const elevated = (cy - groundY) > 3.2;

      const spread = this.getSidingSpreadFactor(z);
      const stInfo = this.getStationInfoAt(z);
      const isTerm = stInfo ? stInfo.station.isTerminal : false;
      const { cantRad } = this.getCurveAndCantInfo(z);
      const sinC = Math.sin(cantRad);
      const cantY = (xOff) => cy + sinC * xOff;

      setStrip(this.groundRibbon, i, cx - 280, groundY, z, cx + 280, groundY, 28, 0.05);

      const shoulderOffset = 3.9 + spread * (isTerm ? 12.6 : 5.5);
      const leftShoulder = cx + shoulderOffset;
      const rightShoulder = cx - shoulderOffset;

      setStrip(
        this.ballastTopMain, i,
        leftShoulder, cantY(shoulderOffset) + 0.04, z,
        rightShoulder, cantY(-shoulderOffset) + 0.04,
        2.8 + spread * (isTerm ? 6.5 : 2.8), 0.45
      );

      if (elevated) {
        setStrip(
          this.viaductDeckRibbon, i,
          leftShoulder + 0.8, cy - 0.55, z,
          rightShoulder - 0.8, cy - 0.55,
          1, 0.25
        );
        setStrip(
          this.ballastSlopeLeft, i,
          leftShoulder + 0.8, cy - 0.55, z,
          leftShoulder, cantY(shoulderOffset) + 0.04,
          0.9, 0.45
        );
        setStrip(
          this.ballastSlopeRight, i,
          rightShoulder, cantY(-shoulderOffset) + 0.04, z,
          rightShoulder - 0.8, cy - 0.55,
          0.9, 0.45
        );
      } else {
        setStrip(this.viaductDeckRibbon, i, cx, groundY - 2, z, cx, groundY - 2, 1, 0.25);
        setStrip(
          this.ballastSlopeLeft, i,
          leftShoulder + 1.4, groundY, z,
          leftShoulder, cantY(shoulderOffset) + 0.04,
          0.9, 0.45
        );
        setStrip(
          this.ballastSlopeRight, i,
          rightShoulder, cantY(-shoulderOffset) + 0.04, z,
          rightShoulder - 1.4, groundY,
          0.9, 0.45
        );
      }

      const halfG = 0.533;
      const rw = 0.075;
      const sag = Math.abs(Math.sin((z / 50) * Math.PI)) * 0.35;

      const dMainOff = TRACK_X.DOWN_MAIN;
      const uMainOff = TRACK_X.UP_MAIN;
      setStrip(this.downMainRailL, i, cx + dMainOff + halfG - rw, cantY(dMainOff + halfG) + 0.24, z, cx + dMainOff + halfG + rw, cantY(dMainOff + halfG) + 0.24, 1, 0.5);
      setStrip(this.downMainRailR, i, cx + dMainOff - halfG - rw, cantY(dMainOff - halfG) + 0.24, z, cx + dMainOff - halfG + rw, cantY(dMainOff - halfG) + 0.24, 1, 0.5);
      setStrip(this.upMainRailL, i, cx + uMainOff + halfG - rw, cantY(uMainOff + halfG) + 0.24, z, cx + uMainOff + halfG + rw, cantY(uMainOff + halfG) + 0.24, 1, 0.5);
      setStrip(this.upMainRailR, i, cx + uMainOff - halfG - rw, cantY(uMainOff - halfG) + 0.24, z, cx + uMainOff - halfG + rw, cantY(uMainOff - halfG) + 0.24, 1, 0.5);

      const dSidOff = TRACK_X.DOWN_MAIN + (TRACK_X.DOWN_SIDING - TRACK_X.DOWN_MAIN) * spread;
      const uSidOff = TRACK_X.UP_MAIN + (TRACK_X.UP_SIDING - TRACK_X.UP_MAIN) * spread;
      setStrip(this.downSidingRailL, i, cx + dSidOff + halfG - rw, cantY(dSidOff + halfG) + 0.24, z, cx + dSidOff + halfG + rw, cantY(dSidOff + halfG) + 0.24, 1, 0.5);
      setStrip(this.downSidingRailR, i, cx + dSidOff - halfG - rw, cantY(dSidOff - halfG) + 0.24, z, cx + dSidOff - halfG + rw, cantY(dSidOff - halfG) + 0.24, 1, 0.5);
      setStrip(this.upSidingRailL, i, cx + uSidOff + halfG - rw, cantY(uSidOff + halfG) + 0.24, z, cx + uSidOff + halfG + rw, cantY(uSidOff + halfG) + 0.24, 1, 0.5);
      setStrip(this.upSidingRailR, i, cx + uSidOff - halfG - rw, cantY(uSidOff - halfG) + 0.24, z, cx + uSidOff - halfG + rw, cantY(uSidOff - halfG) + 0.24, 1, 0.5);

      const dOutOff = isTerm ? (TRACK_X.DOWN_MAIN + (TRACK_X.DOWN_OUTER - TRACK_X.DOWN_MAIN) * spread) : dSidOff;
      const uOutOff = isTerm ? (TRACK_X.UP_MAIN + (TRACK_X.UP_OUTER - TRACK_X.UP_MAIN) * spread) : uSidOff;
      setStrip(this.downOuterRailL, i, cx + dOutOff + halfG - rw, cantY(dOutOff + halfG) + 0.24, z, cx + dOutOff + halfG + rw, cantY(dOutOff + halfG) + 0.24, 1, 0.5);
      setStrip(this.downOuterRailR, i, cx + dOutOff - halfG - rw, cantY(dOutOff - halfG) + 0.24, z, cx + dOutOff - halfG + rw, cantY(dOutOff - halfG) + 0.24, 1, 0.5);
      setStrip(this.upOuterRailL, i, cx + uOutOff + halfG - rw, cantY(uOutOff + halfG) + 0.24, z, cx + uOutOff + halfG + rw, cantY(uOutOff + halfG) + 0.24, 1, 0.5);
      setStrip(this.upOuterRailR, i, cx + uOutOff - halfG - rw, cantY(uOutOff - halfG) + 0.24, z, cx + uOutOff - halfG + rw, cantY(uOutOff - halfG) + 0.24, 1, 0.5);

      setStrip(this.downMainWireT, i, cx + dMainOff - 0.03, cy + 5.1, z, cx + dMainOff + 0.03, cy + 5.1);
      setStrip(this.downMainWireM, i, cx + dMainOff - 0.03, cy + 5.65 + sag, z, cx + dMainOff + 0.03, cy + 5.65 + sag);
      setStrip(this.upMainWireT, i, cx + uMainOff - 0.03, cy + 5.1, z, cx + uMainOff + 0.03, cy + 5.1);
      setStrip(this.upMainWireM, i, cx + uMainOff - 0.03, cy + 5.65 + sag, z, cx + uMainOff + 0.03, cy + 5.65 + sag);

      if (spread > 0.02) {
        setStrip(this.downSidingWireT, i, cx + dSidOff - 0.03, cy + 5.1, z, cx + dSidOff + 0.03, cy + 5.1);
        setStrip(this.upSidingWireT, i, cx + uSidOff - 0.03, cy + 5.1, z, cx + uSidOff + 0.03, cy + 5.1);
      } else {
        setStrip(this.downSidingWireT, i, cx + dMainOff - 0.03, cy + 5.1, z, cx + dMainOff + 0.03, cy + 5.1);
        setStrip(this.upSidingWireT, i, cx + uMainOff - 0.03, cy + 5.1, z, cx + uMainOff + 0.03, cy + 5.1);
      }
    }

    [
      this.groundRibbon, this.ballastTopMain, this.ballastSlopeLeft, this.ballastSlopeRight, this.viaductDeckRibbon,
      this.downMainRailL, this.downMainRailR, this.upMainRailL, this.upMainRailR,
      this.downSidingRailL, this.downSidingRailR, this.upSidingRailL, this.upSidingRailR,
      this.downOuterRailL, this.downOuterRailR, this.upOuterRailL, this.upOuterRailR,
      this.downMainWireT, this.downMainWireM, this.upMainWireT, this.upMainWireM,
      this.downSidingWireT, this.upSidingWireT
    ].forEach((m) => {
      m.geometry.attributes.position.needsUpdate = true;
      m.geometry.attributes.uv.needsUpdate = true;
    });

    const dummy = new THREE.Object3D();
    dummy.rotation.order = 'YXZ';
    let instIdx = 0;
    const sleeperBaseZ = Math.floor(startZ / 0.68) * 0.68;
    for (let z = sleeperBaseZ; z < startZ + 430 && instIdx < 3180; z += 0.68) {
      const cx = this.getTrackCenterX(z);
      const cy = this.getTrackY(z);
      const nextCx = this.getTrackCenterX(z + 0.5);
      const nextCy = this.getTrackY(z + 0.5);
      const yaw = Math.atan2(nextCx - cx, 0.5);
      const pitch = -Math.atan2(nextCy - cy, 0.5);
      const { cantRad } = this.getCurveAndCantInfo(z);
      const sinC = Math.sin(cantRad);

      dummy.position.set(cx + TRACK_X.DOWN_MAIN, cy + sinC * TRACK_X.DOWN_MAIN + 0.07, z);
      dummy.rotation.set(pitch, yaw, cantRad);
      dummy.updateMatrix();
      this.sleeperInst.setMatrixAt(instIdx++, dummy.matrix);

      dummy.position.set(cx + TRACK_X.UP_MAIN, cy + sinC * TRACK_X.UP_MAIN + 0.07, z);
      dummy.updateMatrix();
      this.sleeperInst.setMatrixAt(instIdx++, dummy.matrix);

      const spread = this.getSidingSpreadFactor(z);
      if (spread > 0.05 && instIdx < 3188) {
        const dSidOff = TRACK_X.DOWN_MAIN + (TRACK_X.DOWN_SIDING - TRACK_X.DOWN_MAIN) * spread;
        const uSidOff = TRACK_X.UP_MAIN + (TRACK_X.UP_SIDING - TRACK_X.UP_MAIN) * spread;

        dummy.position.set(cx + dSidOff, cy + sinC * dSidOff + 0.07, z);
        dummy.updateMatrix();
        this.sleeperInst.setMatrixAt(instIdx++, dummy.matrix);

        dummy.position.set(cx + uSidOff, cy + sinC * uSidOff + 0.07, z);
        dummy.updateMatrix();
        this.sleeperInst.setMatrixAt(instIdx++, dummy.matrix);

        const stInfo = this.getStationInfoAt(z);
        if (stInfo && stInfo.station.isTerminal && instIdx < 3194) {
          const dOutOff = TRACK_X.DOWN_MAIN + (TRACK_X.DOWN_OUTER - TRACK_X.DOWN_MAIN) * spread;
          const uOutOff = TRACK_X.UP_MAIN + (TRACK_X.UP_OUTER - TRACK_X.UP_MAIN) * spread;
          dummy.position.set(cx + dOutOff, cy + sinC * dOutOff + 0.07, z);
          dummy.updateMatrix();
          this.sleeperInst.setMatrixAt(instIdx++, dummy.matrix);

          dummy.position.set(cx + uOutOff, cy + sinC * uOutOff + 0.07, z);
          dummy.updateMatrix();
          this.sleeperInst.setMatrixAt(instIdx++, dummy.matrix);
        }
      }
    }
    this.sleeperInst.count = instIdx;
    this.sleeperInst.instanceMatrix.needsUpdate = true;

    let pierIdx = 0;
    const pierStartZ = Math.floor(startZ / 22) * 22;
    for (let pz = pierStartZ; pz < endZ && pierIdx < 118; pz += 22) {
      const cy = this.getTrackY(pz);
      const gy = this.getGroundBaseY(pz);
      const height = cy - gy;
      if (height > 3.2) {
        const cx = this.getTrackCenterX(pz);
        const yaw = Math.atan2(this.getTrackCenterX(pz + 1) - cx, 1);
        const spread = this.getSidingSpreadFactor(pz);
        const latOffsets = spread > 0.4 ? [-8.2, 0, 8.2] : [0];
        for (let k = 0; k < latOffsets.length && pierIdx < 118; k++) {
          dummy.position.set(cx + latOffsets[k], gy + height * 0.5 - 0.3, pz);
          dummy.rotation.set(0, yaw, 0);
          dummy.scale.set(1, height / 22, 1);
          dummy.updateMatrix();
          this.pierInst.setMatrixAt(pierIdx++, dummy.matrix);
        }
      }
    }
    dummy.scale.set(1, 1, 1);
    this.pierInst.count = pierIdx;
    this.pierInst.instanceMatrix.needsUpdate = true;

    const poleStartZ = Math.floor(startZ / 50) * 50;
    this.catenaryPoles.forEach((pole, idx) => {
      const pz = poleStartZ + idx * 50;
      const cx = this.getTrackCenterX(pz);
      const cy = this.getTrackY(pz);
      const yaw = Math.atan2(this.getTrackCenterX(pz + 1) - cx, 1);
      const spread = this.getSidingSpreadFactor(pz);
      const stInfo = this.getStationInfoAt(pz);
      const isTerm = stInfo ? stInfo.station.isTerminal : false;
      pole.position.set(cx, cy, pz);
      pole.rotation.y = yaw;
      pole.scale.x = 1.0 + spread * (isTerm ? 2.35 : 0.95);
    });

    const slotSpan = 920;
    const baseSlot = Math.floor(startZ / slotSpan);
    this.sceneryProps.forEach((prop) => {
      const { slotIndex, side, offset } = prop.userData;
      let pz = baseSlot * slotSpan + (slotIndex / this.sceneryProps.length) * slotSpan;
      if (pz < startZ) pz += slotSpan;
      const cx = this.getTrackCenterX(pz);
      const gy = this.getGroundBaseY(pz);
      const localZone = this.getSceneryZoneAt(pz);

      const bldg = prop.getObjectByName('bldg');
      const tree = prop.getObjectByName('tree');
      if (localZone.index === 0) {
        bldg.visible = (slotIndex % 4 !== 0);
        tree.visible = (slotIndex % 4 === 0);
      } else if (localZone.index === 1) {
        bldg.visible = (slotIndex % 5 === 0);
        tree.visible = (slotIndex % 5 !== 0);
      } else if (localZone.index === 2) {
        bldg.visible = false;
        tree.visible = true;
      } else {
        if (side > 0) {
          bldg.visible = false;
          tree.visible = false;
        } else {
          bldg.visible = (slotIndex % 3 === 0);
          tree.visible = (slotIndex % 3 !== 0);
        }
      }

      prop.position.set(cx + side * offset, gy, pz);
    });
  }

  // 対向列車に883系・787系・811系（4両）・813系（3両）を出現
updateTrafficTrains(dt) {
    if (this.distance + 860 > this.nextOncomingSpawn) {
      const r = Math.random();
      let trainObj, speedKmh, numCars;
      if (r < 0.30) {
        numCars = 5;
        trainObj = this.createDetailedTrain('883', numCars, false);
        speedKmh = 115 + Math.random() * 15;
      } else if (r < 0.56) {
        numCars = 5;
        trainObj = this.createDetailedTrain('787', numCars, false);
        speedKmh = 115 + Math.random() * 15;
      } else if (r < 0.80) {
        numCars = 4;
        trainObj = this.createDetailedTrain('811', numCars, false);
        speedKmh = 95 + Math.random() * 15;
      } else {
        numCars = 3;
        trainObj = this.createDetailedTrain('813', numCars, false);
        speedKmh = 88 + Math.random() * 15;
      }
      const spawnZ = this.distance + 930;
      this.scene.add(trainObj.root);
      this.oncomingTrains.push({
        z: spawnZ,
        speedMs: speedKmh / 3.6,
        speedKmh,
        numCars,
        passSoundPlayed: false,
        trainObj
      });
      this.nextOncomingSpawn = spawnZ + 680 + Math.random() * 600;
    }

    for (let i = this.oncomingTrains.length - 1; i >= 0; i--) {
      const tr = this.oncomingTrains[i];
      tr.z -= tr.speedMs * dt;
      this.placeArticulatedTrainOnTrack(tr.trainObj, tr.z, TRACK_X.UP_MAIN, false);

      // 対向列車の先頭が自車位置の 28m 手前を通過する瞬間にすれ違い音を再生
      if (!tr.passSoundPlayed && tr.z <= this.distance + 28) {
        tr.passSoundPlayed = true;
        const relSpeedKmh = this.speedKmh + tr.speedKmh;
        this.soundEngine.playPassBySound(relSpeedKmh, tr.numCars);
      }

      if (tr.z + 110 < this.distance - 140) {
        this.scene.remove(tr.trainObj.root);
        tr.trainObj.root.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) o.material.dispose();
        });
        this.oncomingTrains.splice(i, 1);
      }
    }
  }
  updatePhysics(dt) {
    if (this.doorsOpen) {
      this.speedKmh = 0;
      this.turnoutShock *= 0.85;
      this.soundEngine.update(0, this.notch, true);
      return;
    }

    const prevOff = this.getOwnTrackOffsetX(this.distance);

    const grade = this.getGradePermil(this.distance);
    const gradeAccel = -(grade / 1000) * 9.8 * 3.6 * 0.6;
    const rollingDrag = 0.065 + (this.speedKmh * this.speedKmh) * 0.000028;

    let cmdAccel = 0;
    if (this.notch > 0) {
      const maxPower = this.trainType === 'express' ? 3.35 : 3.55;
      const speedFactor = Math.max(0.74, 1.03 - Math.pow(this.speedKmh / 230, 1.5));
      cmdAccel = (this.notch / 5) * maxPower * speedFactor;
    } else if (this.notch < 0) {
      const maxBrake = this.notch === -8 ? 5.6 : 4.2;
      cmdAccel = (this.notch / 7) * maxBrake;
    }

    let newSpeed = this.speedKmh + (cmdAccel + gradeAccel - rollingDrag) * dt;
    if (newSpeed < 0) newSpeed = 0;
    if (newSpeed > 145) newSpeed = 145;
    this.speedKmh = newSpeed;

    const ds = (this.speedKmh / 3.6) * dt;
    this.distance += ds;

    const jointPhase = (this.distance % 25) / 25;
    if (this.speedKmh > 2.0) {
      if (jointPhase < this.lastJointPhase) {
        this.soundEngine.playJointClack(this.speedKmh, false);
        this.jointAxle2Played = false;
      }
      if (!this.jointAxle2Played && jointPhase >= 0.072) {
        this.soundEngine.playJointClack(this.speedKmh, true);
        this.jointAxle2Played = true;
      }
    }
    this.lastJointPhase = jointPhase;

    const newOff = this.getOwnTrackOffsetX(this.distance);
    const lateralVel = (newOff - prevOff) / Math.max(0.001, dt);
    if (Math.abs(lateralVel) > 0.35 && this.speedKmh > 5) {
      this.turnoutShock = Math.sign(lateralVel) * Math.min(0.45, Math.abs(lateralVel) * 0.16) * (this.speedKmh / 95);
    } else {
      this.turnoutShock *= Math.pow(0.04, dt);
    }

    this.soundEngine.update(this.speedKmh, this.notch, this.doorsOpen);

    this.extendRoute(this.distance + 3400);
    this.checkStationStopLogic();
  }

  checkStationStopLogic() {
    const nextSt = this.getNextStation();
    if (!nextSt) return;

    const distToStop = nextSt.z - this.distance;
    const isTargetStop = this.isStoppingStation(nextSt);
    const passLaneName = nextSt.isTerminal ? '3番線' : '2番線';
    const btnDoor = document.getElementById('btn-door');
    const banner = document.getElementById('status-banner');

    if (isTargetStop && Math.abs(distToStop) <= 12 && this.speedKmh < 0.5) {
      btnDoor.disabled = false;
      if (!this.doorsOpen && this.lastStoppedStationIdx !== nextSt.seq) {
        banner.className = 'status-banner good';
        banner.textContent = `${nextSt.name}駅 ${nextSt.assignedBansen} 停止位置よし！[D]でドア開`;
      }
    } else {
      if (!this.doorsOpen) {
        btnDoor.disabled = true;
        if (this.speedKmh > 130) {
          banner.className = 'status-banner warn';
          banner.textContent = '速度超過注意！ブレーキで減速してください';
        } else if (!isTargetStop && distToStop > 0 && distToStop < 480) {
          banner.className = 'status-banner';
          banner.textContent = `${nextSt.name}駅 本線高速通過（${passLaneName}）`;
        } else if (isTargetStop && distToStop > 0 && distToStop < 600) {
          banner.className = 'status-banner';
          banner.textContent = `まもなく ${nextSt.name}駅（ポイント分岐・${nextSt.assignedBansen}停車）`;
        } else {
          banner.className = 'status-banner';
          banner.textContent = `883系ソニック運転中（${nextSt.line}・複線左側通行）`;
        }
      }
    }
  }

  getNextStation() {
    for (let i = 0; i < this.stations.length; i++) {
      if (this.stations[i].z >= this.distance - 15) {
        return this.stations[i];
      }
    }
    return this.stations[0];
  }

  updateCamera() {
    const z = this.distance;
    const ownOff = this.getOwnTrackOffsetX(z);
    const { curvature, cantRad } = this.getCurveAndCantInfo(z);
    const cantHeightOffset = Math.sin(cantRad) * ownOff;

    const cx = this.getTrackCenterX(z) + ownOff;
    const cy = this.getTrackY(z) + cantHeightOffset;

    const lookZ = z + 35;
    const lookOff = this.getOwnTrackOffsetX(lookZ);
    const lookCant = this.getCurveAndCantInfo(lookZ).cantRad;
    const lookX = this.getTrackCenterX(lookZ) + lookOff;
    const lookY = this.getTrackY(lookZ) + Math.sin(lookCant) * lookOff;

    const eyeHeights = [2.42, 2.75, 4.4];
    const lateralSeatOff = this.cameraMode === 0 ? 0.36 : 0;
    const h = eyeHeights[this.cameraMode];
    const spdRatio = Math.min(1.2, this.speedKmh / 105);

    const jointPhase = (z % 25) / 25;
    let clackY = 0;
    let clackRoll = 0;
    if (this.speedKmh > 1.5) {
      if (jointPhase < 0.032) {
        const p = jointPhase / 0.032;
        clackY = -Math.sin(p * Math.PI) * 0.011 * spdRatio;
        clackRoll = Math.sin(p * Math.PI) * 0.0024 * spdRatio;
      } else if (jointPhase > 0.065 && jointPhase < 0.097) {
        const p = (jointPhase - 0.065) / 0.032;
        clackY = -Math.sin(p * Math.PI) * 0.009 * spdRatio;
        clackRoll = -Math.sin(p * Math.PI) * 0.002 * spdRatio;
      }
    }

    let rattleY = 0;
    let rattleX = 0;
    let rattleRoll = 0;
    if (this.speedKmh > 1.5) {
      const sleeperWave = Math.sin(z * 9.24) * 0.55 + Math.cos(z * 14.7) * 0.45;
      const flangeWave = Math.sin(z * 3.1) * 0.6 + Math.sin(z * 7.8) * 0.4;
      rattleY = sleeperWave * 0.004 * spdRatio;
      rattleX = flangeWave * 0.007 * spdRatio + this.turnoutShock * 0.05;
      rattleRoll = flangeWave * 0.0018 * spdRatio + this.turnoutShock * 0.012;
    }

    const speedMs = this.speedKmh / 3.6;
    const centrifugalRoll = -curvature * speedMs * speedMs * 0.008;
    const totalRoll = cantRad + clackRoll + rattleRoll + centrifugalRoll;

    this.camera.up.set(-Math.sin(totalRoll), Math.cos(totalRoll), 0);
    this.camera.position.set(cx + lateralSeatOff + rattleX, cy + h + clackY + rattleY, z);
    this.camera.lookAt(lookX + lateralSeatOff * 0.6 + rattleX * 0.25, lookY + h * 0.90 + (clackY + rattleY) * 0.25, lookZ);

    this.updateCab883Instruments();
  }

  updateHUD() {
    const nextSt = this.getNextStation();
    const passLaneName = nextSt && nextSt.isTerminal ? '3番線' : '2番線';

    if (nextSt) {
      const badge = document.getElementById('line-badge');
      badge.textContent = `${nextSt.line}（複線・左側通行）`;
      badge.className = 'line-badge' + (nextSt.line === '日豊本線' ? ' nippo' : '');

      const termBadge = document.getElementById('terminal-badge');
      termBadge.style.display = nextSt.isTerminal ? 'inline-block' : 'none';

      document.getElementById('next-station-name').textContent = `次駅：${nextSt.name}（${nextSt.kana}）`;
      const dist = Math.max(0, Math.round(nextSt.z - this.distance));
      document.getElementById('dist-to-next').textContent = `${dist.toLocaleString()} m`;

      const stopTag = document.getElementById('stop-type-tag');
      if (this.isStoppingStation(nextSt)) {
        stopTag.className = 'stop-tag stop';
        stopTag.textContent = `停車駅（${nextSt.assignedBansen}入線）`;
      } else {
        stopTag.className = 'stop-tag pass';
        stopTag.textContent = `通過駅（${passLaneName}本線通過）`;
      }
    }

    const zone = this.getSceneryZoneAt(this.distance);
    const sceneryEl = document.getElementById('scenery-badge');
    if (sceneryEl) sceneryEl.textContent = `沿線：${zone.name}`;

    const alt = Math.round(this.getTrackY(this.distance));
    document.getElementById('odo-val').textContent = `${(this.distance / 1000).toFixed(1)} km / ${alt}m`;

    const grade = this.getGradePermil(this.distance);
    document.getElementById('grade-val').textContent = `${grade >= 0 ? '+' : ''}${grade.toFixed(1)} ‰`;

    const { radius, cantDeg } = this.getCurveAndCantInfo(this.distance);
    const cantEl = document.getElementById('cant-val');
    if (Math.abs(cantDeg) < 0.25 || !isFinite(radius)) {
      cantEl.textContent = '0.0° (直線)';
      cantEl.className = 'gauge-val';
    } else {
      const dirLabel = cantDeg > 0 ? '左' : '右';
      cantEl.textContent = `${dirLabel}${Math.abs(cantDeg).toFixed(1)}° (R${radius}m)`;
      cantEl.className = 'gauge-val tilt-active';
    }

    const laneLabel = nextSt && this.isStoppingStation(nextSt) ? nextSt.assignedBansen : passLaneName;
    document.getElementById('track-val').textContent = `${laneLabel} / ${this.stoppedCount}駅`;
  }

  setNotch(n) {
    this.soundEngine.init();
    if (this.doorsOpen && n > 0) return;
    this.notch = Math.max(-8, Math.min(5, n));

    let label = 'N';
    if (this.notch === -8) label = 'EB';
    else if (this.notch < 0) label = `B${Math.abs(this.notch)}`;
    else if (this.notch > 0) label = `P${this.notch}`;
    document.getElementById('notch-display').textContent = label;

    let pct = 50;
    if (this.notch < 0) pct = 50 + (this.notch / 8) * 40;
    else if (this.notch > 0) pct = 50 + (this.notch / 5) * 40;
    document.getElementById('mascon-handle').style.top = `${pct}%`;

    document.querySelectorAll('.notch-item').forEach((el) => {
      el.className = 'notch-item';
      const val = parseInt(el.dataset.n, 10);
      if (val === this.notch || (Math.abs(val - this.notch) === 1 && val !== 0 && this.notch !== 0)) {
        if (this.notch === -8 && val === -8) el.classList.add('active-eb');
        else if (this.notch < 0 && val < 0) el.classList.add('active-b');
        else if (this.notch === 0 && val === 0) el.classList.add('active-n');
        else if (this.notch > 0 && val > 0) el.classList.add('active-p');
      }
    });
  }

  setTrainType(type) {
    this.soundEngine.init();
    this.trainType = type;
    document.getElementById('btn-express').className = 'btn-mode' + (type === 'express' ? ' active-exp' : '');
    document.getElementById('btn-local').className = 'btn-mode' + (type === 'local' ? ' active-loc' : '');

    this.stations.forEach((st) => {
      if (!st.isTerminal && st.waitingTrains.length > 0) {
        st.waitingTrains.forEach((m) => {
          m.visible = !this.isStoppingStation(st);
        });
      }
    });
    this.updateHUD();
  }

  toggleDoors() {
    this.soundEngine.init();
    if (this.speedKmh > 0.5) return;
    const nextSt = this.getNextStation();
    const btn = document.getElementById('btn-door');
    const banner = document.getElementById('status-banner');

    if (!this.doorsOpen) {
      this.doorsOpen = true;
      this.soundEngine.playDoorChime(true);
      this.setNotch(-4);
      btn.classList.add('door-open');
      btn.textContent = 'ドア閉める [D]';
      if (nextSt && this.lastStoppedStationIdx !== nextSt.seq) {
        this.lastStoppedStationIdx = nextSt.seq;
        this.stoppedCount++;
      }
      banner.className = 'status-banner good';
      banner.textContent = `${nextSt ? nextSt.name : ''}駅 ${nextSt ? nextSt.assignedBansen : ''} ドア開扉中（[D]で閉扉）`;
    } else {
      this.doorsOpen = false;
      this.soundEngine.playDoorChime(false);
      btn.classList.remove('door-open');
      btn.textContent = 'ドア開閉 [D]';
      banner.className = 'status-banner';
      banner.textContent = '戸閉完了！出発進行';
    }
  }

  cycleCamera() {
    this.cameraMode = (this.cameraMode + 1) % 3;
    this.updateCab883Instruments();
  }

  quickPassBoost() {
    this.soundEngine.init();
    const nextSt = this.getNextStation();
    if (!nextSt) return;
    if (this.doorsOpen) this.toggleDoors();
    let targetSt = nextSt;
    if (Math.abs(nextSt.z - this.distance) < 30 && this.stations.length > 1) {
      targetSt = this.stations[1];
    }
    const target = targetSt.z - 330;
    if (target > this.distance) {
      this.distance = target;
      this.speedKmh = this.isStoppingStation(targetSt) ? 68 : 118;
      this.setNotch(0);
    }
  }

  soundHorn() {
    this.soundEngine.init();
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const now = this.audioCtx.currentTime;
      [370, 466.16].forEach((freq) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.65);
      });
    } catch (e) {}
  }

  setupInputs() {
    window.addEventListener('pointerdown', () => this.soundEngine.init(), { once: true });

    window.addEventListener('keydown', (e) => {
      this.soundEngine.init();
      if (e.key === 'ArrowUp' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        this.setNotch(this.notch + 1);
      } else if (e.key === 'ArrowDown' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        this.setNotch(this.notch - 1);
      } else if (e.key === 'n' || e.key === 'N' || e.key === ' ') {
        e.preventDefault();
        this.setNotch(0);
      } else if (e.key === 'd' || e.key === 'D') {
        if (!document.getElementById('btn-door').disabled || this.doorsOpen) {
          this.toggleDoors();
        }
      } else if (e.key === 'h' || e.key === 'H') {
        this.soundHorn();
      } else if (e.key === 'c' || e.key === 'C') {
        this.cycleCamera();
      }
    });

    const track = document.getElementById('mascon-track');
    let dragging = false;
    const updateFromClientY = (clientY) => {
      const rect = track.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      if (ratio < 0.5) {
        this.setNotch(Math.round(((ratio - 0.5) / 0.5) * 8));
      } else {
        this.setNotch(Math.round(((ratio - 0.5) / 0.5) * 5));
      }
    };

    track.addEventListener('mousedown', (e) => { dragging = true; updateFromClientY(e.clientY); });
    window.addEventListener('mousemove', (e) => { if (dragging) updateFromClientY(e.clientY); });
    window.addEventListener('mouseup', () => { dragging = false; });

    track.addEventListener('touchstart', (e) => {
      e.preventDefault();
      dragging = true;
      if (e.touches[0]) updateFromClientY(e.touches[0].clientY);
    }, { passive: false });
    window.addEventListener('touchmove', (e) => {
      if (dragging && e.touches[0]) {
        e.preventDefault();
        updateFromClientY(e.touches[0].clientY);
      }
    }, { passive: false });
    window.addEventListener('touchend', () => { dragging = false; });
  }

  animate(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    this.updatePhysics(dt);
    this.updateTrackGeometry();
    this.updateTrafficTrains(dt);
    this.updateCamera();
    this.updateHUD();

    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame((t) => this.animate(t));
  }
}

let sim;
function startSimulator() {
  if (typeof THREE === 'undefined') {
    const banner = document.getElementById('status-banner');
    if (banner) {
      banner.className = 'status-banner warn';
      banner.textContent = 'Three.jsの読み込みに失敗しました。通信環境を確認してください。';
    }
    return;
  }
  if (!sim) {
    sim = new KyushuRailwaySim();
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', startSimulator);
} else {
  startSimulator();
}
