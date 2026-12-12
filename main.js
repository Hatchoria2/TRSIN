// main.js
const KYUSHU_LOOP_STATIONS = [
  // ▼ 鹿児島本線（博多 → 小倉）
  { name: '博多', kana: 'はかた', line: '鹿児島本線', expressStop: true, isTerminal: true },
  { name: '吉塚', kana: 'よしづか', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '箱崎', kana: 'はこざき', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '千早', kana: 'ちはや', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '香椎', kana: 'かしい', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '九産大前', kana: 'きゅうさんだいまえ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '福工大前', kana: 'ふっこうだいまえ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '新宮中央', kana: 'しんぐうちゅうおう', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: 'ししぶ', kana: 'ししぶ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '古賀', kana: 'こが', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '千鳥', kana: 'ちどり', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '福間', kana: 'ふくま', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '東福間', kana: 'ひがしふくま', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '東郷', kana: 'とうごう', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '赤間', kana: 'あかま', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '教育大前', kana: 'きょういくだいまえ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '海老津', kana: 'えびつ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '遠賀川', kana: 'おんががわ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '水巻', kana: 'みずまき', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '折尾', kana: 'おりお', line: '鹿児島本線', expressStop: true, isTerminal: true },
  { name: '陣原', kana: 'じんのはる', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '黒崎', kana: 'くろさき', line: '鹿児島本線', expressStop: true, isTerminal: true },
  { name: '八幡', kana: 'やはた', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: 'スペースワールド', kana: 'すぺーすわーるど', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '枝光', kana: 'えだみつ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '戸畑', kana: 'とばた', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '九州工大前', kana: 'きゅうしゅうこうだいまえ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '西小倉', kana: 'にしこくら', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '小倉', kana: 'こくら', line: '鹿児島本線', expressStop: true, isTerminal: true },

  // ▼ 日豊本線（小倉 → 大分 → 宮崎 → 鹿児島中央）
  { name: '西小倉', kana: 'にしこくら', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '南小倉', kana: 'みなみこくら', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '城野', kana: 'じょうの', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '安部山公園', kana: 'あべやまこうえん', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '下曽根', kana: 'しもそね', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '朽網', kana: 'くさみ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '苅田', kana: 'かんだ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '小波瀬西工大前', kana: 'おばせにしこうだいまえ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '行橋', kana: 'ゆくはし', line: '日豊本線', expressStop: true, isTerminal: true },
  { name: '南行橋', kana: 'みなみゆくはし', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '新田原', kana: 'しんでんばる', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '築城', kana: 'ついき', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '椎田', kana: 'しいだ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '豊前松江', kana: 'ぶぜんしょうえ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '宇島', kana: 'うのしま', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '三毛門', kana: 'みけかど', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '吉富', kana: 'よしとみ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '中津', kana: 'なかつ', line: '日豊本線', expressStop: true, isTerminal: true },
  { name: '東中津', kana: 'ひがしなかつ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '今津', kana: 'いまづ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '天津', kana: 'あまつ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '豊前善光寺', kana: 'ぶぜんぜんこうじ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '柳ヶ浦', kana: 'やながうら', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '豊前長洲', kana: 'ぶぜんながす', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '宇佐', kana: 'うさ', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '西屋敷', kana: 'にしやしき', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '立石', kana: 'たていし', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '中山香', kana: 'なかやまが', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '杵築', kana: 'きつき', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '大神', kana: 'おおが', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '日出', kana: 'ひじ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '暘谷', kana: 'ようこく', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '豊後豊岡', kana: 'ぶんごとよおか', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '亀川', kana: 'かめがわ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '別府大学', kana: 'べっぷだいがく', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '別府', kana: 'べっぷ', line: '日豊本線', expressStop: true, isTerminal: true },
  { name: '東別府', kana: 'ひがしべっぷ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '西大分', kana: 'にしおおいた', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '大分', kana: 'おおいた', line: '日豊本線', expressStop: true, isTerminal: true },
  { name: '牧', kana: 'まき', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '高城', kana: 'たかじょう', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '鶴崎', kana: 'つるさき', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '大在', kana: 'おおざい', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '坂ノ市', kana: 'さかのいち', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '幸崎', kana: 'こうざき', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '佐志生', kana: 'さしう', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '下ノ江', kana: 'したのえ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '熊崎', kana: 'くまさき', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '上臼杵', kana: 'かみうすき', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '臼杵', kana: 'うすき', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '津久見', kana: 'つくみ', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '日代', kana: 'ひしろ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '浅海井', kana: 'あざむい', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '狩生', kana: 'かりう', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '海崎', kana: 'かいざき', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '佐伯', kana: 'さいき', line: '日豊本線', expressStop: true, isTerminal: true },
  { name: '上岡', kana: 'かみおか', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '直見', kana: 'なおみ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '直川', kana: 'なおかわ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '重岡', kana: 'しげおか', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '宗太郎', kana: 'そうたろう', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '市棚', kana: 'いちたな', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '北川', kana: 'きたがわ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '日向長井', kana: 'ひゅうがながい', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '北延岡', kana: 'きたのべおか', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '延岡', kana: 'のべおか', line: '日豊本線', expressStop: true, isTerminal: true },
  { name: '南延岡', kana: 'みなみのべおか', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '旭ヶ丘', kana: 'あさひがおか', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '土々呂', kana: 'ととろ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '門川', kana: 'かどがわ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '日向市', kana: 'ひゅうがし', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '財光寺', kana: 'ざいこうじ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '南日向', kana: 'みなみひゅうが', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '美々津', kana: 'みみつ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '東都農', kana: 'ひがしつの', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '都農', kana: 'つの', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '川南', kana: 'かわみなみ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '高鍋', kana: 'たかなべ', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '日向新富', kana: 'ひゅうがしんとみ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '佐土原', kana: 'さどわら', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '日向住吉', kana: 'ひゅうがすみよし', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '蓮ヶ池', kana: 'はすがいけ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '宮崎神宮', kana: 'みやざきじんぐう', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '宮崎', kana: 'みやざき', line: '日豊本線', expressStop: true, isTerminal: true },
  { name: '南宮崎', kana: 'みなみみやざき', line: '日豊本線', expressStop: true, isTerminal: true },
  { name: '加納', kana: 'かのう', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '清武', kana: 'きよたけ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '日向沓掛', kana: 'ひゅうがくつかけ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '田野', kana: 'たの', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '青井岳', kana: 'あおいだけ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '山之口', kana: 'やまのくち', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '餅原', kana: 'もちばる', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '三股', kana: 'みまた', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '都城', kana: 'みやこのじょう', line: '日豊本線', expressStop: true, isTerminal: true },
  { name: '西都城', kana: 'にしみやこのじょう', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '五十市', kana: 'いそいち', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '財部', kana: 'たからべ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '北俣', kana: 'きたまた', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '大隅大川原', kana: 'おおすみおおかわら', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '北永野田', kana: 'きたながのだ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '霧島神宮', kana: 'きりしまじんぐう', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '南霧島信号場', kana: 'みなみきりしま', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '国分', kana: 'こくぶ', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '隼人', kana: 'はやと', line: '日豊本線', expressStop: true, isTerminal: true },
  { name: '加治木', kana: 'かじき', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '錦江', kana: 'きんこう', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '帖佐', kana: 'ちょうさ', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '姶良', kana: 'あいら', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '重富', kana: 'しげとみ', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '竜ヶ水', kana: 'りゅうがみず', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '仙巌園', kana: 'せんがんえん', line: '日豊本線', expressStop: false, isTerminal: false },
  { name: '鹿児島', kana: 'かごしま', line: '日豊本線', expressStop: true, isTerminal: false },
  { name: '鹿児島中央', kana: 'かごしまちゅうおう', line: '日豊本線', expressStop: true, isTerminal: true },

  // ▼ 鹿児島本線・肥薩おれんじ鉄道線（鹿児島中央 → 川内 → 八代 → 熊本 → 博多）
  { name: '広木', kana: 'ひろき', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '上伊集院', kana: 'かみいじゅういん', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '薩摩松元', kana: 'さつままつもと', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '伊集院', kana: 'いじゅういん', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '東市来', kana: 'ひがしいちき', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '湯之元', kana: 'ゆのもと', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '市来', kana: 'いちき', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '神村学園前', kana: 'かみむらがくえんまえ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '串木野', kana: 'くしきの', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '木場茶屋', kana: 'こばんちゃや', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '隈之城', kana: 'くまのじょう', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '川内', kana: 'せんだい', line: '鹿児島本線', expressStop: true, isTerminal: true },
  { name: '上川内', kana: 'かみせんだい', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '草道', kana: 'くさみち', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '薩摩高城', kana: 'さつまたき', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '西方', kana: 'にしかた', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '薩摩大川', kana: 'さつまおおかわ', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '牛ノ浜', kana: 'うしのはま', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '阿久根', kana: 'あくね', line: '肥薩おれんじ鉄道線', expressStop: true, isTerminal: false },
  { name: '折口', kana: 'おりぐち', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '野田郷', kana: 'のだごう', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '高尾野', kana: 'たかおの', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '西出水', kana: 'にしいずみ', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '出水', kana: 'いずみ', line: '肥薩おれんじ鉄道線', expressStop: true, isTerminal: true },
  { name: '米ノ津', kana: 'こめのつ', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '袋', kana: 'ふくろ', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '水俣', kana: 'みなまた', line: '肥薩おれんじ鉄道線', expressStop: true, isTerminal: false },
  { name: '新水俣', kana: 'しんみなまた', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '津奈木', kana: 'つなぎ', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '湯浦', kana: 'ゆのうら', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '佐敷', kana: 'さしき', line: '肥薩おれんじ鉄道線', expressStop: true, isTerminal: false },
  { name: '海浦', kana: 'うみのうら', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: 'たのうら御立岬公園', kana: 'たのうらおたちみさきこうえん', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '肥後田浦', kana: 'ひごたのうら', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '上田浦', kana: 'かみたのうら', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '肥後二見', kana: 'ひごふたみ', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '日奈久温泉', kana: 'ひなぐおんせん', line: '肥薩おれんじ鉄道線', expressStop: true, isTerminal: false },
  { name: '肥後高田', kana: 'ひごこうだ', line: '肥薩おれんじ鉄道線', expressStop: false, isTerminal: false },
  { name: '八代', kana: 'やつしろ', line: '鹿児島本線', expressStop: true, isTerminal: true },
  { name: '新八代', kana: 'しんやつしろ', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '千丁', kana: 'せんちょう', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '有佐', kana: 'ありさ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '小川', kana: 'おがわ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '松橋', kana: 'まつばせ', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '宇土', kana: 'うと', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '富合', kana: 'とみあい', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '川尻', kana: 'かわしり', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '西熊本', kana: 'にしくまもと', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '熊本', kana: 'くまもと', line: '鹿児島本線', expressStop: true, isTerminal: true },
  { name: '上熊本', kana: 'かみくまもと', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '崇城大学前', kana: 'そうじょうだいがくまえ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '西里', kana: 'にしさと', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '植木', kana: 'うえき', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '田原坂', kana: 'たばるざか', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '木葉', kana: 'このは', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '肥後伊倉', kana: 'ひごいくら', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '玉名', kana: 'たまな', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '大野下', kana: 'おおのしも', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '長洲', kana: 'ながす', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '南荒尾', kana: 'みなみあらお', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '荒尾', kana: 'あらお', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '大牟田', kana: 'おおむた', line: '鹿児島本線', expressStop: true, isTerminal: true },
  { name: '銀水', kana: 'ぎんすい', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '吉野', kana: 'よしの', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '渡瀬', kana: 'わたぜ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '南瀬高', kana: 'みなみせたか', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '瀬高', kana: 'せたか', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '筑後船小屋', kana: 'ちくごふなごや', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '羽犬塚', kana: 'はいぬづか', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '西牟田', kana: 'にしむた', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '荒木', kana: 'あらき', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '久留米', kana: 'くるめ', line: '鹿児島本線', expressStop: true, isTerminal: true },
  { name: '肥前旭', kana: 'ひぜんあさひ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '鳥栖', kana: 'とす', line: '鹿児島本線', expressStop: true, isTerminal: true },
  { name: '田代', kana: 'たしろ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '弥生が丘', kana: 'やよいがおか', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '基山', kana: 'きやま', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: 'けやき台', kana: 'けやきだい', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '原田', kana: 'はるだ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '天拝山', kana: 'てんぱいざん', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '二日市', kana: 'ふつかいち', line: '鹿児島本線', expressStop: true, isTerminal: false },
  { name: '都府楼南', kana: 'とふろうみなみ', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '水城', kana: 'みずき', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '大野城', kana: 'おおのじょう', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '春日', kana: 'かすが', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '南福岡', kana: 'みなみふくおか', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '笹原', kana: 'ささばる', line: '鹿児島本線', expressStop: false, isTerminal: false },
  { name: '竹下', kana: 'たけした', line: '鹿児島本線', expressStop: false, isTerminal: false }
];

const TRACK_X = {
  UP_MAIN: -1.9,
  DOWN_MAIN: 1.9,
  DOWN_SIDING: 5.8,
  UP_SIDING: -5.8,
  DOWN_OUTER: 10.6,
  UP_OUTER: -10.6
};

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

    this.baseHumOsc1 = null;
    this.baseHumOsc2 = null;
    this.baseHumFilter = null;
    this.baseHumGain = null;

    this.rollFilter = null;
    this.rollGain = null;
    this.windBoomFilter = null;
    this.windBoomGain = null;
    this.blowerGain = null;

    this.passByFilter = null;
    this.passByGain = null;
    this.passByActive = false;

    this.lastAtsBeepTime = 0;
    this.atsStep = 0;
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
    this.compressor.threshold.value = -15;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 4.0;
    this.compressor.attack.value = 0.008;
    this.compressor.release.value = 0.18;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.56;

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

    const gA = this.ctx.createGain(); gA.gain.value = 0.34;
    const gB = this.ctx.createGain(); gB.gain.value = 0.44;
    const gSub = this.ctx.createGain(); gSub.gain.value = 0.86;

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

    this.baseHumFilter = this.ctx.createBiquadFilter();
    this.baseHumFilter.type = 'lowpass';
    this.baseHumFilter.frequency.value = 185;
    this.baseHumFilter.Q.value = 1.3;

    this.baseHumGain = this.ctx.createGain();
    this.baseHumGain.gain.value = 0.44;

    this.baseHumOsc1 = this.ctx.createOscillator();
    this.baseHumOsc1.type = 'sine';
    this.baseHumOsc1.frequency.value = 54.0;

    this.baseHumOsc2 = this.ctx.createOscillator();
    this.baseHumOsc2.type = 'triangle';
    this.baseHumOsc2.frequency.value = 55.6;

    const gHum1 = this.ctx.createGain(); gHum1.gain.value = 0.90;
    const gHum2 = this.ctx.createGain(); gHum2.gain.value = 0.42;

    this.baseHumOsc1.connect(gHum1);
    this.baseHumOsc2.connect(gHum2);
    gHum1.connect(this.baseHumFilter);
    gHum2.connect(this.baseHumFilter);
    this.baseHumFilter.connect(this.baseHumGain);
    this.baseHumGain.connect(this.compressor);

    this.baseHumOsc1.start();
    this.baseHumOsc2.start();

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

    const gBoom1 = this.ctx.createGain(); gBoom1.gain.value = 0.82;
    const gBoom2 = this.ctx.createGain(); gBoom2.gain.value = 0.76;
    const gMid = this.ctx.createGain(); gMid.gain.value = 0.34;
    const gMotorHarm = this.ctx.createGain(); gMotorHarm.gain.value = 0.12;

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
    blowerBand.frequency.value = 135;
    blowerBand.Q.value = 1.3;

    this.blowerGain = this.ctx.createGain();
    this.blowerGain.gain.value = 0.24;

    blowerSource.connect(blowerBand);
    blowerBand.connect(this.blowerGain);
    this.blowerGain.connect(this.compressor);
    blowerSource.start(0, 0.7);

    const passBySource = this.ctx.createBufferSource();
    passBySource.buffer = this.noiseBuffer;
    passBySource.loop = true;

    this.passByFilter = this.ctx.createBiquadFilter();
    this.passByFilter.type = 'bandpass';
    this.passByFilter.frequency.value = 1650;
    this.passByFilter.Q.value = 1.4;

    this.passByGain = this.ctx.createGain();
    this.passByGain.gain.value = 0.0;

    passBySource.connect(this.passByFilter);
    this.passByFilter.connect(this.passByGain);
    this.passByGain.connect(this.compressor);
    this.passByGain.connect(this.reverbSend);
    passBySource.start(0, 0.4);

    this.initialized = true;
  }

  updatePassByContinuous(isPassing, relativeSpeedKmh, carPulsePhase = 0) {
    if (!this.initialized || !this.ctx || !this.passByGain) return;
    const now = this.ctx.currentTime;

    if (!isPassing) {
      if (this.passByActive) {
        this.passByGain.gain.setTargetAtTime(0.0, now, 0.06);
        this.passByActive = false;
      }
      return;
    }

    this.passByActive = true;
    const relSpd = Math.max(40, Math.min(260, relativeSpeedKmh));
    const intensity = Math.min(1.0, relSpd / 180);
    const pulse = 0.65 + 0.35 * Math.sin(carPulsePhase * Math.PI * 2);
    const targetVol = (0.34 + intensity * 0.44) * pulse;
    const targetFreq = 1250 + intensity * 950 + pulse * 280;

    this.passByFilter.frequency.setTargetAtTime(targetFreq, now, 0.03);
    this.passByGain.gain.setTargetAtTime(targetVol, now, 0.03);
  }

  updateAtsWarning(active) {
    if (!active || !this.initialized || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastAtsBeepTime < 0.42) return;
    this.lastAtsBeepTime = now;

    const freq = (this.atsStep % 2 === 0) ? 880.0 : 659.25;
    this.atsStep++;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.24, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.36);

    osc.connect(g);
    g.connect(this.compressor);
    g.connect(this.reverbSend);
    osc.start(now);
    osc.stop(now + 0.38);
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

    const notes = isOpening ? [659.25, 523.25] : [587.33, 440.0];
    notes.forEach((freq, idx) => {
      const t0 = now + idx * 0.16;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(0.22, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.85);

      osc.connect(g);
      g.connect(this.compressor);
      g.connect(this.reverbSend);
      osc.start(t0);
      osc.stop(t0 + 0.88);
    });

    const actionDelay = 0.24;
    if (this.noiseBuffer) {
      const valveStart = now + actionDelay;
      const valveSrc = this.ctx.createBufferSource();
      valveSrc.buffer = this.noiseBuffer;

      const valveFilter = this.ctx.createBiquadFilter();
      valveFilter.type = 'bandpass';
      valveFilter.frequency.setValueAtTime(isOpening ? 1650 : 1480, valveStart);
      valveFilter.Q.value = 1.6;

      const valveGain = this.ctx.createGain();
      valveGain.gain.setValueAtTime(0.001, valveStart);
      valveGain.gain.linearRampToValueAtTime(0.32, valveStart + 0.012);
      valveGain.gain.exponentialRampToValueAtTime(0.001, valveStart + 0.16);

      valveSrc.connect(valveFilter);
      valveFilter.connect(valveGain);
      valveGain.connect(this.compressor);
      valveGain.connect(this.reverbSend);
      valveSrc.start(valveStart, 0.1, 0.18);

      const airStart = valveStart + 0.05;
      const airDur = isOpening ? 0.92 : 1.15;
      const airSrc = this.ctx.createBufferSource();
      airSrc.buffer = this.noiseBuffer;

      const airFilter = this.ctx.createBiquadFilter();
      airFilter.type = 'bandpass';
      airFilter.frequency.setValueAtTime(isOpening ? 1050 : 940, airStart);
      airFilter.frequency.linearRampToValueAtTime(isOpening ? 680 : 610, airStart + airDur);
      airFilter.Q.value = 1.4;

      const airGain = this.ctx.createGain();
      airGain.gain.setValueAtTime(0.001, airStart);
      airGain.gain.linearRampToValueAtTime(0.30, airStart + 0.09);
      airGain.gain.setValueAtTime(0.24, airStart + airDur * 0.68);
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
    slamOsc.frequency.setValueAtTime(isOpening ? 62 : 74, slamTime);
    slamOsc.frequency.exponentialRampToValueAtTime(24, slamTime + 0.20);

    const slamGain = this.ctx.createGain();
    slamGain.gain.setValueAtTime(0.001, slamTime);
    slamGain.gain.linearRampToValueAtTime(isOpening ? 0.42 : 0.58, slamTime + 0.007);
    slamGain.gain.exponentialRampToValueAtTime(0.0008, slamTime + 0.22);

    slamOsc.connect(slamGain);
    slamGain.connect(this.compressor);
    slamGain.connect(this.reverbSend);
    slamOsc.start(slamTime);
    slamOsc.stop(slamTime + 0.24);
  }

  playHorn() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const freqs = [311.13, 392.0];
    freqs.forEach((f) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1400;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.18, now + 0.03);
      g.gain.setValueAtTime(0.18, now + 0.55);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.72);

      osc.connect(lp);
      lp.connect(g);
      g.connect(this.compressor);
      g.connect(this.reverbSend);
      osc.start(now);
      osc.stop(now + 0.75);
    });
  }

  update(speedKmh, notch, doorsOpen) {
    if (!this.initialized || !this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const isPowering = !doorsOpen && notch > 0;
    const isRegenBraking = !doorsOpen && notch < 0 && speedKmh > 4.0;
    const effort = isPowering
      ? (0.58 + (notch / 5) * 0.42)
      : isRegenBraking
        ? (0.48 + (Math.min(7, Math.abs(notch)) / 7) * 0.45)
        : 0;

    let carrierFreq = 120;
    let vvvfVol = 0;
    let formantFreq = 260;

    if (effort > 0 && speedKmh < 92) {
      if (speedKmh < 4.5) {
        const t = speedKmh / 4.5;
        carrierFreq = 175 - t * 59;
        formantFreq = 240;
        vvvfVol = 0.46 * effort;
      } else if (speedKmh < 75.0) {
        const t = (speedKmh - 4.5) / 70.5;
        const slowCurve = Math.pow(t, 1.18);
        carrierFreq = 116 + slowCurve * 229;
        formantFreq = 240 + slowCurve * 170;
        vvvfVol = 0.44 * effort;
      } else {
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

    const isStopped = speedKmh < 1.0;
    const humFreq = 53.0 + Math.min(24.0, speedKmh * 0.18);
    const humVol = isStopped ? 0.44 : (0.34 + Math.min(0.14, (speedKmh / 130) * 0.14));
    this.baseHumOsc1.frequency.setTargetAtTime(humFreq, now, 0.08);
    this.baseHumOsc2.frequency.setTargetAtTime(humFreq * 1.028, now, 0.08);
    this.baseHumGain.gain.setTargetAtTime(humVol, now, 0.08);

    this.blowerGain.gain.setTargetAtTime(isStopped ? 0.24 : 0.14, now, 0.08);

    const boomFreq = 56 + speedKmh * 0.85;
    const midMotorFreq = 104 + speedKmh * 3.8;
    const speedRatio = Math.min(1.0, speedKmh / 115);
    const motorVol = speedKmh > 0.3
      ? Math.min(0.64, 0.12 + speedRatio * 0.44 + effort * 0.14)
      : 0;

    this.motorOscLowBoom1.frequency.setTargetAtTime(boomFreq, now, 0.05);
    this.motorOscLowBoom2.frequency.setTargetAtTime(boomFreq * 1.028, now, 0.05);
    this.motorOscMid.frequency.setTargetAtTime(midMotorFreq, now, 0.05);
    this.motorOscHarm.frequency.setTargetAtTime(midMotorFreq * 1.5, now, 0.05);
    this.motorGain.gain.setTargetAtTime(motorVol, now, 0.06);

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
    this.container = document.getElementById('canvas-container');
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x88bcee);
    this.scene.fog = new THREE.FogExp2(0x88bcee, 0.00058);

    this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.12, 2600);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = false;
    this.container.appendChild(this.renderer.domElement);

    this.soundEngine = new ToshibaGTOSoundEngine();

    this.trainType = 'express';
    this.distance = 0;
    this.speedMs = 0;
    this.speedKmh = 0;
    this.notch = 0;
    this.doorsOpen = true;
    this.stoppedCount = 0;
    this.lastStoppedStationSeq = -1;

    this.cameraMode = 0;
    this.headYaw = 0;
    this.headPitch = -0.025;

    this.lastJointIndex = 0;
    this.pendingSecondAxleDist = null;
    this.cabRoll = 0;
    this.cabPitch = 0;
    this.cabBounce = 0;

    this.stations = [];
    this.nextStationSpawnIndex = 0;
    this.nextStationSpawnZ = 0;

    this.trackChunks = new Map();
    this.chunkLength = 120;
    this.oncomingTrains = [];
    this.nextOncomingSpawn = 620;

    this.initLights();
    this.initSkyAndSea();
    this.initTextures();
    this.initCabInterior();
    this.initMaterials();

    this.spawnStationsAhead(3600);
    this.setupEvents();
    this.setTrainType('express');

    this.lastTime = performance.now();
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  initLights() {
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x475569, 1.05);
    this.scene.add(hemi);

    this.sunLight = new THREE.DirectionalLight(0xfffbeb, 1.32);
    this.sunLight.position.set(220, 360, 180);
    this.scene.add(this.sunLight);
  }

  initSkyAndSea() {
    const skyGeo = new THREE.SphereGeometry(2100, 28, 18);
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 64;
    skyCanvas.height = 256;
    const ctx = skyCanvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#1d4ed8');
    grad.addColorStop(0.45, '#60a5fa');
    grad.addColorStop(0.82, '#bae6fd');
    grad.addColorStop(1.0, '#e0f2fe');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 256);
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false });
    this.skyDome = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skyDome);

    // 海（別府湾・有明海・八代海エリア用の広大な水面）
    const seaGeo = new THREE.PlaneGeometry(5200, 5200);
    seaGeo.rotateX(-Math.PI / 2);
    const seaCanvas = document.createElement('canvas');
    seaCanvas.width = 256;
    seaCanvas.height = 256;
    const sCtx = seaCanvas.getContext('2d');
    sCtx.fillStyle = '#0284c7';
    sCtx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 420; i++) {
      sCtx.fillStyle = i % 2 === 0 ? 'rgba(186,230,253,0.18)' : 'rgba(3,105,161,0.28)';
      sCtx.fillRect(Math.random() * 240, Math.random() * 252, 14 + Math.random() * 28, 2);
    }
    this.seaTex = new THREE.CanvasTexture(seaCanvas);
    this.seaTex.wrapS = THREE.RepeatWrapping;
    this.seaTex.wrapT = THREE.RepeatWrapping;
    this.seaTex.repeat.set(90, 90);

    const seaMat = new THREE.MeshLambertMaterial({ map: this.seaTex });
    this.seaPlane = new THREE.Mesh(seaGeo, seaMat);
    this.seaPlane.position.y = 4.0;
    this.scene.add(this.seaPlane);
  }

  initTextures() {
    // バラスト（砕石）テクスチャ
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 128;
    bCanvas.height = 128;
    const bCtx = bCanvas.getContext('2d');
    bCtx.fillStyle = '#52525b';
    bCtx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 750; i++) {
      const shade = 58 + Math.floor(Math.random() * 62);
      bCtx.fillStyle = `rgb(${shade},${shade - 2},${shade - 5})`;
      bCtx.fillRect(Math.random() * 126, Math.random() * 126, 3, 3);
    }
    this.ballastTex = new THREE.CanvasTexture(bCanvas);
    this.ballastTex.wrapS = THREE.RepeatWrapping;
    this.ballastTex.wrapT = THREE.RepeatWrapping;

    // 地面テクスチャ
    const gCanvas = document.createElement('canvas');
    gCanvas.width = 128;
    gCanvas.height = 128;
    const gCtx = gCanvas.getContext('2d');
    gCtx.fillStyle = '#4d7c0f';
    gCtx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 600; i++) {
      gCtx.fillStyle = Math.random() > 0.5 ? '#3f6212' : '#65a30d';
      gCtx.fillRect(Math.random() * 126, Math.random() * 126, 4, 4);
    }
    this.groundTex = new THREE.CanvasTexture(gCanvas);
    this.groundTex.wrapS = THREE.RepeatWrapping;
    this.groundTex.wrapT = THREE.RepeatWrapping;

    // 駅ビル（JR博多シティ・アミュプラザ風ガラス＆タイル外壁）テクスチャ
    const bldgCanvas = document.createElement('canvas');
    bldgCanvas.width = 256;
    bldgCanvas.height = 256;
    const blCtx = bldgCanvas.getContext('2d');
    blCtx.fillStyle = '#cbd5e1';
    blCtx.fillRect(0, 0, 256, 256);
    for (let y = 12; y < 248; y += 24) {
      for (let x = 10; x < 246; x += 22) {
        blCtx.fillStyle = (x + y) % 44 === 0 ? '#1e3a8a' : '#334155';
        blCtx.fillRect(x, y, 15, 14);
        blCtx.fillStyle = 'rgba(186,230,253,0.35)';
        blCtx.fillRect(x + 2, y + 2, 5, 10);
      }
    }
    this.stationBldgTex = new THREE.CanvasTexture(bldgCanvas);
    this.stationBldgTex.wrapS = THREE.RepeatWrapping;
    this.stationBldgTex.wrapT = THREE.RepeatWrapping;
  }

  initMaterials() {
    this.railMat = new THREE.MeshStandardMaterial({ color: 0xa1a1aa, metalness: 0.85, roughness: 0.22 });
    this.sleeperMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.88 });
    this.ballastMat = new THREE.MeshBasicMaterial({ map: this.ballastTex, side: THREE.DoubleSide });
    this.groundMat = new THREE.MeshBasicMaterial({ map: this.groundTex, side: THREE.DoubleSide });
    this.poleMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.55, roughness: 0.42 });
    this.wireMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
    this.concreteMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
    this.bridgeSteelMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.45, roughness: 0.45 });
    this.tunnelWallMat = new THREE.MeshLambertMaterial({ color: 0x1e293b, side: THREE.BackSide });
    this.tunnelLightMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  }

  // 曲線線形（カーブ多め・S字・連続カーブ）
  getTrackCenterX(z) {
    return (
      Math.sin(z * 0.0036) * 118 +
      Math.sin(z * 0.00145) * 145 +
      Math.cos(z * 0.0062) * 56 +
      Math.sin(z * 0.0095) * 24
    );
  }

  // 標高（山越え・谷・海沿いの高低差）
  getTrackY(z) {
    return (
      Math.sin(z * 0.00055) * 14 +
      Math.cos(z * 0.00021) * 22 +
      22
    );
  }

  getTrackYaw(z) {
    const dz = 1.0;
    const dx = this.getTrackCenterX(z + dz) - this.getTrackCenterX(z - dz);
    return Math.atan2(dx, dz * 2);
  }

  getTrackPitch(z) {
    const dz = 1.0;
    const dy = this.getTrackY(z + dz) - this.getTrackY(z - dz);
    return Math.atan2(dy, dz * 2);
  }

  getTrackCurvature(z) {
    const dz = 4.0;
    const y0 = this.getTrackYaw(z - dz);
    const y1 = this.getTrackYaw(z + dz);
    return (y1 - y0) / (dz * 2);
  }

  // 区間タイプ判定（海沿い / トンネル / 鉄橋 / 内陸）
  getTerrainMode(z) {
    // 駅の前後240mはトンネル・鉄橋にしない
    for (let i = 0; i < this.stations.length; i++) {
      if (Math.abs(z - this.stations[i].z) < 240) {
        return 'STATION_ZONE';
      }
    }
    const y = this.getTrackY(z);
    const cycle = ((z % 3200) + 3200) % 3200;

    // 標高が低い区間は海沿い（別府湾・有明海・八代海沿岸）
    if (y < 14.5) {
      return 'COASTAL';
    }
    // 標高が高い山岳区間の一部はトンネル
    if (y > 39.0 && cycle > 600 && cycle < 1320) {
      return 'TUNNEL';
    }
    // 河川横断区間は鉄橋（トラス・ガーダー橋）
    if (cycle > 2150 && cycle < 2510) {
      return 'BRIDGE';
    }
    return 'INLAND';
  }

  // 駅の生成（主要駅ではランダム番線を決定＋通過駅ではランダム先行列車を設定）
  spawnStationsAhead(targetZ) {
    while (this.nextStationSpawnZ <= targetZ) {
      const base = KYUSHU_LOOP_STATIONS[this.nextStationSpawnIndex % KYUSHU_LOOP_STATIONS.length];
      const seq = this.nextStationSpawnIndex;

      // 主要駅（ターミナル駅）はランダムに番線（1番線・2番線・3番線）を決定
      const terminalTrackChoices = [
        { bansen: '1番線', offsetX: TRACK_X.DOWN_SIDING },
        { bansen: '2番線', offsetX: TRACK_X.DOWN_MAIN },
        { bansen: '3番線', offsetX: TRACK_X.DOWN_OUTER }
      ];
      let chosenTrack;
      if (base.isTerminal) {
        chosenTrack = terminalTrackChoices[Math.floor(Math.random() * terminalTrackChoices.length)];
      } else {
        chosenTrack = { bansen: '1番線', offsetX: TRACK_X.DOWN_SIDING };
      }

      // 一般駅で特急が通過する際、ランダム（約55%）で待避線に先行列車（普通列車）を配置
      const hasOvertakeTrain = !base.isTerminal && !base.expressStop && (Math.random() < 0.55);

      const st = {
        ...base,
        seq,
        z: this.nextStationSpawnZ,
        assignedBansen: chosenTrack.bansen,
        stopOffsetX: chosenTrack.offsetX,
        hasOvertakeTrain,
        built: false
      };
      this.stations.push(st);
      this.nextStationSpawnIndex++;
      const spacing = base.isTerminal ? 1980 : 1480;
      this.nextStationSpawnZ += spacing;
    }
  }

  // 自列車の走行レールXオフセット（ポイント分岐で指定番線へ滑らかに入線）
  getPlayerTrackOffsetX(z) {
    const nextSt = this.getNextStation();
    if (!nextSt) return TRACK_X.DOWN_MAIN;

    const isStop = this.isStoppingStation(nextSt);
    const switchLen = 58;
    const halfPlat = nextSt.isTerminal ? 84 : 64;
    const entryStart = nextSt.z - halfPlat - switchLen;
    const exitEnd = nextSt.z + halfPlat + switchLen;

    const targetX = isStop ? nextSt.stopOffsetX : TRACK_X.DOWN_MAIN;
    if (Math.abs(targetX - TRACK_X.DOWN_MAIN) < 0.01) return TRACK_X.DOWN_MAIN;

    if (z >= entryStart && z < nextSt.z - halfPlat) {
      const t = (z - entryStart) / switchLen;
      const smooth = t * t * (3 - 2 * t);
      return THREE.MathUtils.lerp(TRACK_X.DOWN_MAIN, targetX, smooth);
    }
    if (z >= nextSt.z - halfPlat && z <= nextSt.z + halfPlat) {
      return targetX;
    }
    if (z > nextSt.z + halfPlat && z <= exitEnd) {
      const t = (z - (nextSt.z + halfPlat)) / switchLen;
      const smooth = t * t * (3 - 2 * t);
      return THREE.MathUtils.lerp(targetX, TRACK_X.DOWN_MAIN, smooth);
    }
    return TRACK_X.DOWN_MAIN;
  }

  // 883系ソニック運転台（フロントピラー・計器パネル・デジタル＆アナログ速度計・マスコン）
  initCabInterior() {
    this.cabGroup = new THREE.Group();

    const deskMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.62 });
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.42 });
    const sonicBlueMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35, metalness: 0.55 });
    const accentYellowMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

    // 運転台コンソール
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.36, 0.74), deskMat);
    desk.position.set(0, -0.58, 0.55);
    desk.rotation.x = -0.18;
    this.cabGroup.add(desk);

    // メーターフード
    const meterHood = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.28, 0.38), panelMat);
    meterHood.position.set(-0.18, -0.37, 0.62);
    meterHood.rotation.x = -0.26;
    this.cabGroup.add(meterHood);

    // 運転台メーター画面（アナログ速度計＋デジタル速度計＋TIMS＋ATS表示）
    this.cabMeterCanvas = document.createElement('canvas');
    this.cabMeterCanvas.width = 640;
    this.cabMeterCanvas.height = 220;
    this.cabMeterCtx = this.cabMeterCanvas.getContext('2d');
    this.cabMeterTex = new THREE.CanvasTexture(this.cabMeterCanvas);

    const meterScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.08, 0.25),
      new THREE.MeshBasicMaterial({ map: this.cabMeterTex })
    );
    meterScreen.position.set(-0.18, -0.36, 0.425);
    meterScreen.rotation.x = -0.26;
    meterScreen.rotation.y = Math.PI;
    this.cabGroup.add(meterScreen);

    // ワンハンドルマスコン
    const masconBase = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.24), panelMat);
    masconBase.position.set(-0.66, -0.42, 0.52);
    this.cabGroup.add(masconBase);

    this.masconHandle = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.24, 0.06),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.75, roughness: 0.25 })
    );
    this.masconHandle.position.set(-0.66, -0.34, 0.52);
    this.cabGroup.add(this.masconHandle);

    // 883系ブルーメタリック前面ピラー＆黄色アクセント
    const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.65, 0.15), sonicBlueMat);
    leftPillar.position.set(-1.14, 0.1, 0.75);
    leftPillar.rotation.z = -0.08;
    this.cabGroup.add(leftPillar);

    const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.65, 0.15), sonicBlueMat);
    rightPillar.position.set(1.14, 0.1, 0.75);
    rightPillar.rotation.z = 0.08;
    this.cabGroup.add(rightPillar);

    const centerPillar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.55, 0.10), panelMat);
    centerPillar.position.set(0.12, 0.12, 0.82);
    this.cabGroup.add(centerPillar);

    const roofVisor = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.18, 0.56), panelMat);
    roofVisor.position.set(0, 0.76, 0.65);
    this.cabGroup.add(roofVisor);

    const visorTrim = new THREE.Mesh(new THREE.BoxGeometry(2.40, 0.025, 0.04), accentYellowMat);
    visorTrim.position.set(0, 0.67, 0.42);
    this.cabGroup.add(visorTrim);

    this.scene.add(this.cabGroup);
  }

  updateCabMeterTexture() {
    if (!this.cabMeterCtx) return;
    const ctx = this.cabMeterCtx;
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, 640, 220);

    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 632, 212);

    // 左側：アナログ指針式スピードメーター
    const cx = 112;
    const cy = 116;
    const r = 84;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#38bdf8';
    ctx.stroke();

    // 目盛り（0〜140 km/h）
    const startAng = Math.PI * 0.78;
    const endAng = Math.PI * 2.22;
    for (let spd = 0; spd <= 140; spd += 10) {
      const ratio = spd / 140;
      const ang = startAng + ratio * (endAng - startAng);
      const isMajor = spd % 20 === 0;
      const rIn = isMajor ? r - 14 : r - 8;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx.lineTo(cx + Math.cos(ang) * (r - 3), cy + Math.sin(ang) * (r - 3));
      ctx.strokeStyle = spd >= 130 ? '#ef4444' : '#e2e8f0';
      ctx.lineWidth = isMajor ? 2.5 : 1.2;
      ctx.stroke();

      if (isMajor) {
        ctx.fillStyle = spd >= 130 ? '#f87171' : '#cbd5e1';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(spd), cx + Math.cos(ang) * (r - 26), cy + Math.sin(ang) * (r - 26));
      }
    }

    // 針
    const needleRatio = Math.min(1.0, this.speedKmh / 140);
    const needleAng = startAng + needleRatio * (endAng - startAng);
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(needleAng) * 12, cy - Math.sin(needleAng) * 12);
    ctx.lineTo(cx + Math.cos(needleAng) * (r - 10), cy + Math.sin(needleAng) * (r - 10));
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();

    // 右側：TIMSモニター（デジタル速度・ノッチ・次駅・番線・ATS）
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('JR KYUSHU 883 SONIC  TIMS / ATS-DK', 224, 30);

    ctx.fillStyle = '#4ade80';
    ctx.font = 'bold 48px monospace';
    ctx.fillText(`${Math.round(this.speedKmh).toString().padStart(3, ' ')} km/h`, 224, 84);

    const notchLabel = this.notch > 0 ? `P${this.notch}` : this.notch === -8 ? 'EB' : this.notch < 0 ? `B${Math.abs(this.notch)}` : 'N';
    ctx.fillStyle = this.notch > 0 ? '#38bdf8' : this.notch < 0 ? '#fb923c' : '#f8fafc';
    ctx.font = 'bold 38px monospace';
    ctx.fillText(`NOTCH ${notchLabel}`, 455, 82);

    const nextSt = this.getNextStation();
    if (nextSt) {
      const rem = Math.max(0, Math.round(nextSt.z - this.distance));
      const isStop = this.isStoppingStation(nextSt);
      ctx.fillStyle = isStop ? '#facc15' : '#94a3b8';
      ctx.font = 'bold 21px sans-serif';
      ctx.fillText(`次駅: ${nextSt.name} [${isStop ? nextSt.assignedBansen + '停車' : '本線通過'}] 残 ${rem}m`, 224, 128);

      const isStoppedAtStation = (Math.abs(nextSt.z - this.distance) <= 12 && this.speedKmh < 0.5);
      if (isStop && nextSt.isTerminal && rem <= 450 && !isStoppedAtStation) {
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 21px monospace';
        ctx.fillText('ATS制限パターン: 65 km/h', 224, 160);
      } else {
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 19px sans-serif';
        ctx.fillText(`路線: ${nextSt.line}  |  本線上限: 130 km/h`, 224, 160);
      }
    }

    ctx.fillStyle = this.doorsOpen ? '#ef4444' : '#22c55e';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(this.doorsOpen ? '● 戸閉灯: 消灯（ドア開）' : '● 戸閉灯: 点灯（出発可）', 224, 196);

    this.cabMeterTex.needsUpdate = true;
  }
  ensureTrackChunks() {
    const currentChunk = Math.floor(this.distance / this.chunkLength);
    const minChunk = currentChunk - 2;
    const maxChunk = currentChunk + 15;

    for (const [key, group] of this.trackChunks.entries()) {
      if (key < minChunk || key > maxChunk) {
        this.scene.remove(group);
        group.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
        });
        this.trackChunks.delete(key);
      }
    }

    for (let c = minChunk; c <= maxChunk; c++) {
      if (!this.trackChunks.has(c)) {
        const chunkGroup = this.buildTrackChunk(c);
        this.scene.add(chunkGroup);
        this.trackChunks.set(c, chunkGroup);
      }
    }

    this.spawnStationsAhead(this.distance + 3600);
    this.stations.forEach((st) => {
      if (!st.built && Math.abs(st.z - this.distance) < 1800) {
        this.buildStation3D(st);
        st.built = true;
      }
    });
  }

  buildTrackChunk(chunkIdx) {
    const group = new THREE.Group();
    const zStart = chunkIdx * this.chunkLength;
    const zEnd = zStart + this.chunkLength;
    const segs = 12;
    const dz = this.chunkLength / segs;

    const gPos = [];
    const gUvs = [];
    const gIdx = [];
    const bPos = [];
    const bUvs = [];
    const bIdx = [];

    for (let i = 0; i <= segs; i++) {
      const z = zStart + i * dz;
      const cx = this.getTrackCenterX(z);
      const cy = this.getTrackY(z);
      const mode = this.getTerrainMode(z);

      // 海沿い区間は左側（西/北側・海側）の地面を海面下に下げて海岸線を形成、鉄橋区間は谷底へ下げる
      const leftGroundY = mode === 'COASTAL' ? -2.0 : mode === 'BRIDGE' ? cy - 16.0 : cy - 0.65;
      const rightGroundY = mode === 'BRIDGE' ? cy - 16.0 : cy - 0.65;

      gPos.push(cx - 280, leftGroundY, z, cx + 280, rightGroundY, z);
      gUvs.push(0, i * 4, 20, i * 4);

      bPos.push(cx - 4.8, cy - 0.05, z, cx + 4.8, cy - 0.05, z);
      bUvs.push(0, i * 4, 2, i * 4);

      if (i < segs) {
        const zNext = z + dz;
        const cxNext = this.getTrackCenterX(zNext);
        const cyNext = this.getTrackY(zNext);
        const segLen = Math.hypot(cxNext - cx, zNext - z);
        const yaw = Math.atan2(cxNext - cx, zNext - z);
        const pitch = -Math.atan2(cyNext - cy, segLen);
        const midX = (cx + cxNext) * 0.5;
        const midY = (cy + cyNext) * 0.5;
        const midZ = (z + zNext) * 0.5;
        const segMode = this.getTerrainMode(midZ);

        // 上り本線・下り本線のレールと架線
        [TRACK_X.UP_MAIN, TRACK_X.DOWN_MAIN].forEach((laneX) => {
          [-0.533, 0.533].forEach((rOff) => {
            const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, segLen + 0.12), this.railMat);
            rail.position.set(midX + laneX + rOff, midY + 0.14, midZ);
            rail.rotation.order = 'YXZ';
            rail.rotation.y = yaw;
            rail.rotation.x = pitch;
            group.add(rail);
          });

          const wire = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, segLen + 0.1), this.wireMat);
          wire.position.set(midX + laneX, midY + 5.15, midZ);
          wire.rotation.order = 'YXZ';
          wire.rotation.y = yaw;
          wire.rotation.x = pitch;
          group.add(wire);
        });

        // 海沿い護岸ブロック（テトラポッド・防波堤風コンクリート護岸）
        if (segMode === 'COASTAL') {
          const seawall = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.6, segLen + 0.2), this.concreteMat);
          seawall.position.set(midX - 6.2, midY - 1.5, midZ);
          seawall.rotation.order = 'YXZ';
          seawall.rotation.y = yaw;
          seawall.rotation.x = pitch;
          group.add(seawall);
        }

        // トンネル区間（馬蹄形トンネル覆工＋壁面ナトリウム灯）
        if (segMode === 'TUNNEL') {
          const tunnelArch = new THREE.Mesh(
            new THREE.CylinderGeometry(5.6, 5.6, segLen + 0.3, 16, 1, true, 0, Math.PI),
            this.tunnelWallMat
          );
          tunnelArch.rotation.order = 'YXZ';
          tunnelArch.rotation.y = yaw;
          tunnelArch.rotation.x = Math.PI / 2 + pitch;
          tunnelArch.position.set(midX, midY + 1.2, midZ);
          group.add(tunnelArch);

          if (i % 3 === 0) {
            [-5.1, 5.1].forEach((lx) => {
              const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.9), this.tunnelLightMat);
              lamp.position.set(midX + lx, midY + 3.4, midZ);
              lamp.rotation.y = yaw;
              group.add(lamp);
            });
          }
        }

        // 鉄橋区間（赤色鋼鉄トラス橋桁・下路プレートガーダー＋橋脚）
        if (segMode === 'BRIDGE') {
          const girderL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.8, segLen + 0.2), this.bridgeSteelMat);
          girderL.position.set(midX - 4.6, midY + 0.6, midZ);
          girderL.rotation.order = 'YXZ';
          girderL.rotation.y = yaw;
          girderL.rotation.x = pitch;

          const girderR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.8, segLen + 0.2), this.bridgeSteelMat);
          girderR.position.set(midX + 4.6, midY + 0.6, midZ);
          girderR.rotation.order = 'YXZ';
          girderR.rotation.y = yaw;
          girderR.rotation.x = pitch;

          const topBeam = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.35, 0.45), this.bridgeSteelMat);
          topBeam.position.set(midX, midY + 5.8, midZ);
          topBeam.rotation.y = yaw;

          const trussPostL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 5.6, 0.32), this.bridgeSteelMat);
          trussPostL.position.set(midX - 4.6, midY + 3.0, midZ);
          const trussPostR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 5.6, 0.32), this.bridgeSteelMat);
          trussPostR.position.set(midX + 4.6, midY + 3.0, midZ);

          group.add(girderL, girderR, topBeam, trussPostL, trussPostR);

          if (i % 4 === 0) {
            const pier = new THREE.Mesh(new THREE.BoxGeometry(7.2, 16.5, 2.2), this.concreteMat);
            pier.position.set(midX, midY - 8.4, midZ);
            pier.rotation.y = yaw;
            group.add(pier);
          }
        }
      }
    }

    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      gIdx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      bIdx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }

    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gPos, 3));
    gGeo.setAttribute('uv', new THREE.Float32BufferAttribute(gUvs, 2));
    gGeo.setIndex(gIdx);
    group.add(new THREE.Mesh(gGeo, this.groundMat));

    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute('position', new THREE.Float32BufferAttribute(bPos, 3));
    bGeo.setAttribute('uv', new THREE.Float32BufferAttribute(bUvs, 2));
    bGeo.setIndex(bIdx);
    group.add(new THREE.Mesh(bGeo, this.ballastMat));

    // 枕木（1.2m間隔）
    for (let sz = zStart; sz < zEnd; sz += 1.2) {
      const cx = this.getTrackCenterX(sz);
      const cy = this.getTrackY(sz);
      const yaw = this.getTrackYaw(sz);

      [TRACK_X.UP_MAIN, TRACK_X.DOWN_MAIN].forEach((laneX) => {
        const sleeper = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 0.24), this.sleeperMat);
        sleeper.position.set(cx + laneX, cy + 0.04, sz);
        sleeper.rotation.y = yaw;
        group.add(sleeper);
      });
    }

    // 架線柱と沿線の山・木々・街並み（トンネル・鉄橋・海側には重複配置しない）
    for (let pz = zStart; pz < zEnd; pz += 60) {
      const cx = this.getTrackCenterX(pz);
      const cy = this.getTrackY(pz);
      const yaw = this.getTrackYaw(pz);
      const mode = this.getTerrainMode(pz);

      if (mode !== 'TUNNEL' && mode !== 'BRIDGE') {
        const poleGrp = new THREE.Group();
        const postL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 6.4, 0.24), this.poleMat);
        postL.position.set(-4.6, 3.1, 0);
        const postR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 6.4, 0.24), this.poleMat);
        postR.position.set(4.6, 3.1, 0);
        const beam = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.22, 0.22), this.poleMat);
        beam.position.set(0, 5.7, 0);
        poleGrp.add(postL, postR, beam);
        poleGrp.position.set(cx, cy, pz);
        poleGrp.rotation.y = yaw;
        group.add(poleGrp);
      }

      if (mode !== 'TUNNEL' && mode !== 'BRIDGE') {
        [-1, 1].forEach((side) => {
          // 海沿い区間の左側（side === -1）は海なので建物や木を置かない
          if (mode === 'COASTAL' && side === -1) return;

          const distOut = 24 + Math.abs(Math.sin(pz * 0.13 + side)) * 48;
          const propX = cx + side * distOut;
          const propY = cy - 0.65;

          if (Math.sin(pz * 0.07 + side) > 0.15) {
            const bH = 7 + Math.abs(Math.cos(pz * 0.05)) * 20;
            const bW = 8 + Math.abs(Math.sin(pz * 0.09)) * 9;
            const bldg = new THREE.Mesh(
              new THREE.BoxGeometry(bW, bH, bW),
              new THREE.MeshLambertMaterial({ color: side > 0 ? 0xcbd5e1 : 0x94a3b8 })
            );
            bldg.position.set(propX, propY + bH * 0.5, pz + 12);
            group.add(bldg);
          } else {
            const trunk = new THREE.Mesh(
              new THREE.CylinderGeometry(0.28, 0.42, 3.2, 6),
              new THREE.MeshLambertMaterial({ color: 0x78350f })
            );
            trunk.position.set(propX, propY + 1.6, pz + 8);
            const crown = new THREE.Mesh(
              new THREE.ConeGeometry(2.8, 7.2, 7),
              new THREE.MeshLambertMaterial({ color: 0x15803d })
            );
            crown.position.set(propX, propY + 5.8, pz + 8);
            group.add(trunk, crown);
          }
        });
      }
    }

    return group;
  }

  // 電光列車案内板（LED発車標）のCanvasテクスチャ生成
  createDepartureBoardTexture(st) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 506, 186);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(8, 8, 496, 36);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`JR九州 列車案内   ${st.name}駅  ${st.assignedBansen}`, 20, 33);

    const nextIdx = (st.seq + 1) % KYUSHU_LOOP_STATIONS.length;
    const destSt = KYUSHU_LOOP_STATIONS[(st.seq + 8) % KYUSHU_LOOP_STATIONS.length];

    // 1段目：883系ソニック特急案内
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(18, 56, 86, 44);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('特 急', 31, 86);

    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('ソニック  883系', 118, 86);

    ctx.fillStyle = '#4ade80';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`${destSt.name} 方面`, 340, 86);

    // 2段目：普通列車案内
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(18, 118, 86, 44);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('普 通', 31, 148);

    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 24px monospace';
    ctx.fillText(`次駅 ${KYUSHU_LOOP_STATIONS[nextIdx].name}`, 118, 148);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(`${st.assignedBansen}発`, 375, 148);

    return new THREE.CanvasTexture(canvas);
  }

  buildStation3D(st) {
    const group = new THREE.Group();
    const halfPlat = st.isTerminal ? 84 : 64;
    const platLen = halfPlat * 2;
    const switchLen = 58;

    const platMat = new THREE.MeshLambertMaterial({ color: 0x64748b });
    const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const roofMat = new THREE.MeshLambertMaterial({ color: 0x334155 });

    // 待避線（1番線ホーム側：DOWN_SIDING）と、主要駅の場合は3番線側（DOWN_OUTER）のポイント分岐レール
    const buildSidingTrack = (targetOffsetX) => {
      const sSegs = 24;
      const sStart = st.z - halfPlat - switchLen;
      const sEnd = st.z + halfPlat + switchLen;
      const sDz = (sEnd - sStart) / sSegs;
      for (let i = 0; i < sSegs; i++) {
        const z0 = sStart + i * sDz;
        const z1 = z0 + sDz;
        const getOff = (z) => {
          if (z < st.z - halfPlat) {
            const t = (z - sStart) / switchLen;
            return THREE.MathUtils.lerp(TRACK_X.DOWN_MAIN, targetOffsetX, t * t * (3 - 2 * t));
          }
          if (z > st.z + halfPlat) {
            const t = (z - (st.z + halfPlat)) / switchLen;
            return THREE.MathUtils.lerp(targetOffsetX, TRACK_X.DOWN_MAIN, t * t * (3 - 2 * t));
          }
          return targetOffsetX;
        };
        const x0 = this.getTrackCenterX(z0) + getOff(z0);
        const x1 = this.getTrackCenterX(z1) + getOff(z1);
        const y0 = this.getTrackY(z0);
        const y1 = this.getTrackY(z1);
        const segLen = Math.hypot(x1 - x0, z1 - z0);
        const yaw = Math.atan2(x1 - x0, z1 - z0);

        [-0.533, 0.533].forEach((rOff) => {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, segLen + 0.12), this.railMat);
          rail.position.set((x0 + x1) * 0.5 + rOff, (y0 + y1) * 0.5 + 0.14, (z0 + z1) * 0.5);
          rail.rotation.y = yaw;
          group.add(rail);
        });
      }
    };

    buildSidingTrack(TRACK_X.DOWN_SIDING);
    if (st.isTerminal) {
      buildSidingTrack(TRACK_X.DOWN_OUTER);
    }

    // 主要駅（ターミナル駅）は高架化し、巨大な駅ビルに線路ごと突っ込む地下駅風の重厚な大空間を構築
    if (st.isTerminal) {
      const zMidSt = st.z;
      const cxMid = this.getTrackCenterX(zMidSt);
      const cyMid = this.getTrackY(zMidSt);
      const yawMid = this.getTrackYaw(zMidSt);

      // 高架橋スラブ＆高架橋脚（下から高架駅を支えるコンクリート構造）
      const viaductSlab = new THREE.Mesh(
        new THREE.BoxGeometry(34, 1.8, platLen + 140),
        this.concreteMat
      );
      viaductSlab.position.set(cxMid + 4.0, cyMid - 0.95, zMidSt);
      viaductSlab.rotation.y = yawMid;
      group.add(viaductSlab);

      for (let pz = st.z - halfPlat - 40; pz <= st.z + halfPlat + 40; pz += 28) {
        const pcx = this.getTrackCenterX(pz);
        const pcy = this.getTrackY(pz);
        const pyaw = this.getTrackYaw(pz);
        [-6, 14].forEach((pxOff) => {
          const pier = new THREE.Mesh(new THREE.BoxGeometry(2.4, 18, 2.4), this.concreteMat);
          pier.position.set(pcx + pxOff, pcy - 10.2, pz);
          pier.rotation.y = pyaw;
          group.add(pier);
        });
      }

      // 巨大な駅ビル本体（JR博多シティ・小倉駅ビル風・列車がビル内部に突入）
      const bldgGroup = new THREE.Group();
      bldgGroup.position.set(cxMid + 4.5, cyMid, zMidSt);
      bldgGroup.rotation.y = yawMid;

      const stationBldgMat = new THREE.MeshLambertMaterial({ map: this.stationBldgTex });
      const darkInteriorMat = new THREE.MeshLambertMaterial({ color: 0x0f172a, side: THREE.DoubleSide });
      const ceilingLightMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });

      // 駅ビル上層タワー（線路の上空にそびえ立つ巨大駅ビル）
      const upperTower = new THREE.Mesh(new THREE.BoxGeometry(44, 34, platLen + 26), stationBldgMat);
      upperTower.position.set(0, 24.5, 0);
      bldgGroup.add(upperTower);

      // 駅ビル左右ウイング壁（線路を両側から包み込みビル内部へ突っ込ませる）
      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(8, 12, platLen + 26), stationBldgMat);
      leftWall.position.set(-18, 4.5, 0);
      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(10, 12, platLen + 26), stationBldgMat);
      rightWall.position.set(19, 4.5, 0);
      bldgGroup.add(leftWall, rightWall);

      // 地下駅風の低い重厚天井スラブ＆蛍光灯ライン（薄暗く重厚な雰囲気）
      const concourseCeiling = new THREE.Mesh(new THREE.BoxGeometry(32, 1.2, platLen + 24), darkInteriorMat);
      concourseCeiling.position.set(0, 7.2, 0);
      bldgGroup.add(concourseCeiling);

      for (let lz = -halfPlat + 10; lz <= halfPlat - 10; lz += 14) {
        [-3.5, 3.8, 9.5].forEach((lx) => {
          const lightBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 7.5), ceilingLightMat);
          lightBar.position.set(lx, 6.52, lz);
          bldgGroup.add(lightBar);
        });
      }

      // 駅ビル入口ポータル枠（突入ゲート）
      [-halfPlat - 13, halfPlat + 13].forEach((portalZ) => {
        const headerBeam = new THREE.Mesh(new THREE.BoxGeometry(34, 2.4, 2.2), stationBldgMat);
        headerBeam.position.set(0, 7.6, portalZ);
        bldgGroup.add(headerBeam);
      });

      group.add(bldgGroup);
    }

    // ホーム本体（島式・対向式ホーム）
    const segs = 16;
    const dz = platLen / segs;

    for (let i = 0; i < segs; i++) {
      const z0 = st.z - halfPlat + i * dz;
      const z1 = z0 + dz;
      const zMid = (z0 + z1) * 0.5;
      const cx = this.getTrackCenterX(zMid);
      const cy = this.getTrackY(zMid);
      const yaw = this.getTrackYaw(zMid);

      // 1番線・2番線間の島式ホーム
      const platOffX = 3.85;
      const platW = 2.6;

      const platSeg = new THREE.Mesh(new THREE.BoxGeometry(platW, 1.15, dz + 0.2), platMat);
      platSeg.position.set(cx + platOffX, cy + 0.52, zMid);
      platSeg.rotation.y = yaw;
      group.add(platSeg);

      [-1, 1].forEach((edgeSide) => {
        const yLine = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, dz + 0.2), yellowLineMat);
        yLine.position.set(cx + platOffX + edgeSide * (platW * 0.5 - 0.28), cy + 1.11, zMid);
        yLine.rotation.y = yaw;
        group.add(yLine);
      });

      // 主要駅はさらに3番線側ホームも配置
      if (st.isTerminal) {
        const plat3Seg = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.15, dz + 0.2), platMat);
        plat3Seg.position.set(cx + 8.3, cy + 0.52, zMid);
        plat3Seg.rotation.y = yaw;
        group.add(plat3Seg);
      }

      if (!st.isTerminal && i >= 3 && i <= segs - 4) {
        const roof = new THREE.Mesh(new THREE.BoxGeometry(platW + 0.8, 0.22, dz + 0.2), roofMat);
        roof.position.set(cx + platOffX, cy + 4.35, zMid);
        roof.rotation.y = yaw;
        group.add(roof);
      }

      if (i % 3 === 0) {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 4.8, 8), roofMat);
        pillar.position.set(cx + platOffX, cy + 3.4, zMid);
        group.add(pillar);
      }
    }

    // 駅名標
    const sCanvas = document.createElement('canvas');
    sCanvas.width = 512;
    sCanvas.height = 192;
    const sCtx = sCanvas.getContext('2d');
    sCtx.fillStyle = '#ffffff';
    sCtx.fillRect(0, 0, 512, 192);
    sCtx.fillStyle = st.line === '鹿児島本線' ? '#dc2626' : st.line === '日豊本線' ? '#0284c7' : '#ea580c';
    sCtx.fillRect(0, 128, 512, 24);
    sCtx.fillStyle = '#0f172a';
    sCtx.font = 'bold 58px "Hiragino Kaku Gothic ProN", sans-serif';
    sCtx.textAlign = 'center';
    sCtx.fillText(st.name, 256, 84);
    sCtx.fillStyle = '#334155';
    sCtx.font = 'bold 24px sans-serif';
    sCtx.fillText(`${st.kana}  |  ${st.line}`, 256, 178);

    const signTex = new THREE.CanvasTexture(sCanvas);
    const signBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 1.0),
      new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide })
    );
    const sz = st.z + 18;
    signBoard.position.set(this.getTrackCenterX(sz) + 3.85, this.getTrackY(sz) + 3.2, sz);
    signBoard.rotation.y = this.getTrackYaw(sz) + Math.PI;
    group.add(signBoard);

    // ホーム上の電光列車案内板（発車標）
    const depTex = this.createDepartureBoardTexture(st);
    const depBoard = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.9, 0.22),
      new THREE.MeshBasicMaterial({ map: depTex })
    );
    const dzBoard = st.z - 14;
    depBoard.position.set(this.getTrackCenterX(dzBoard) + 3.85, this.getTrackY(dzBoard) + 3.65, dzBoard);
    depBoard.rotation.y = this.getTrackYaw(dzBoard) + Math.PI;
    group.add(depBoard);

    // 通過駅でのランダム先行列車（待避線1番線に停車中の811系/813系普通列車を追い抜き）
    if (st.hasOvertakeTrain) {
      const overtakeSeries = Math.random() > 0.5 ? '813' : '811';
      const overtakeTrain = this.createDetailedTrain(overtakeSeries, 3, true);
      this.placeArticulatedTrainOnTrack(overtakeTrain, st.z + 24, TRACK_X.DOWN_SIDING, true);
      group.add(overtakeTrain.root);
    }

    // 主要駅のローカル線分岐演出
    const BRANCH_LINES = {
      '香椎':   { label: '香椎線（海の中道方面）分岐', dir: -1 },
      '折尾':   { label: '筑豊本線（若松線）分岐',     dir: -1 },
      '小倉':   { label: '日豊本線・山陽本線 分岐',    dir:  1 },
      '城野':   { label: '日田彦山線 分岐',            dir:  1 },
      '行橋':   { label: '平成筑豊鉄道田川線 分岐',    dir:  1 },
      '大分':   { label: '久大本線・豊肥本線 分岐',    dir:  1 },
      '延岡':   { label: '旧高千穂線 分岐',            dir:  1 },
      '佐土原': { label: '妻線方面 分岐',              dir:  1 },
      '南宮崎': { label: '日南線（青島方面）分岐',     dir: -1 },
      '都城':   { label: '吉都線（えびの高原線）分岐', dir:  1 },
      '隼人':   { label: '肥薩線（吉松・人吉方面）分岐', dir: 1 },
      '川内':   { label: '肥薩おれんじ鉄道 分岐',      dir: -1 },
      '八代':   { label: '肥薩線（人吉方面）分岐',     dir:  1 },
      '宇土':   { label: '三角線（あまくさみすみ線）分岐', dir: -1 },
      '熊本':   { label: '豊肥本線（阿蘇方面）分岐',   dir:  1 },
      '久留米': { label: '久大本線（日田・由布院方面）分岐', dir: 1 },
      '鳥栖':   { label: '長崎本線（佐賀・長崎方面）分岐', dir: -1 },
      '原田':   { label: '筑豊本線（原田線）分岐',     dir:  1 },
      '吉塚':   { label: '篠栗線（福北ゆたか線）分岐', dir:  1 }
    };

    const branchInfo = BRANCH_LINES[st.name];
    if (branchInfo) {
      const bSegs = 28;
      const bLen = 210;
      const bStartZ = st.z + (halfPlat - 10);
      const branchRailMat = new THREE.MeshStandardMaterial({ color: 0x7a8590, metalness: 0.8, roughness: 0.25 });
      const branchBallastMat = new THREE.MeshBasicMaterial({ map: this.ballastTex, color: 0x9aa0a6, side: THREE.DoubleSide });

      const bPos = [], bUvs = [], bIdx = [];
      for (let i = 0; i <= bSegs; i++) {
        const t = i / bSegs;
        const bz = bStartZ + t * bLen;
        const bcx = this.getTrackCenterX(bz);
        const bcy = this.getTrackY(bz);
        const curveOut = branchInfo.dir * (12.5 + Math.pow(t, 1.85) * 48.0);
        const centerX = bcx + curveOut;

        bPos.push(centerX - 1.8, bcy + 0.05, bz, centerX + 1.8, bcy + 0.05, bz);
        bUvs.push(0, t * 40, 1, t * 40);

        if (i < bSegs) {
          const zNext = bStartZ + ((i + 1) / bSegs) * bLen;
          const tNext = (i + 1) / bSegs;
          const nextX = this.getTrackCenterX(zNext) + branchInfo.dir * (12.5 + Math.pow(tNext, 1.85) * 48.0);
          const nextY = this.getTrackY(zNext);
          const segLen = Math.hypot(nextX - centerX, zNext - bz);
          const yaw = Math.atan2(nextX - centerX, zNext - bz);

          [-0.533, 0.533].forEach((rOff) => {
            const rail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, segLen + 0.15), branchRailMat);
            rail.position.set((centerX + nextX) * 0.5 + rOff, (bcy + nextY) * 0.5 + 0.22, (bz + zNext) * 0.5);
            rail.rotation.y = yaw;
            group.add(rail);
          });
        }
      }
      for (let i = 0; i < bSegs; i++) {
        const a = i * 2;
        bIdx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
      const bGeo = new THREE.BufferGeometry();
      bGeo.setAttribute('position', new THREE.Float32BufferAttribute(bPos, 3));
      bGeo.setAttribute('uv', new THREE.Float32BufferAttribute(bUvs, 2));
      bGeo.setIndex(bIdx);
      group.add(new THREE.Mesh(bGeo, branchBallastMat));

      const signZ = bStartZ + 12;
      const scx = this.getTrackCenterX(signZ) + branchInfo.dir * 14.5;
      const scy = this.getTrackY(signZ);
      const bCanvas = document.createElement('canvas');
      bCanvas.width = 320;
      bCanvas.height = 96;
      const bCtx = bCanvas.getContext('2d');
      bCtx.fillStyle = '#0f172a';
      bCtx.fillRect(0, 0, 320, 96);
      bCtx.strokeStyle = '#38bdf8';
      bCtx.lineWidth = 4;
      bCtx.strokeRect(2, 2, 316, 92);
      bCtx.fillStyle = '#38bdf8';
      bCtx.font = 'bold 18px sans-serif';
      bCtx.textAlign = 'center';
      bCtx.fillText(branchInfo.dir > 0 ? '◀ LEFT BRANCH' : 'RIGHT BRANCH ▶', 160, 32);
      bCtx.fillStyle = '#ffffff';
      bCtx.font = 'bold 20px "Hiragino Kaku Gothic ProN", sans-serif';
      bCtx.fillText(branchInfo.label, 160, 68);

      const bBoard = new THREE.Mesh(
        new THREE.PlaneGeometry(3.0, 1.0),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bCanvas), side: THREE.DoubleSide })
      );
      bBoard.position.set(scx, scy + 2.6, signZ);
      bBoard.rotation.y = Math.PI;
      group.add(bBoard);
    }

    this.scene.add(group);
  }
  // 側面LED行先表示器のテクスチャ生成
  createSideLedTexture(series, destText) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, 252, 60);

    const isExp = (series === '883' || series === '885' || series === '787');
    ctx.fillStyle = isExp ? '#dc2626' : '#2563eb';
    ctx.fillRect(8, 10, 68, 44);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isExp ? '特急' : '普通', 42, 40);

    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 28px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(destText, 88, 42);

    return new THREE.CanvasTexture(canvas);
  }

  // 究極ディテールのJR九州車両群3Dビルダー（883系・885系・787系・811系・813系）
  createDetailedTrain(series, numCars, isDownward) {
    const root = new THREE.Group();
    const cars = [];
    const carPitch = 20.6;

    const palettes = {
      '883': {
        body: 0x1d4ed8,
        roof: 0x1e3a8a,
        stripe: 0xfacc15,
        frontMask: 0x0f172a,
        skirt: 0x1e293b,
        dest: 'ソニック 大分'
      },
      '885': {
        body: 0xf8fafc,
        roof: 0xe2e8f0,
        stripe: 0x2563eb,
        frontMask: 0x0f172a,
        skirt: 0x334155,
        dest: 'ソニック 博多'
      },
      '787': {
        body: 0x334155,
        roof: 0x1e293b,
        stripe: 0x94a3b8,
        frontMask: 0x090d16,
        skirt: 0x0f172a,
        dest: 'にちりん 宮崎'
      },
      '811': {
        body: 0xe2e8f0,
        roof: 0x94a3b8,
        stripe: 0x1d4ed8,
        frontMask: 0x1e3a8a,
        skirt: 0x334155,
        dest: '普通 門司港'
      },
      '813': {
        body: 0xcbd5e1,
        roof: 0x64748b,
        stripe: 0xdc2626,
        frontMask: 0xb91c1c,
        skirt: 0x1e293b,
        dest: '普通 荒尾'
      }
    };
    const pal = palettes[series] || palettes['813'];

    const bodyMat = new THREE.MeshStandardMaterial({
      color: pal.body,
      metalness: series === '883' || series === '787' ? 0.62 : 0.35,
      roughness: series === '885' ? 0.18 : 0.28
    });
    const roofMat = new THREE.MeshStandardMaterial({ color: pal.roof, metalness: 0.4, roughness: 0.45 });
    const stripeMat = new THREE.MeshBasicMaterial({ color: pal.stripe });
    const maskMat = new THREE.MeshStandardMaterial({ color: pal.frontMask, metalness: 0.5, roughness: 0.25 });
    const skirtMat = new THREE.MeshStandardMaterial({ color: pal.skirt, metalness: 0.55, roughness: 0.4 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.85, roughness: 0.12 });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 });
    const bogieMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.5 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.85, roughness: 0.25 });
    const acUnitMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.45, roughness: 0.4 });
    const headLightMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const tailLightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const gangwayMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });

    const sideLedTex = this.createSideLedTexture(series, pal.dest);
    const sideLedMat = new THREE.MeshBasicMaterial({ map: sideLedTex });

    for (let i = 0; i < numCars; i++) {
      const carGroup = new THREE.Group();
      const isHead = (i === 0);
      const isTail = (i === numCars - 1);
      const bodyLen = (isHead || isTail) ? 18.6 : 19.6;
      const bodyZOff = isHead ? 0.5 : isTail ? -0.5 : 0;

      // 車体メインシェル＆丸み屋根
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.92, 3.12, bodyLen), bodyMat);
      body.position.set(0, 2.08, bodyZOff);
      carGroup.add(body);

      const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.46, bodyLen, 14, 1, false, -Math.PI * 0.5, Math.PI), roofMat);
      roof.rotation.z = Math.PI * 0.5;
      roof.rotation.y = Math.PI * 0.5;
      roof.position.set(0, 3.58, bodyZOff);
      carGroup.add(roof);

      // 車両識別カラー帯（883系イエロー、885系ブルー、813系レッド等）
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.26, bodyLen + 0.02), stripeMat);
      stripe.position.set(0, 1.48, bodyZOff);
      carGroup.add(stripe);

      if (series === '883' || series === '813') {
        const upperStripe = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.12, bodyLen + 0.02), stripeMat);
        upperStripe.position.set(0, 3.36, bodyZOff);
        carGroup.add(upperStripe);
      }

      // 連続窓帯＆窓ピラー造形
      const winBand = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.88, bodyLen - 1.4), glassMat);
      winBand.position.set(0, 2.52, bodyZOff);
      carGroup.add(winBand);

      const numPillars = 8;
      for (let p = 0; p <= numPillars; p++) {
        const pz = bodyZOff - (bodyLen - 2.2) * 0.5 + (p / numPillars) * (bodyLen - 2.2);
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.97, 0.90, 0.16), bodyMat);
        pillar.position.set(0, 2.52, pz);
        carGroup.add(pillar);
      }

      // 客用乗降ドア（片側2〜3扉の立体枠＋ドアガラス）
      const doorZPositions = (series === '883' || series === '885' || series === '787')
        ? [-6.8, 6.8]
        : [-6.4, 0, 6.4];
      doorZPositions.forEach((dz) => {
        [-1, 1].forEach((side) => {
          const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.98, 1.18), frameMat);
          doorFrame.position.set(side * 1.465, 1.92, bodyZOff + dz);
          const doorWin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.78, 0.72), glassMat);
          doorWin.position.set(side * 1.47, 2.42, bodyZOff + dz);
          carGroup.add(doorFrame, doorWin);
        });
      });

      // 側面LED行先表示器
      [-1, 1].forEach((side) => {
        const ledPanel = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.24), sideLedMat);
        ledPanel.position.set(side * 1.475, 2.98, bodyZOff + 3.2);
        ledPanel.rotation.y = side > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        carGroup.add(ledPanel);
      });

      // 屋上集中式クーラーキセ（2基）
      [-4.6, 4.6].forEach((acz) => {
        const acBox = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.42, 3.6), acUnitMat);
        acBox.position.set(0, 3.92, bodyZOff + acz);
        const acFanGrille = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.44, 2.8), frameMat);
        acFanGrille.position.set(0, 3.92, bodyZOff + acz);
        carGroup.add(acBox, acFanGrille);
      });

      // パンタグラフ（偶数号車にシングルアーム式パンタグラフを搭載）
      if (i % 2 === 1 || (numCars === 1 && i === 0)) {
        const pantaGrp = new THREE.Group();
        pantaGrp.position.set(0, 3.85, bodyZOff - 7.4);

        const baseFrame = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 1.6), frameMat);
        const lowerArm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.85, 0.10), frameMat);
        lowerArm.position.set(0, 0.42, 0.25);
        lowerArm.rotation.x = -0.55;

        const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, 0.08), frameMat);
        upperArm.position.set(0, 0.98, -0.05);
        upperArm.rotation.x = 0.62;

        const shoe = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.06, 0.18), wheelMat);
        shoe.position.set(0, 1.32, -0.35);

        pantaGrp.add(baseFrame, lowerArm, upperArm, shoe);
        carGroup.add(pantaGrp);
      }

      // 床下機器箱（VVVFインバータ箱・SIV・蓄電池箱・コンプレッサー）
      const underEquip = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.62, 10.5), bogieMat);
      underEquip.position.set(0, 0.72, bodyZOff);
      carGroup.add(underEquip);

      // ボルスタレス台車＆車輪（前後2台車×2軸＝4軸）
      [-6.8, 6.8].forEach((bz) => {
        const bogieFrame = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.34, 2.4), bogieMat);
        bogieFrame.position.set(0, 0.48, bodyZOff + bz);
        carGroup.add(bogieFrame);

        [-0.95, 0.95].forEach((axOff) => {
          [-0.533, 0.533].forEach((wx) => {
            const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 14), wheelMat);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(wx, 0.42, bodyZOff + bz + axOff);
            carGroup.add(wheel);
          });
        });
      });

      // 連結面ホロ（貫通路）
      if (!isTail) {
        const gangway = new THREE.Mesh(new THREE.BoxGeometry(1.65, 2.45, 1.1), gangwayMat);
        gangway.position.set(0, 2.05, 10.1);
        carGroup.add(gangway);
      }

      // 先頭車・最後尾車の流線形ノーズ・運転室窓・スカート・密着連結器・ライト造形
      if (isHead || isTail) {
        const endGroup = new THREE.Group();
        if (isTail && !isHead) {
          endGroup.rotation.y = Math.PI;
        }

        const isStreamlined = (series === '883' || series === '885' || series === '787');
        const noseLen = isStreamlined ? 1.85 : 1.05;

        // 先頭ノーズ本体（883系/885系/787系はスラント流線形、811/813系は精悍な貫通型前面）
        const noseLower = new THREE.Mesh(new THREE.BoxGeometry(2.88, 1.35, noseLen), bodyMat);
        noseLower.position.set(0, 1.38, -8.8 - noseLen * 0.45);
        endGroup.add(noseLower);

        const noseUpper = new THREE.Mesh(new THREE.BoxGeometry(2.82, 1.75, noseLen * 0.85), maskMat);
        noseUpper.position.set(0, 2.75, -8.8 - noseLen * 0.32);
        noseUpper.rotation.x = isStreamlined ? 0.28 : 0.08;
        endGroup.add(noseUpper);

        // 前面大面積パノラマ運転台ガラス＆ワイパー
        const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.58, 1.15, 0.14), glassMat);
        windshield.position.set(0, 2.78, -8.8 - noseLen * 0.74);
        windshield.rotation.x = isStreamlined ? 0.32 : 0.10;
        endGroup.add(windshield);

        [-0.65, 0.65].forEach((wx) => {
          const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.62, 0.05), frameMat);
          wiper.position.set(wx, 2.55, -8.8 - noseLen * 0.80);
          wiper.rotation.z = 0.25;
          endGroup.add(wiper);
        });

        // 883系特有の前面イエローアクセントパネル
        if (series === '883') {
          const sonicV = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.24, noseLen * 0.92), stripeMat);
          sonicV.position.set(0, 1.98, -8.8 - noseLen * 0.48);
          endGroup.add(sonicV);
        }

        // 大型スノープラウ付きスカート＆密着連結器
        const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.58, 0.65), skirtMat);
        skirt.position.set(0, 0.54, -8.8 - noseLen * 0.72);
        endGroup.add(skirt);

        const coupler = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.75), frameMat);
        coupler.position.set(0, 0.86, -8.8 - noseLen * 0.92);
        endGroup.add(coupler);

        // ヘッドライト（進行方向先頭）＆テールライト（最後尾）
        const activeLightMat = isHead ? headLightMat : tailLightMat;
        [-0.95, 0.95].forEach((lx) => {
          const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.18, 14), activeLightMat);
          lamp.position.set(lx, 1.38, -8.8 - noseLen * 0.96);
          lamp.rotation.y = Math.PI;
          endGroup.add(lamp);

          const innerLamp = new THREE.Mesh(new THREE.CircleGeometry(0.13, 12), activeLightMat);
          innerLamp.position.set(lx * 0.74, 1.38, -8.8 - noseLen * 0.96);
          innerLamp.rotation.y = Math.PI;
          endGroup.add(innerLamp);
        });

        // 前照灯上部の補助ハイビーム（ヘッドライト時のみ点灯）
        if (isHead) {
          const upperBeam = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.14, 0.1), headLightMat);
          upperBeam.position.set(0, 3.48, -8.8 - noseLen * 0.56);
          endGroup.add(upperBeam);
        }

        carGroup.add(endGroup);
      }

      root.add(carGroup);
      cars.push({ mesh: carGroup, pitch: carPitch });
    }

    return { root, cars };
  }

  placeArticulatedTrainOnTrack(trainObj, headZ, laneOffsetX, isDownward) {
    const dir = isDownward ? -1 : 1;
    trainObj.cars.forEach((c, idx) => {
      const cz = headZ + dir * idx * c.pitch;
      const cx = this.getTrackCenterX(cz) + laneOffsetX;
      const cy = this.getTrackY(cz);
      const yaw = this.getTrackYaw(cz);
      const pitch = this.getTrackPitch(cz);

      c.mesh.position.set(cx, cy, cz);
      c.mesh.rotation.order = 'YXZ';
      c.mesh.rotation.y = yaw + (isDownward ? Math.PI : 0);
      c.mesh.rotation.x = isDownward ? pitch : -pitch;
    });
  }

  updateTrafficTrains(dt) {
    if (this.distance + 880 > this.nextOncomingSpawn) {
      const r = Math.random();
      let trainObj, speedKmh, numCars;
      if (r < 0.24) {
        numCars = 5;
        trainObj = this.createDetailedTrain('883', numCars, false);
        speedKmh = 115 + Math.random() * 15;
      } else if (r < 0.46) {
        numCars = 6;
        trainObj = this.createDetailedTrain('885', numCars, false);
        speedKmh = 115 + Math.random() * 15;
      } else if (r < 0.68) {
        numCars = 6;
        trainObj = this.createDetailedTrain('787', numCars, false);
        speedKmh = 115 + Math.random() * 15;
      } else if (r < 0.84) {
        numCars = 4;
        trainObj = this.createDetailedTrain('811', numCars, false);
        speedKmh = 95 + Math.random() * 15;
      } else {
        numCars = 3;
        trainObj = this.createDetailedTrain('813', numCars, false);
        speedKmh = 88 + Math.random() * 15;
      }
      const spawnZ = this.distance + 940;
      this.scene.add(trainObj.root);
      this.oncomingTrains.push({
        z: spawnZ,
        speedMs: speedKmh / 3.6,
        speedKmh,
        numCars,
        trainObj
      });
      this.nextOncomingSpawn = spawnZ + 660 + Math.random() * 580;
    }

    let anyPassing = false;
    let activeRelSpeed = 0;
    let activePulsePhase = 0;

    for (let i = this.oncomingTrains.length - 1; i >= 0; i--) {
      const tr = this.oncomingTrains[i];
      tr.z -= tr.speedMs * dt;
      this.placeArticulatedTrainOnTrack(tr.trainObj, tr.z, TRACK_X.UP_MAIN, false);

      const trainLength = tr.numCars * 20.6;
      const headZ = tr.z;
      const tailZ = tr.z + trainLength;

      if (headZ <= this.distance + 18 && tailZ >= this.distance - 18) {
        anyPassing = true;
        activeRelSpeed = this.speedKmh + tr.speedKmh;
        const passedDist = (this.distance + 18) - headZ;
        activePulsePhase = (passedDist / 20.6) % 1.0;
      }

      if (tr.z + 130 < this.distance - 150) {
        this.scene.remove(tr.trainObj.root);
        tr.trainObj.root.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) {
            if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
            else o.material.dispose();
          }
        });
        this.oncomingTrains.splice(i, 1);
      }
    }

    this.soundEngine.updatePassByContinuous(anyPassing, activeRelSpeed, activePulsePhase);
  }
  getNextStation() {
    for (let i = 0; i < this.stations.length; i++) {
      if (this.stations[i].z >= this.distance - 15) {
        return this.stations[i];
      }
    }
    return this.stations[this.stations.length - 1];
  }

  isStoppingStation(st) {
    if (!st) return false;
    if (this.trainType === 'local') return true;
    return !!st.expressStop;
  }

  updatePhysics(dt) {
    if (this.doorsOpen && this.notch > 0) {
      this.setNotch(0);
    }

    const pitch = this.getTrackPitch(this.distance);
    const gradeAccel = -Math.sin(pitch) * 9.8 * 0.45;
    const rollingDrag = 0.015 * this.speedMs + 0.00028 * this.speedMs * this.speedMs;

    let tractionAccel = 0;
    if (!this.doorsOpen) {
      if (this.notch > 0) {
        const powerTable = [0, 0.28, 0.48, 0.68, 0.86, 1.02];
        tractionAccel = powerTable[this.notch] || 0;
      } else if (this.notch < 0) {
        const brakeTable = [0, -0.26, -0.45, -0.65, -0.85, -1.05, -1.25, -1.45, -1.95];
        tractionAccel = brakeTable[Math.abs(this.notch)] || 0;
      }
    } else {
      tractionAccel = -1.2;
    }

    this.speedMs = Math.max(0, Math.min(135 / 3.6, this.speedMs + (tractionAccel + gradeAccel - rollingDrag) * dt));
    this.speedKmh = this.speedMs * 3.6;

    this.distance += this.speedMs * dt;

    const railLen = 25.0;
    const jointIdx = Math.floor(this.distance / railLen);
    if (jointIdx > this.lastJointIndex && this.speedKmh > 2.0) {
      this.lastJointIndex = jointIdx;
      this.soundEngine.playJointClack(this.speedKmh, false);
      this.pendingSecondAxleDist = this.distance + 2.1;
      this.cabBounce = -0.014 * Math.min(1.0, this.speedKmh / 90);
    }
    if (this.pendingSecondAxleDist !== null && this.distance >= this.pendingSecondAxleDist) {
      this.pendingSecondAxleDist = null;
      this.soundEngine.playJointClack(this.speedKmh, true);
      this.cabBounce = -0.011 * Math.min(1.0, this.speedKmh / 90);
    }

    const curv = this.getTrackCurvature(this.distance);
    const targetRoll = THREE.MathUtils.clamp(-curv * this.speedMs * this.speedMs * 0.045, -0.065, 0.065);
    this.cabRoll = THREE.MathUtils.lerp(this.cabRoll, targetRoll, Math.min(1, dt * 6));
    this.cabPitch = THREE.MathUtils.lerp(this.cabPitch, pitch, Math.min(1, dt * 8));
    this.cabBounce = THREE.MathUtils.lerp(this.cabBounce, 0, Math.min(1, dt * 14));

    if (this.masconHandle) {
      this.masconHandle.rotation.x = -this.notch * 0.09;
    }

    this.soundEngine.update(this.speedKmh, this.notch, this.doorsOpen);
    this.checkStationStopLogic();
  }

  checkStationStopLogic() {
    const nextSt = this.getNextStation();
    if (!nextSt) return;

    const distToStop = nextSt.z - this.distance;
    const isTargetStop = this.isStoppingStation(nextSt);
    const btnDoor = document.getElementById('btn-door');
    const banner = document.getElementById('status-banner');

    const isStoppedAtStation = (Math.abs(distToStop) <= 12 && this.speedKmh < 0.5);
    const inTerminalAtsZone = (
      isTargetStop &&
      nextSt.isTerminal &&
      !isStoppedAtStation &&
      distToStop > 0 &&
      distToStop <= 450
    );

    if (inTerminalAtsZone) {
      this.soundEngine.updateAtsWarning(true);
    }

    if (isStoppedAtStation && isTargetStop) {
      if (btnDoor) btnDoor.disabled = false;
      if (banner && !this.doorsOpen && this.lastStoppedStationSeq !== nextSt.seq) {
        banner.className = 'status-banner good';
        banner.textContent = `${nextSt.name}駅 ${nextSt.assignedBansen} 停止位置よし（ATS解除）！[D]でドア開`;
      }
    } else {
      if (!this.doorsOpen) {
        if (btnDoor) btnDoor.disabled = true;
        if (banner) {
          if (inTerminalAtsZone && this.speedKmh > 65) {
            banner.className = 'status-banner warn';
            banner.textContent = `【ATS制限 65km/h】${nextSt.name}駅 進入制限超過！減速してください`;
          } else if (inTerminalAtsZone) {
            banner.className = 'status-banner';
            banner.textContent = `【ATS作動中・制限 65km/h】${nextSt.name}駅 ${nextSt.assignedBansen} 停車（停車で解除）`;
          } else if (this.speedKmh > 130) {
            banner.className = 'status-banner warn';
            banner.textContent = '速度超過注意！ブレーキで減速してください';
          } else if (!isTargetStop && distToStop > 0 && distToStop < 480) {
            banner.className = 'status-banner';
            banner.textContent = nextSt.hasOvertakeTrain
              ? `${nextSt.name}駅 本線高速通過（1番線停車中の普通列車を追い抜き）`
              : `${nextSt.name}駅 本線高速通過（2番線）`;
          } else if (isTargetStop && distToStop > 0 && distToStop < 600) {
            banner.className = 'status-banner';
            banner.textContent = nextSt.isTerminal
              ? `まもなく主要駅 ${nextSt.name}（高架駅ビル進入・${nextSt.assignedBansen}停車）`
              : `まもなく ${nextSt.name}駅（ポイント分岐・${nextSt.assignedBansen}停車）`;
          } else {
            banner.className = 'status-banner';
            banner.textContent = `883系ソニック運転中（${nextSt.line}・複線左側通行）`;
          }
        }
      }
    }
  }

  updateCamera() {
    const cx = this.getTrackCenterX(this.distance) + this.getPlayerTrackOffsetX(this.distance);
    const cy = this.getTrackY(this.distance);
    const yaw = this.getTrackYaw(this.distance);

    const eyeY = this.cameraMode === 0 ? 2.52 : 4.25;
    this.camera.position.set(cx, cy + eyeY + this.cabBounce, this.distance);

    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = yaw + Math.PI + this.headYaw;
    this.camera.rotation.x = -this.cabPitch + this.headPitch;
    this.camera.rotation.z = this.cabRoll;

    if (this.cabGroup) {
      this.cabGroup.visible = (this.cameraMode === 0);
      this.cabGroup.position.set(cx, cy + 2.48 + this.cabBounce, this.distance);
      this.cabGroup.rotation.order = 'YXZ';
      this.cabGroup.rotation.y = yaw;
      this.cabGroup.rotation.x = this.cabPitch;
      this.cabGroup.rotation.z = -this.cabRoll;
    }

    if (this.skyDome) {
      this.skyDome.position.copy(this.camera.position);
    }

    if (this.seaPlane) {
      this.seaPlane.position.x = cx;
      this.seaPlane.position.z = this.distance;
      if (this.seaTex) {
        this.seaTex.offset.x = cx * 0.015;
        this.seaTex.offset.y = -this.distance * 0.015;
      }
    }

    this.updateCabMeterTexture();
  }

  updateHUD() {
    const speedEl = document.getElementById('speed-display');
    if (speedEl) speedEl.textContent = Math.round(this.speedKmh);

    const notchEl = document.getElementById('notch-display');
    if (notchEl) {
      if (this.notch > 0) notchEl.textContent = `P${this.notch}`;
      else if (this.notch === -8) notchEl.textContent = 'EB';
      else if (this.notch < 0) notchEl.textContent = `B${Math.abs(this.notch)}`;
      else notchEl.textContent = 'N';
    }

    const handleEl = document.getElementById('mascon-handle');
    if (handleEl) {
      const pct = ((this.notch + 8) / 13) * 100;
      handleEl.style.top = `${pct}%`;
    }

    const odoEl = document.getElementById('odo-val');
    if (odoEl) {
      const alt = Math.round(this.getTrackY(this.distance));
      odoEl.textContent = `${(this.distance / 1000).toFixed(1)} km / ${alt}m`;
    }

    const gradeEl = document.getElementById('grade-val');
    if (gradeEl) {
      const permil = Math.tan(this.getTrackPitch(this.distance)) * 1000;
      gradeEl.textContent = `${permil >= 0 ? '+' : ''}${permil.toFixed(1)} ‰`;
    }

    const cantEl = document.getElementById('cant-val');
    if (cantEl) {
      const deg = THREE.MathUtils.radToDeg(this.cabRoll);
      const curveLabel = Math.abs(deg) > 0.6 ? '振り子作動' : '直線';
      cantEl.textContent = `${deg.toFixed(1)}° (${curveLabel})`;
      cantEl.className = Math.abs(deg) > 0.6 ? 'gauge-val tilt-active' : 'gauge-val';
    }

    const nextSt = this.getNextStation();
    if (nextSt) {
      const isStop = this.isStoppingStation(nextSt);
      const lineBadge = document.getElementById('line-badge');
      if (lineBadge) {
        lineBadge.textContent = `${nextSt.line}（複線・左側通行）`;
        lineBadge.className = nextSt.line === '日豊本線' ? 'line-badge nippo' : 'line-badge';
      }

      const termBadge = document.getElementById('terminal-badge');
      if (termBadge) {
        termBadge.style.display = nextSt.isTerminal ? 'inline-block' : 'none';
      }

      const stNameEl = document.getElementById('next-station-name');
      const stDistEl = document.getElementById('dist-to-next');
      const stopTagEl = document.getElementById('stop-type-tag');
      const trackValEl = document.getElementById('track-val');

      if (stNameEl) stNameEl.textContent = `次駅：${nextSt.name}（${nextSt.kana}）`;
      if (stDistEl) stDistEl.textContent = `${Math.max(0, Math.round(nextSt.z - this.distance))} m`;
      if (stopTagEl) {
        stopTagEl.textContent = isStop ? `停車駅（${nextSt.assignedBansen}入線）` : '通過駅（本線通過）';
        stopTagEl.className = isStop ? 'stop-tag stop' : 'stop-tag pass';
      }
      if (trackValEl) {
        trackValEl.textContent = `${isStop ? nextSt.assignedBansen : '本線'} / ${this.stoppedCount}駅`;
      }
    }
  }

  setNotch(n) {
    this.soundEngine.init();
    const clamped = THREE.MathUtils.clamp(n, -8, 5);
    if (this.doorsOpen && clamped > 0) return;
    this.notch = clamped;
    this.updateHUD();
  }

  toggleDoors() {
    this.soundEngine.init();
    if (this.speedKmh > 0.5) return;
    this.doorsOpen = !this.doorsOpen;
    this.soundEngine.playDoorChime(this.doorsOpen);

    const btnDoor = document.getElementById('btn-door');
    const banner = document.getElementById('status-banner');
    const nextSt = this.getNextStation();

    if (this.doorsOpen) {
      if (nextSt && Math.abs(nextSt.z - this.distance) <= 15 && this.lastStoppedStationSeq !== nextSt.seq) {
        this.lastStoppedStationSeq = nextSt.seq;
        this.stoppedCount++;
      }
      if (btnDoor) {
        btnDoor.textContent = 'ドア閉 [D]';
        btnDoor.classList.add('door-open');
      }
      if (banner && nextSt) {
        banner.className = 'status-banner good';
        banner.textContent = `${nextSt.name}駅 ${nextSt.assignedBansen} ドア開扉中（ATS解除済）`;
      }
    } else {
      if (btnDoor) {
        btnDoor.textContent = 'ドア開 [D]';
        btnDoor.classList.remove('door-open');
      }
      if (banner) {
        banner.className = 'status-banner';
        banner.textContent = '戸閉完了！出発進行';
      }
    }
    this.updateHUD();
  }

  setTrainType(type) {
    this.trainType = type;
    const btnExp = document.getElementById('btn-express');
    const btnLoc = document.getElementById('btn-local');
    if (btnExp) btnExp.className = type === 'express' ? 'btn-mode active-exp' : 'btn-mode';
    if (btnLoc) btnLoc.className = type === 'local' ? 'btn-mode active-loc' : 'btn-mode';
    this.updateHUD();
  }

  soundHorn() {
    this.soundEngine.playHorn();
  }

  cycleCamera() {
    this.cameraMode = (this.cameraMode + 1) % 2;
  }

  quickPassBoost() {
    const nextSt = this.getNextStation();
    if (!nextSt) return;
    this.doorsOpen = false;
    this.distance = Math.max(0, nextSt.z - 520);
    this.speedMs = 60 / 3.6;
    this.speedKmh = 60;
    this.notch = 0;
    this.updateHUD();
  }

  setupEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('pointerdown', () => this.soundEngine.init(), { once: true });

    window.addEventListener('keydown', (e) => {
      this.soundEngine.init();
      switch (e.key.toLowerCase()) {
        case 's':
        case 'arrowup':
          this.setNotch(this.notch + 1);
          break;
        case 'w':
        case 'arrowdown':
          this.setNotch(this.notch - 1);
          break;
        case 'n':
          this.setNotch(0);
          break;
        case 'q':
          this.setNotch(-8);
          break;
        case 'd':
          this.toggleDoors();
          break;
        case 'h':
          this.soundHorn();
          break;
        case 'c':
          this.cycleCamera();
          break;
      }
    });

    const track = document.getElementById('mascon-track');
    if (track) {
      const applyPointerY = (clientY) => {
        const rect = track.getBoundingClientRect();
        const ratio = THREE.MathUtils.clamp((clientY - rect.top) / rect.height, 0, 1);
        const n = Math.round(ratio * 13 - 8);
        this.setNotch(n);
      };
      let dragging = false;
      track.addEventListener('pointerdown', (e) => {
        dragging = true;
        track.setPointerCapture(e.pointerId);
        applyPointerY(e.clientY);
      });
      track.addEventListener('pointermove', (e) => {
        if (dragging) applyPointerY(e.clientY);
      });
      track.addEventListener('pointerup', () => { dragging = false; });
    }
  }

  animate(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    this.ensureTrackChunks();
    this.updatePhysics(dt);
    this.updateTrafficTrains(dt);
    this.updateCamera();
    this.updateHUD();

    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(this.animate);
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
