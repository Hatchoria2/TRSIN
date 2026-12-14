// ==========================================
// JR九州 883系ソニック 運転シミュレーター (完全統合版)
// ==========================================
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

// ==========================================
// 東芝GTO-VVVF サウンドエンジン
// ==========================================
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
    this.vvvfFormant1 = null;
    this.vvvfLowpass = null;
    this.vvvfGain = null;

    this.motorOscLowBoom1 = null;
    this.motorOscLowBoom2 = null;
    this.motorOscMid = null;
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
    const harmonics = 10;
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
    const duration = 0.45;
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const channelData = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / rate;
        channelData[i] = (Math.random() * 2 - 1) * 0.5 * Math.exp(-t * 9.5);
      }
    }
    return impulse;
  }

  init() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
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
    this.reverbSend.gain.value = 0.28;
    this.reverbSend.connect(this.cabinReverb);
    this.cabinReverb.connect(this.compressor);

    const bufferSize = this.ctx.sampleRate * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.06;
      b1 = 0.985 * b1 + white * 0.08;
      b2 = 0.940 * b2 + white * 0.16;
      data[i] = (b0 + b1 + b2 + white * 0.4) * 0.09;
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

    this.baseHumFilter = this.ctx.createBiquadFilter();
    this.baseHumFilter.type = 'lowpass';
    this.baseHumFilter.frequency.value = 185;

    this.baseHumGain = this.ctx.createGain();
    this.baseHumGain.gain.value = 0.42;

    this.baseHumOsc1 = this.ctx.createOscillator();
    this.baseHumOsc1.type = 'sine';
    this.baseHumOsc1.frequency.value = 54.0;

    this.baseHumOsc2 = this.ctx.createOscillator();
    this.baseHumOsc2.type = 'triangle';
    this.baseHumOsc2.frequency.value = 55.6;

    this.baseHumOsc1.connect(this.baseHumFilter);
    this.baseHumOsc2.connect(this.baseHumFilter);
    this.baseHumFilter.connect(this.baseHumGain);
    this.baseHumGain.connect(this.compressor);
    this.baseHumOsc1.start();
    this.baseHumOsc2.start();

    this.motorGain = this.ctx.createGain();
    this.motorGain.gain.value = 0.0;

    this.motorFilter = this.ctx.createBiquadFilter();
    this.motorFilter.type = 'lowpass';
    this.motorFilter.frequency.value = 640;

    this.motorOscLowBoom1 = this.ctx.createOscillator();
    this.motorOscLowBoom1.type = 'sine';
    this.motorOscLowBoom2 = this.ctx.createOscillator();
    this.motorOscLowBoom2.type = 'sine';
    this.motorOscMid = this.ctx.createOscillator();
    this.motorOscMid.type = 'sine';

    this.motorOscLowBoom1.connect(this.motorFilter);
    this.motorOscLowBoom2.connect(this.motorFilter);
    this.motorOscMid.connect(this.motorFilter);
    this.motorFilter.connect(this.motorGain);
    this.motorGain.connect(this.compressor);

    this.motorOscLowBoom1.start();
    this.motorOscLowBoom2.start();
    this.motorOscMid.start();

    const makeLoopNoise = (filterType, freq, q, gainVal, offset = 0) => {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      const flt = this.ctx.createBiquadFilter();
      flt.type = filterType;
      flt.frequency.value = freq;
      flt.Q.value = q;
      const g = this.ctx.createGain();
      g.gain.value = gainVal;
      src.connect(flt);
      flt.connect(g);
      g.connect(this.compressor);
      src.start(0, offset);
      return { flt, g };
    };

    const roll = makeLoopNoise('lowpass', 135, 1.0, 0.0, 0);
    this.rollFilter = roll.flt;
    this.rollGain = roll.g;

    const wind = makeLoopNoise('bandpass', 100, 2.0, 0.0, 0.5);
    this.windBoomFilter = wind.flt;
    this.windBoomGain = wind.g;

    const blower = makeLoopNoise('bandpass', 135, 1.3, 0.22, 1.0);
    this.blowerGain = blower.g;

    const passBy = makeLoopNoise('bandpass', 1650, 1.4, 0.0, 1.4);
    this.passByFilter = passBy.flt;
    this.passByGain = passBy.g;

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
    this.passByFilter.frequency.setTargetAtTime(1250 + intensity * 950 + pulse * 280, now, 0.03);
    this.passByGain.gain.setTargetAtTime((0.34 + intensity * 0.44) * pulse, now, 0.03);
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
    g.gain.linearRampToValueAtTime(0.22, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.34);
    osc.connect(g);
    g.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.36);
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
    src.start(now, Math.random() * 1.2, 0.08);
  }

  playDoorChime(isOpening) {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const baseFreq = isOpening ? 783.99 : 659.25;
    const partials = [
      { ratio: 1.0, amp: 0.28, decay: 1.35 },
      { ratio: 2.0, amp: 0.08, decay: 0.65 },
      { ratio: 3.0, amp: 0.03, decay: 0.35 }
    ];

    partials.forEach((p) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * p.ratio, now);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0008, now);
      g.gain.linearRampToValueAtTime(p.amp, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0005, now + p.decay);

      osc.connect(g);
      g.connect(this.compressor);
      g.connect(this.reverbSend);
      osc.start(now);
      osc.stop(now + p.decay + 0.04);
    });

    const actionDelay = 0.22;
    if (this.noiseBuffer) {
      const airStart = now + actionDelay;
      const airDur = isOpening ? 0.88 : 1.08;
      const airSrc = this.ctx.createBufferSource();
      airSrc.buffer = this.noiseBuffer;

      const airFilter = this.ctx.createBiquadFilter();
      airFilter.type = 'bandpass';
      airFilter.frequency.setValueAtTime(isOpening ? 1050 : 940, airStart);
      airFilter.frequency.linearRampToValueAtTime(isOpening ? 680 : 610, airStart + airDur);
      airFilter.Q.value = 1.4;

      const airGain = this.ctx.createGain();
      airGain.gain.setValueAtTime(0.001, airStart);
      airGain.gain.linearRampToValueAtTime(0.28, airStart + 0.08);
      airGain.gain.exponentialRampToValueAtTime(0.0008, airStart + airDur);

      airSrc.connect(airFilter);
      airFilter.connect(airGain);
      airGain.connect(this.compressor);
      airSrc.start(airStart, 0.1, airDur + 0.04);
    }

    const slamTime = now + actionDelay + (isOpening ? 0.90 : 1.10);
    const slamOsc = this.ctx.createOscillator();
    slamOsc.type = 'sine';
    slamOsc.frequency.setValueAtTime(isOpening ? 62 : 74, slamTime);
    slamOsc.frequency.exponentialRampToValueAtTime(24, slamTime + 0.18);

    const slamGain = this.ctx.createGain();
    slamGain.gain.setValueAtTime(0.001, slamTime);
    slamGain.gain.linearRampToValueAtTime(isOpening ? 0.38 : 0.52, slamTime + 0.007);
    slamGain.gain.exponentialRampToValueAtTime(0.0008, slamTime + 0.20);

    slamOsc.connect(slamGain);
    slamGain.connect(this.compressor);
    slamOsc.start(slamTime);
    slamOsc.stop(slamTime + 0.22);
  }

  playHorn() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [311.13, 392.0].forEach((f) => {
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
      osc.start(now);
      osc.stop(now + 0.75);
    });
  }

  update(speedKmh, notch, doorsOpen) {
    if (!this.initialized || !this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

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
    this.baseHumOsc1.frequency.setTargetAtTime(humFreq, now, 0.08);
    this.baseHumOsc2.frequency.setTargetAtTime(humFreq * 1.028, now, 0.08);
    this.baseHumGain.gain.setTargetAtTime(isStopped ? 0.42 : 0.34, now, 0.08);
    this.blowerGain.gain.setTargetAtTime(isStopped ? 0.22 : 0.14, now, 0.08);

    const boomFreq = 56 + speedKmh * 0.85;
    const midMotorFreq = 104 + speedKmh * 3.8;
    const speedRatio = Math.min(1.0, speedKmh / 115);
    const motorVol = speedKmh > 0.3 ? Math.min(0.60, 0.12 + speedRatio * 0.42 + effort * 0.12) : 0;

    this.motorOscLowBoom1.frequency.setTargetAtTime(boomFreq, now, 0.05);
    this.motorOscLowBoom2.frequency.setTargetAtTime(boomFreq * 1.028, now, 0.05);
    this.motorOscMid.frequency.setTargetAtTime(midMotorFreq, now, 0.05);
    this.motorGain.gain.setTargetAtTime(motorVol, now, 0.06);

    const rollVol = speedKmh > 0.5 ? Math.min(0.48, (speedKmh / 120) * 0.44) : 0;
    this.rollGain.gain.setTargetAtTime(rollVol, now, 0.08);
    this.rollFilter.frequency.setTargetAtTime(115 + speedKmh * 4.0, now, 0.08);

    const windBoomVol = speedKmh > 40 ? Math.min(0.42, ((speedKmh - 40) / 90) * 0.42) : 0;
    this.windBoomFilter.frequency.setTargetAtTime(86 + speedKmh * 0.42, now, 0.08);
    this.windBoomGain.gain.setTargetAtTime(windBoomVol, now, 0.08);
  }
}

// ==========================================
// 九州鉄道 3D運転シミュレーター本体
// ==========================================
class KyushuRailwaySim {
  constructor() {
    this.container = document.getElementById('canvas-container');
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x88bcee);
    this.scene.fog = new THREE.FogExp2(0x88bcee, 0.00055);

    this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.12, 2400);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.shadowMap.enabled = false;
    this.container.appendChild(this.renderer.domElement);

    this.soundEngine = new ToshibaGTOSoundEngine();

    this.trainType = 'express';
    this.distance = 0;
    this.speedMs = 0;
    this.speedKmh = 0;
    this.notch = 0;
    this.doorsOpen = false;
    this.stoppedCount = 0;
    this.lastStoppedStationSeq = -1;
    this.statusMessage = '出発進行！[↑/S]でP力行 [↓/W]ブレーキ [D]ドア';
    this.statusType = 'normal';

    this.cameraMode = 0;
    this.headYaw = 0;
    this.headPitch = -0.135;

    this.lastJointIndex = 0;
    this.pendingSecondAxleDist = null;
    this.cabRoll = 0;
    this.cabPitch = 0;
    this.cabBounce = 0;

    this.stations = [];
    this.stationGroups = new Map();
    this.nextStationSpawnIndex = 0;
    this.nextStationSpawnZ = 0;

    this.trackChunks = new Map();
    this.chunkLength = 120;
    this.oncomingTrains = [];
    this.nextOncomingSpawn = 600;
    this.meterFrameCounter = 0;

    this.initLights();
    this.initSkyAndSea();
    this.initTextures();
    this.initSharedGeometries();
    this.initMaterials();
    this.initCabInterior();

    this.spawnStationsAhead(3200);
    this.setupEvents();
    this.setTrainType('express');

    this.lastTime = performance.now();
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  initLights() {
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x334155, 1.1);
    this.scene.add(hemi);
    this.sunLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
    this.sunLight.position.set(240, 380, 180);
    this.scene.add(this.sunLight);
  }

  initSkyAndSea() {
    const skyGeo = new THREE.SphereGeometry(2100, 24, 16);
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
    this.skyDome = new THREE.Mesh(skyGeo, new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false }));
    this.scene.add(this.skyDome);

    const seaGeo = new THREE.PlaneGeometry(4800, 4800);
    seaGeo.rotateX(-Math.PI / 2);
    const seaCanvas = document.createElement('canvas');
    seaCanvas.width = 128;
    seaCanvas.height = 128;
    const sCtx = seaCanvas.getContext('2d');
    sCtx.fillStyle = '#0284c7';
    sCtx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 180; i++) {
      sCtx.fillStyle = i % 2 === 0 ? 'rgba(186,230,253,0.22)' : 'rgba(3,105,161,0.32)';
      sCtx.fillRect(Math.random() * 120, Math.random() * 124, 12 + Math.random() * 20, 2);
    }
    this.seaTex = new THREE.CanvasTexture(seaCanvas);
    this.seaTex.wrapS = THREE.RepeatWrapping;
    this.seaTex.wrapT = THREE.RepeatWrapping;
    this.seaTex.repeat.set(80, 80);

    this.seaPlane = new THREE.Mesh(seaGeo, new THREE.MeshLambertMaterial({ map: this.seaTex }));
    this.seaPlane.position.y = 4.0;
    this.scene.add(this.seaPlane);
  }

  initTextures() {
    const makePatternTex = (w, h, bg, drawFn) => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      drawFn(ctx, w, h);
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      return tex;
    };

    this.ballastTex = makePatternTex(128, 128, '#52525b', (ctx) => {
      for (let i = 0; i < 650; i++) {
        const s = 55 + Math.floor(Math.random() * 68);
        ctx.fillStyle = `rgb(${s},${s - 2},${s - 5})`;
        ctx.fillRect(Math.random() * 126, Math.random() * 126, 3, 3);
      }
    });

    this.groundTex = makePatternTex(128, 128, '#4d7c0f', (ctx) => {
      for (let i = 0; i < 500; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? '#3f6212' : '#65a30d';
        ctx.fillRect(Math.random() * 126, Math.random() * 126, 4, 4);
      }
    });

    this.mountainTex = makePatternTex(128, 128, '#1e4620', (ctx) => {
      for (let i = 0; i < 520; i++) {
        const colors = ['#14532d', '#166534', '#15803d', '#365314', '#273c18'];
        ctx.fillStyle = colors[i % colors.length];
        ctx.fillRect(Math.random() * 124, Math.random() * 124, 5, 5);
      }
    });

    this.stationBldgTex = makePatternTex(256, 256, '#cbd5e1', (ctx) => {
      for (let y = 12; y < 248; y += 24) {
        for (let x = 10; x < 246; x += 22) {
          ctx.fillStyle = (x + y) % 44 === 0 ? '#1e3a8a' : '#334155';
          ctx.fillRect(x, y, 15, 14);
          ctx.fillStyle = 'rgba(186,230,253,0.42)';
          ctx.fillRect(x + 2, y + 2, 5, 10);
        }
      }
    });

    this.tunnelLiningTex = makePatternTex(256, 256, '#26303d', (ctx) => {
      ctx.fillStyle = '#1b222c';
      for (let i = 0; i < 400; i++) {
        ctx.fillRect(Math.random() * 252, Math.random() * 252, 6, 3);
      }
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 4;
      for (let y = 0; y < 256; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(256, y);
        ctx.stroke();
      }
      for (let x = 0; x < 256; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 256);
        ctx.stroke();
      }
      ctx.fillStyle = '#64748b';
      ctx.fillRect(0, 118, 256, 6);
      ctx.fillRect(0, 246, 256, 6);
    });
  }

  initSharedGeometries() {
    this.geoSleeper = new THREE.BoxGeometry(2.15, 0.12, 0.25);
    this.geoPolePost = new THREE.BoxGeometry(0.26, 6.5, 0.26);
    this.geoPoleBeam = new THREE.BoxGeometry(9.8, 0.24, 0.24);
    this.geoTrunk = new THREE.CylinderGeometry(0.30, 0.45, 3.4, 6);
    this.geoCrown = new THREE.ConeGeometry(3.0, 7.6, 7);
    this.geoTunnelLamp = new THREE.BoxGeometry(0.22, 0.26, 1.35);
    this.geoTunnelCable = new THREE.BoxGeometry(0.14, 0.14, 7.6);
  }

  initMaterials() {
    this.railMat = new THREE.MeshStandardMaterial({ color: 0xb4b8c0, metalness: 0.88, roughness: 0.20 });
    this.sleeperMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 });
    this.ballastMat = new THREE.MeshBasicMaterial({ map: this.ballastTex, side: THREE.DoubleSide });
    this.groundMat = new THREE.MeshBasicMaterial({ map: this.groundTex, side: THREE.DoubleSide });
    this.mountainNearMat = new THREE.MeshLambertMaterial({ map: this.mountainTex });
    this.mountainFarMat = new THREE.MeshLambertMaterial({ color: 0x2b5342 });
    this.poleMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.58, roughness: 0.40 });
    this.wireMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
    this.concreteMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
    this.darkConcreteMat = new THREE.MeshLambertMaterial({ color: 0x475569 });
    this.bridgeSteelMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.48, roughness: 0.42 });
    this.tunnelWallMat = new THREE.MeshLambertMaterial({ map: this.tunnelLiningTex, side: THREE.DoubleSide });
    this.tunnelPortalMat = new THREE.MeshLambertMaterial({ color: 0x64748b });
    this.tunnelLightMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
    this.trunkMat = new THREE.MeshLambertMaterial({ color: 0x78350f });
    this.crownMat = new THREE.MeshLambertMaterial({ color: 0x15803d });
  }

  getTrackCenterX(z) {
    return (
      Math.sin(z * 0.0036) * 118 +
      Math.sin(z * 0.00145) * 145 +
      Math.cos(z * 0.0062) * 56 +
      Math.sin(z * 0.0095) * 24
    );
  }

  getTrackY(z) {
    return Math.sin(z * 0.00055) * 14 + Math.cos(z * 0.00021) * 22 + 22;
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
    return (this.getTrackYaw(z + dz) - this.getTrackYaw(z - dz)) / (dz * 2);
  }

  getTerrainMode(z) {
    for (let i = 0; i < this.stations.length; i++) {
      if (Math.abs(z - this.stations[i].z) < 250) return 'STATION_ZONE';
    }
    const y = this.getTrackY(z);
    const cycle = ((z % 3200) + 3200) % 3200;
    if (y < 14.5) return 'COASTAL';
    if (y > 38.0 && cycle > 560 && cycle < 1360) return 'TUNNEL';
    if (cycle > 2150 && cycle < 2510) return 'BRIDGE';
    return 'INLAND';
  }

  spawnStationsAhead(targetZ) {
    while (this.nextStationSpawnZ <= targetZ) {
      const base = KYUSHU_LOOP_STATIONS[this.nextStationSpawnIndex % KYUSHU_LOOP_STATIONS.length];
      const seq = this.nextStationSpawnIndex;

      const terminalTrackChoices = [
        { bansen: '1番線', offsetX: TRACK_X.DOWN_SIDING },
        { bansen: '2番線', offsetX: TRACK_X.DOWN_MAIN },
        { bansen: '3番線', offsetX: TRACK_X.DOWN_OUTER }
      ];
      const chosenTrack = base.isTerminal
        ? terminalTrackChoices[Math.floor(Math.random() * terminalTrackChoices.length)]
        : { bansen: '1番線', offsetX: TRACK_X.DOWN_SIDING };

      const hasOvertakeTrain = !base.isTerminal && !base.expressStop && (Math.random() < 0.62);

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
      this.nextStationSpawnZ += base.isTerminal ? 1980 : 1480;
    }
  }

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
      return THREE.MathUtils.lerp(TRACK_X.DOWN_MAIN, targetX, t * t * (3 - 2 * t));
    }
    if (z >= nextSt.z - halfPlat && z <= nextSt.z + halfPlat) return targetX;
    if (z > nextSt.z + halfPlat && z <= exitEnd) {
      const t = (z - (nextSt.z + halfPlat)) / switchLen;
      return THREE.MathUtils.lerp(targetX, TRACK_X.DOWN_MAIN, t * t * (3 - 2 * t));
    }
    return TRACK_X.DOWN_MAIN;
  }

  // ▼ 運転台＆計器パネル（SPEEDOMETER・MR/BC圧力計・戸閉/ATS-SK表示灯・TIMSモニタ全体が視認可能な配置）
  initCabInterior() {
    this.cabGroup = new THREE.Group();

    const deskMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.62 });
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.42 });
    const sonicBlueMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35, metalness: 0.55 });
    const accentYellowMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

    // 運転台デスク本体（カメラ前方 +Z に配置し、計器盤が画面下部に収まるレイアウト）
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.50, 0.36, 0.90), deskMat);
    desk.position.set(0, -0.54, 0.88);
    desk.rotation.x = -0.16;
    this.cabGroup.add(desk);

    // 計器フード＆モニター枠（画面下部に全体が収まる位置・サイズに最適化）
    const meterHood = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.44, 0.22), panelMat);
    meterHood.position.set(0.02, -0.30, 1.04);
    meterHood.rotation.x = -0.32;
    this.cabGroup.add(meterHood);

    this.cabMeterCanvas = document.createElement('canvas');
    this.cabMeterCanvas.width = 1024;
    this.cabMeterCanvas.height = 340;
    this.cabMeterCtx = this.cabMeterCanvas.getContext('2d');
    this.cabMeterTex = new THREE.CanvasTexture(this.cabMeterCanvas);

    const meterScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.50, 0.40),
      new THREE.MeshBasicMaterial({ map: this.cabMeterTex })
    );
    meterScreen.position.set(0.02, -0.29, 0.92);
    meterScreen.rotation.x = 0.32;
    meterScreen.rotation.y = Math.PI;
    this.cabGroup.add(meterScreen);

    // 左側ワンハンドルマスコン（黄色の握りグリップ付き）
    const masconBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.30), panelMat);
    masconBase.position.set(-0.86, -0.38, 0.86);
    this.cabGroup.add(masconBase);

    this.masconHandle = new THREE.Group();
    this.masconHandle.position.set(-0.86, -0.31, 0.86);
    const shaft = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.20, 0.06),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.75, roughness: 0.25 })
    );
    shaft.position.set(0, 0.06, 0);
    const grip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.24, 12),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
    );
    grip.rotation.z = Math.PI * 0.5;
    grip.position.set(0.08, 0.15, 0);
    const yellowBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.044, 0.044, 0.06, 12),
      accentYellowMat
    );
    yellowBand.rotation.z = Math.PI * 0.5;
    yellowBand.position.set(0.14, 0.15, 0);
    this.masconHandle.add(shaft, grip, yellowBand);
    this.cabGroup.add(this.masconHandle);

    // 883系ソニック 運転室フロントピラー＆サンバイザー
    const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.65, 0.15), sonicBlueMat);
    leftPillar.position.set(-1.14, 0.1, 0.75);
    leftPillar.rotation.z = -0.08;

    const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.65, 0.15), sonicBlueMat);
    rightPillar.position.set(1.14, 0.1, 0.75);
    rightPillar.rotation.z = 0.08;

    const centerPillar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.55, 0.10), panelMat);
    centerPillar.position.set(0.24, 0.12, 0.82);

    const roofVisor = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.18, 0.56), panelMat);
    roofVisor.position.set(0, 0.76, 0.65);

    const visorTrim = new THREE.Mesh(new THREE.BoxGeometry(2.40, 0.025, 0.04), accentYellowMat);
    visorTrim.position.set(0, 0.67, 0.42);

    this.cabGroup.add(leftPillar, rightPillar, centerPillar, roofVisor, visorTrim);
    this.scene.add(this.cabGroup);
  }

  // ▼ 運転台計器盤＆TIMSモニター描画（SPEEDOMETER + MR/BC圧力計 + 戸閉/ATS-SK灯 + 次駅TIMS）
  updateCabMeterTexture() {
    if (!this.cabMeterCtx) return;
    const ctx = this.cabMeterCtx;
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, 1024, 340);

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 1018, 334);

    // ① 左側：SPEEDOMETER（アナログ速度計＋制限130表示）
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(14, 14, 300, 312);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.strokeRect(14, 14, 300, 312);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('SPEEDOMETER', 28, 42);

    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 19px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('制限 130', 300, 42);

    const cx = 164;
    const cy = 186;
    const r = 114;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#060a12';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#475569';
    ctx.stroke();

    // 130〜140km/h 過速度レッドゾーン弧
    const startAng = Math.PI * 0.78;
    const endAng = Math.PI * 2.22;
    const redStartAng = startAng + (130 / 140) * (endAng - startAng);
    ctx.beginPath();
    ctx.arc(cx, cy, r - 6, redStartAng, endAng);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 8;
    ctx.stroke();

    for (let spd = 0; spd <= 140; spd += 10) {
      const ang = startAng + (spd / 140) * (endAng - startAng);
      const isMajor = spd % 20 === 0;
      const rIn = isMajor ? r - 18 : r - 10;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx.lineTo(cx + Math.cos(ang) * (r - 3), cy + Math.sin(ang) * (r - 3));
      ctx.strokeStyle = spd >= 130 ? '#ef4444' : '#e2e8f0';
      ctx.lineWidth = isMajor ? 3 : 1.5;
      ctx.stroke();

      if (isMajor) {
        ctx.fillStyle = spd >= 130 ? '#f87171' : '#f8fafc';
        ctx.font = 'bold 17px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(spd), cx + Math.cos(ang) * (r - 33), cy + Math.sin(ang) * (r - 33));
      }
    }

    const needleAng = startAng + Math.min(1.0, this.speedKmh / 140) * (endAng - startAng);
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(needleAng) * 18, cy - Math.sin(needleAng) * 18);
    ctx.lineTo(cx + Math.cos(needleAng) * (r - 10), cy + Math.sin(needleAng) * (r - 10));
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 5.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();

    // デジタル速度補助表示
    ctx.fillStyle = this.speedKmh > 130 ? '#ef4444' : '#4ade80';
    ctx.font = 'bold 26px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(this.speedKmh)} km/h`, cx, cy + 56);

    // ② 中央：MR / BC kPa 空気圧力計（元空気溜圧・ブレーキシリンダ圧）
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(326, 14, 210, 312);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.strokeRect(326, 14, 210, 312);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('MR / BC kPa', 431, 42);

    const px = 431;
    const py = 178;
    const pr = 82;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fillStyle = '#060a12';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#475569';
    ctx.stroke();

    // MR針（白：約780kPa一定）
    const mrAng = -Math.PI * 0.15;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + Math.cos(mrAng) * (pr - 12), py + Math.sin(mrAng) * (pr - 12));
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 4;
    ctx.stroke();

    // BC針（赤：ブレーキノッチに応じて上昇）
    const bcRatio = this.doorsOpen ? 0.85 : (this.notch < 0 ? Math.abs(this.notch) / 8 : 0);
    const bcAng = Math.PI * 0.75 + bcRatio * Math.PI * 1.1;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + Math.cos(bcAng) * (pr - 16), py + Math.sin(bcAng) * (pr - 16));
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(px, py, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#94a3b8';
    ctx.fill();

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px monospace';
    ctx.fillText(`BC ${Math.round(bcRatio * 420)} kPa`, px, 294);

    // ③ 右側：表示灯群（戸閉 / ATS-SK / EB / 力行）＋ TIMS次駅・運行情報
    const drawPilotLamp = (x, y, w, h, label, active, activeBg, activeFg) => {
      ctx.fillStyle = active ? activeBg : '#1e293b';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);
      ctx.fillStyle = active ? activeFg : '#64748b';
      ctx.font = 'bold 26px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + w * 0.5, y + h * 0.5 + 2);
    };

    drawPilotLamp(548, 14, 156, 68, '戸 閉', !this.doorsOpen, '#22c55e', '#052e16');
    drawPilotLamp(548, 90, 156, 68, 'ATS-SK', true, '#22c55e', '#052e16');
    drawPilotLamp(548, 166, 156, 68, 'E B', this.notch === -8, '#ef4444', '#ffffff');
    drawPilotLamp(548, 242, 156, 68, '力 行', !this.doorsOpen && this.notch > 0, '#38bdf8', '#082f49');

    // 右端：JR九州 TIMS 情報モニタ
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(714, 14, 296, 312);
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 3;
    ctx.strokeRect(714, 14, 296, 312);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const modeStr = this.trainType === 'express' ? '特急ソニック (883系) v2.2' : '普通列車 (各駅停車) v2.2';
    ctx.fillStyle = this.trainType === 'express' ? '#38bdf8' : '#4ade80';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(modeStr, 728, 40);

    const notchLabel = this.notch > 0 ? `P${this.notch}` : this.notch === -8 ? 'EB' : this.notch < 0 ? `B${Math.abs(this.notch)}` : 'N';
    ctx.fillStyle = this.notch > 0 ? '#38bdf8' : this.notch < 0 ? '#fb923c' : '#ffffff';
    ctx.font = 'bold 34px monospace';
    ctx.fillText(`ノッチ: ${notchLabel}`, 728, 82);

    const nextSt = this.getNextStation();
    if (nextSt) {
      const rem = Math.max(0, Math.round(nextSt.z - this.distance));
      const isStop = this.isStoppingStation(nextSt);

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(726, 98, 272, 118);
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(`${nextSt.line} (${nextSt.assignedBansen})`, 736, 122);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(`次: ${nextSt.name}`, 736, 154);

      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 24px monospace';
      ctx.fillText(`残 ${rem}m`, 736, 184);

      ctx.fillStyle = isStop ? '#4ade80' : '#cbd5e1';
      ctx.font = 'bold 17px sans-serif';
      ctx.fillText(isStop ? `【停車】${nextSt.assignedBansen}入線` : '【通過】本線高速通過', 736, 208);
    }

    const alt = Math.round(this.getTrackY(this.distance));
    const deg = THREE.MathUtils.radToDeg(this.cabRoll);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 16px monospace';
    ctx.fillText(`距離: ${(this.distance / 1000).toFixed(1)}km / 標高 ${alt}m`, 728, 244);
    ctx.fillText(`振り子傾斜: ${deg.toFixed(1)}°`, 728, 270);
    ctx.fillStyle = '#facc15';
    ctx.fillText(`停車駅数: ${this.stoppedCount}駅`, 728, 296);

    this.cabMeterTex.needsUpdate = true;
  }

  ensureTrackChunks() {
    const currentChunk = Math.floor(this.distance / this.chunkLength);
    const minChunk = currentChunk - 2;
    const maxChunk = currentChunk + 13;

    for (const [key, group] of this.trackChunks.entries()) {
      if (key < minChunk || key > maxChunk) {
        this.scene.remove(group);
        group.traverse((obj) => {
          if (obj.geometry && !this.isSharedGeo(obj.geometry)) obj.geometry.dispose();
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

    this.spawnStationsAhead(this.distance + 3200);
    this.stations.forEach((st) => {
      const dist = Math.abs(st.z - this.distance);
      if (!st.built && dist < 1600) {
        const stGrp = this.buildStation3D(st);
        this.stationGroups.set(st.seq, stGrp);
        st.built = true;
      } else if (st.built && this.stationGroups.has(st.seq) && st.z + 350 < this.distance) {
        const oldGrp = this.stationGroups.get(st.seq);
        this.scene.remove(oldGrp);
        oldGrp.traverse((o) => {
          if (o.geometry && !this.isSharedGeo(o.geometry)) o.geometry.dispose();
        });
        this.stationGroups.delete(st.seq);
      }
    });
  }

  isSharedGeo(geo) {
    return (
      geo === this.geoSleeper ||
      geo === this.geoPolePost ||
      geo === this.geoPoleBeam ||
      geo === this.geoTrunk ||
      geo === this.geoCrown ||
      geo === this.geoTunnelLamp ||
      geo === this.geoTunnelCable
    );
  }

  createMountainRidge(x, y, z, radius, height, seed, isFar) {
    const geo = new THREE.ConeGeometry(radius, height, 14, 4);
    const pos = geo.attributes.position;
    for (let k = 0; k < pos.count; k++) {
      const vx = pos.getX(k);
      const vy = pos.getY(k);
      const vz = pos.getZ(k);
      if (vy < height * 0.45) {
        const ang = Math.atan2(vz, vx);
        const ridge = 1.0 + 0.24 * Math.sin(ang * 3 + seed) + 0.14 * Math.cos(ang * 5 - seed * 1.7);
        pos.setX(k, vx * ridge);
        pos.setZ(k, vz * ridge);
      }
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, isFar ? this.mountainFarMat : this.mountainNearMat);
    mesh.position.set(x, y + height * 0.46, z);
    return mesh;
  }

  buildTrackChunk(chunkIdx) {
    const group = new THREE.Group();
    const zStart = chunkIdx * this.chunkLength;
    const zEnd = zStart + this.chunkLength;
    const segs = 16;
    const dz = this.chunkLength / segs;

    const gPos = [], gUvs = [], gIdx = [];
    const bPos = [], bUvs = [], bIdx = [];

    for (let i = 0; i <= segs; i++) {
      const z = zStart + i * dz;
      const cx = this.getTrackCenterX(z);
      const cy = this.getTrackY(z);
      const mode = this.getTerrainMode(z);

      const leftGroundY = mode === 'COASTAL' ? -2.0 : mode === 'BRIDGE' ? cy - 16.0 : cy - 0.65;
      const rightGroundY = mode === 'BRIDGE' ? cy - 16.0 : cy - 0.65;

      gPos.push(cx - 320, leftGroundY, z, cx + 320, rightGroundY, z);
      gUvs.push(0, i * 4, 24, i * 4);

      bPos.push(cx - 3.35, cy - 0.05, z, cx + 3.35, cy - 0.05, z);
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
        const prevMode = this.getTerrainMode(midZ - dz);
        const nextMode = this.getTerrainMode(midZ + dz);

        [TRACK_X.UP_MAIN, TRACK_X.DOWN_MAIN].forEach((laneX) => {
          [-0.533, 0.533].forEach((rOff) => {
            const rail = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.15, segLen + 0.16), this.railMat);
            rail.position.set(midX + laneX + rOff, midY + 0.14, midZ);
            rail.rotation.order = 'YXZ';
            rail.rotation.y = yaw;
            rail.rotation.x = pitch;
            group.add(rail);
          });

          const wire = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, segLen + 0.16), this.wireMat);
          wire.position.set(midX + laneX, midY + 5.15, midZ);
          wire.rotation.order = 'YXZ';
          wire.rotation.y = yaw;
          wire.rotation.x = pitch;
          group.add(wire);
        });

        if (segMode === 'COASTAL') {
          const seawall = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.8, segLen + 0.2), this.concreteMat);
          seawall.position.set(midX - 6.4, midY - 1.5, midZ);
          seawall.rotation.order = 'YXZ';
          seawall.rotation.y = yaw;
          seawall.rotation.x = pitch;
          group.add(seawall);
        }

        if (segMode === 'TUNNEL') {
          const tunnelTube = new THREE.Mesh(
            new THREE.CylinderGeometry(6.6, 6.6, segLen + 1.1, 24, 1, true),
            this.tunnelWallMat
          );
          tunnelTube.rotation.order = 'YXZ';
          tunnelTube.rotation.y = yaw;
          tunnelTube.rotation.x = Math.PI / 2 + pitch;
          tunnelTube.position.set(midX, midY + 1.15, midZ);
          group.add(tunnelTube);

          const cosY = Math.cos(yaw);
          const sinY = Math.sin(yaw);

          [-5.1, 5.1].forEach((sideX) => {
            const walkway = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.55, segLen + 0.4), this.darkConcreteMat);
            walkway.position.set(midX + sideX * cosY, midY + 0.28, midZ - sideX * sinY);
            walkway.rotation.order = 'YXZ';
            walkway.rotation.y = yaw;
            walkway.rotation.x = pitch;
            group.add(walkway);

            const cableRack = new THREE.Mesh(this.geoTunnelCable, this.poleMat);
            cableRack.position.set(midX + (sideX * 1.08) * cosY, midY + 2.2, midZ - (sideX * 1.08) * sinY);
            cableRack.rotation.y = yaw;
            group.add(cableRack);
          });

          if (prevMode !== 'TUNNEL' || nextMode !== 'TUNNEL') {
            const portalZ = prevMode !== 'TUNNEL' ? z : zNext;
            const pcx = this.getTrackCenterX(portalZ);
            const pcy = this.getTrackY(portalZ);
            const pyaw = this.getTrackYaw(portalZ);
            const portalGroup = new THREE.Group();
            portalGroup.position.set(pcx, pcy, portalZ);
            portalGroup.rotation.y = pyaw;

            const topWall = new THREE.Mesh(new THREE.BoxGeometry(20.0, 6.5, 2.8), this.tunnelPortalMat);
            topWall.position.set(0, 8.6, 0);
            const leftWing = new THREE.Mesh(new THREE.BoxGeometry(4.2, 12.5, 3.2), this.tunnelPortalMat);
            leftWing.position.set(-7.6, 5.4, 0);
            const rightWing = new THREE.Mesh(new THREE.BoxGeometry(4.2, 12.5, 3.2), this.tunnelPortalMat);
            rightWing.position.set(7.6, 5.4, 0);
            const archFrame = new THREE.Mesh(
              new THREE.TorusGeometry(6.6, 0.65, 8, 24, Math.PI),
              this.concreteMat
            );
            archFrame.position.set(0, 1.15, prevMode !== 'TUNNEL' ? -1.4 : 1.4);

            portalGroup.add(topWall, leftWing, rightWing, archFrame);
            group.add(portalGroup);
          }

          if (i % 2 === 0) {
            [-5.3, 5.3].forEach((lx) => {
              const lamp = new THREE.Mesh(this.geoTunnelLamp, this.tunnelLightMat);
              lamp.position.set(midX + lx * cosY, midY + 3.7, midZ - lx * sinY);
              lamp.rotation.y = yaw;
              group.add(lamp);
            });
          }

          if (i % 3 === 0) {
            const safeLeftX = midX - 195;
            const safeRightX = midX + 205;
            group.add(this.createMountainRidge(safeLeftX, midY - 6, midZ, 125, 92, midZ * 0.01, false));
            group.add(this.createMountainRidge(safeRightX, midY - 6, midZ + 18, 135, 98, midZ * 0.02 + 1.5, false));
          }
        }

        if (segMode === 'BRIDGE') {
          const girderL = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.9, segLen + 0.2), this.bridgeSteelMat);
          girderL.position.set(midX - 4.8, midY + 0.6, midZ);
          girderL.rotation.order = 'YXZ';
          girderL.rotation.y = yaw;
          girderL.rotation.x = pitch;

          const girderR = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.9, segLen + 0.2), this.bridgeSteelMat);
          girderR.position.set(midX + 4.8, midY + 0.6, midZ);
          girderR.rotation.order = 'YXZ';
          girderR.rotation.y = yaw;
          girderR.rotation.x = pitch;

          const topBeam = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.38, 0.48), this.bridgeSteelMat);
          topBeam.position.set(midX, midY + 5.8, midZ);
          topBeam.rotation.y = yaw;
          group.add(girderL, girderR, topBeam);

          if (i % 4 === 0) {
            const pier = new THREE.Mesh(new THREE.BoxGeometry(7.6, 16.5, 2.4), this.concreteMat);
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

    for (let sz = zStart; sz < zEnd; sz += 1.2) {
      const cx = this.getTrackCenterX(sz);
      const cy = this.getTrackY(sz);
      const yaw = this.getTrackYaw(sz);
      [TRACK_X.UP_MAIN, TRACK_X.DOWN_MAIN].forEach((laneX) => {
        const sleeper = new THREE.Mesh(this.geoSleeper, this.sleeperMat);
        sleeper.position.set(cx + laneX, cy + 0.04, sz);
        sleeper.rotation.y = yaw;
        group.add(sleeper);
      });
    }

    for (let pz = zStart; pz < zEnd; pz += 60) {
      const cx = this.getTrackCenterX(pz);
      const cy = this.getTrackY(pz);
      const yaw = this.getTrackYaw(pz);
      const mode = this.getTerrainMode(pz);

      if (mode !== 'TUNNEL' && mode !== 'BRIDGE') {
        const poleGrp = new THREE.Group();
        const postL = new THREE.Mesh(this.geoPolePost, this.poleMat);
        postL.position.set(-4.8, 3.1, 0);
        const postR = new THREE.Mesh(this.geoPolePost, this.poleMat);
        postR.position.set(4.8, 3.1, 0);
        const beam = new THREE.Mesh(this.geoPoleBeam, this.poleMat);
        beam.position.set(0, 5.7, 0);
        poleGrp.add(postL, postR, beam);
        poleGrp.position.set(cx, cy, pz);
        poleGrp.rotation.y = yaw;
        group.add(poleGrp);

        if (pz % 120 === 0 && mode !== 'STATION_ZONE') {
          group.add(this.createMountainRidge(cx + 225, cy - 6, pz + 30, 145, 115, pz * 0.013, true));
          if (mode !== 'COASTAL') {
            group.add(this.createMountainRidge(cx - 235, cy - 6, pz + 50, 155, 125, pz * 0.017 + 2.1, true));
          }
        }

        [-1, 1].forEach((side) => {
          if (mode === 'COASTAL' && side === -1) return;
          const distOut = 24 + Math.abs(Math.sin(pz * 0.13 + side)) * 46;
          const propX = cx + side * distOut;
          const propY = cy - 0.65;

          if (Math.sin(pz * 0.07 + side) > 0.15) {
            const bH = 8 + Math.abs(Math.cos(pz * 0.05)) * 22;
            const bW = 9 + Math.abs(Math.sin(pz * 0.09)) * 10;
            const bldg = new THREE.Mesh(
              new THREE.BoxGeometry(bW, bH, bW),
              new THREE.MeshLambertMaterial({ color: side > 0 ? 0xcbd5e1 : 0x94a3b8 })
            );
            bldg.position.set(propX, propY + bH * 0.5, pz + 12);
            group.add(bldg);
          } else {
            const trunk = new THREE.Mesh(this.geoTrunk, this.trunkMat);
            trunk.position.set(propX, propY + 1.7, pz + 8);
            const crown = new THREE.Mesh(this.geoCrown, this.crownMat);
            crown.position.set(propX, propY + 6.0, pz + 8);
            group.add(trunk, crown);
          }
        });
      }
    }

    return group;
  }

  // ==========================================
  // 駅構造・跨線橋・待避線ポイント・ローカル線分岐
  // ==========================================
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

  createTrackNumberSignTexture(bansenText, isStopTarget) {
    const canvas = document.createElement('canvas');
    canvas.width = 192;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = isStopTarget ? '#1d4ed8' : '#0f172a';
    ctx.fillRect(0, 0, 192, 192);
    ctx.strokeStyle = isStopTarget ? '#facc15' : '#64748b';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, 182, 182);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 64px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(bansenText, 96, 82);
    ctx.fillStyle = isStopTarget ? '#facc15' : '#94a3b8';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(isStopTarget ? '停車番線' : 'ホーム', 96, 148);
    return new THREE.CanvasTexture(canvas);
  }

  buildStation3D(st) {
    const group = new THREE.Group();
    const halfPlat = st.isTerminal ? 88 : 66;
    const platLen = halfPlat * 2;
    const switchLen = 62;

    const platMat = new THREE.MeshLambertMaterial({ color: 0x64748b });
    const platTopMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
    const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const roofMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
    const fenceMat = new THREE.MeshLambertMaterial({ color: 0xcbd5e1 });
    const signalHousingMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
    const signalGreenMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
    const signalYellowMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

    const buildSidingTrack = (targetOffsetX) => {
      const sStart = st.z - halfPlat - switchLen;
      const sEnd = st.z + halfPlat + switchLen;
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

      const sSegs = 32;
      const sDz = (sEnd - sStart) / sSegs;
      const sbPos = [], sbUvs = [], sbIdx = [];

      for (let i = 0; i <= sSegs; i++) {
        const z = sStart + i * sDz;
        const off = getOff(z);
        const cx = this.getTrackCenterX(z) + off;
        const cy = this.getTrackY(z);
        sbPos.push(cx - 1.45, cy - 0.03, z, cx + 1.45, cy - 0.03, z);
        sbUvs.push(0, i * 2, 1, i * 2);

        if (i < sSegs) {
          const z0 = z;
          const z1 = z0 + sDz;
          const x0 = this.getTrackCenterX(z0) + getOff(z0);
          const x1 = this.getTrackCenterX(z1) + getOff(z1);
          const y0 = this.getTrackY(z0);
          const y1 = this.getTrackY(z1);
          const segLen = Math.hypot(x1 - x0, z1 - z0);
          const yaw = Math.atan2(x1 - x0, z1 - z0);

          [-0.533, 0.533].forEach((rOff) => {
            const rail = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.15, segLen + 0.18), this.railMat);
            rail.position.set((x0 + x1) * 0.5 + rOff, (y0 + y1) * 0.5 + 0.14, (z0 + z1) * 0.5);
            rail.rotation.y = yaw;
            group.add(rail);
          });

          const wire = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, segLen + 0.18), this.wireMat);
          wire.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5 + 5.15, (z0 + z1) * 0.5);
          wire.rotation.y = yaw;
          group.add(wire);
        }
      }

      for (let i = 0; i < sSegs; i++) {
        const a = i * 2;
        sbIdx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
      const sbGeo = new THREE.BufferGeometry();
      sbGeo.setAttribute('position', new THREE.Float32BufferAttribute(sbPos, 3));
      sbGeo.setAttribute('uv', new THREE.Float32BufferAttribute(sbUvs, 2));
      sbGeo.setIndex(sbIdx);
      group.add(new THREE.Mesh(sbGeo, this.ballastMat));

      for (let sz = sStart; sz <= sEnd; sz += 1.2) {
        const sx = this.getTrackCenterX(sz) + getOff(sz);
        const sy = this.getTrackY(sz);
        const syaw = this.getTrackYaw(sz);
        const sleeper = new THREE.Mesh(this.geoSleeper, this.sleeperMat);
        sleeper.position.set(sx, sy + 0.04, sz);
        sleeper.rotation.y = syaw;
        group.add(sleeper);
      }

      const swZ = sStart + 4;
      const swX = this.getTrackCenterX(swZ) + TRACK_X.DOWN_MAIN + 1.55;
      const swY = this.getTrackY(swZ);
      const swYaw = this.getTrackYaw(swZ);
      const pointMachine = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.35, 0.95), signalHousingMat);
      pointMachine.position.set(swX, swY + 0.18, swZ);
      pointMachine.rotation.y = swYaw;
      group.add(pointMachine);

      const sigZ = st.z + halfPlat + 4;
      const sigX = this.getTrackCenterX(sigZ) + targetOffsetX + 1.45;
      const sigY = this.getTrackY(sigZ);
      const sigYaw = this.getTrackYaw(sigZ);
      const sigGrp = new THREE.Group();
      sigGrp.position.set(sigX, sigY, sigZ);
      sigGrp.rotation.y = sigYaw;

      const sigPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 4.4, 8), this.poleMat);
      sigPost.position.set(0, 2.2, 0);
      const sigBox = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.05, 0.32), signalHousingMat);
      sigBox.position.set(0, 4.1, 0);
      const lamp = new THREE.Mesh(
        new THREE.CircleGeometry(0.11, 12),
        Math.abs(st.stopOffsetX - targetOffsetX) < 0.2 ? signalGreenMat : signalYellowMat
      );
      lamp.position.set(0, 4.3, -0.17);
      lamp.rotation.y = Math.PI;
      sigGrp.add(sigPost, sigBox, lamp);
      group.add(sigGrp);
    };

    // 番線と線路位置の統一:
    // UP_MAIN (-1.9) | [上り単式ホーム center=-4.5, 右端=-3.38 (線路中心から1.48m)]
    // DOWN_MAIN (+1.9) | [島式1・2番ホーム center=+3.85, 左端=+3.38 (1.48m), 右端=+4.32 (1.48m)] | DOWN_SIDING (+5.8)
    // (主要駅のみ) DOWN_SIDING (+5.8) | [島式3番ホーム center=+8.2, 左端=+7.28 (1.48m), 右端=+9.12 (1.48m)] | DOWN_OUTER (+10.6)
    buildSidingTrack(TRACK_X.DOWN_SIDING);
    if (st.isTerminal) buildSidingTrack(TRACK_X.DOWN_OUTER);

    if (st.isTerminal) {
      const stationBldgMat = new THREE.MeshLambertMaterial({ map: this.stationBldgTex });
      const darkInteriorMat = new THREE.MeshLambertMaterial({ color: 0x0f172a, side: THREE.DoubleSide });
      const ceilingLightMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });

      const bSegs = 24;
      const bTotalLen = platLen + 28;
      const bStartZ = st.z - bTotalLen * 0.5;
      const bDz = bTotalLen / bSegs;

      for (let i = 0; i < bSegs; i++) {
        const z0 = bStartZ + i * bDz;
        const z1 = z0 + bDz;
        const cx0 = this.getTrackCenterX(z0);
        const cx1 = this.getTrackCenterX(z1);
        const cy0 = this.getTrackY(z0);
        const cy1 = this.getTrackY(z1);
        const segLen = Math.hypot(cx1 - cx0, z1 - z0);
        const yaw = Math.atan2(cx1 - cx0, z1 - z0);
        const segGrp = new THREE.Group();
        segGrp.position.set((cx0 + cx1) * 0.5 + 2.5, (cy0 + cy1) * 0.5, (z0 + z1) * 0.5);
        segGrp.rotation.y = yaw;

        // 高架スラブはレール底面(y=0)より確実に下(上端 y=-0.12)に配置し、線路へのめり込みを完全防止
        const viaductSlab = new THREE.Mesh(new THREE.BoxGeometry(38, 1.8, segLen + 0.6), this.concreteMat);
        viaductSlab.position.set(-0.5, -1.02, 0);
        const upperTower = new THREE.Mesh(new THREE.BoxGeometry(46, 34, segLen + 0.8), stationBldgMat);
        upperTower.position.set(0, 24.5, 0);
        const leftWall = new THREE.Mesh(new THREE.BoxGeometry(8, 12, segLen + 0.8), stationBldgMat);
        leftWall.position.set(-20, 4.5, 0);
        const rightWall = new THREE.Mesh(new THREE.BoxGeometry(10, 12, segLen + 0.8), stationBldgMat);
        rightWall.position.set(20, 4.5, 0);
        const concourseCeiling = new THREE.Mesh(new THREE.BoxGeometry(36, 1.2, segLen + 0.8), darkInteriorMat);
        concourseCeiling.position.set(0, 7.2, 0);

        segGrp.add(viaductSlab, upperTower, leftWall, rightWall, concourseCeiling);

        [-4.2, 3.8, 9.5].forEach((lx) => {
          const lightBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, segLen * 0.72), ceilingLightMat);
          lightBar.position.set(lx, 6.52, 0);
          segGrp.add(lightBar);
        });

        if (i === 0 || i === bSegs - 1) {
          const portalZ = i === 0 ? -segLen * 0.5 : segLen * 0.5;
          const headerBeam = new THREE.Mesh(new THREE.BoxGeometry(38, 2.4, 2.2), stationBldgMat);
          headerBeam.position.set(0, 7.6, portalZ);
          segGrp.add(headerBeam);
        }

        group.add(segGrp);
      }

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
    } else {
      const bridgeZ = st.z - 8;
      const bcx = this.getTrackCenterX(bridgeZ);
      const bcy = this.getTrackY(bridgeZ);
      const byaw = this.getTrackYaw(bridgeZ);
      const overpassGrp = new THREE.Group();
      overpassGrp.position.set(bcx, bcy, bridgeZ);
      overpassGrp.rotation.y = byaw;

      const bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(13.8, 2.5, 4.2), this.concreteMat);
      bridgeDeck.position.set(-0.4, 6.1, 0);
      const bridgeWin = new THREE.Mesh(new THREE.BoxGeometry(13.9, 1.1, 3.2), new THREE.MeshBasicMaterial({ color: 0xbae6fd }));
      bridgeWin.position.set(-0.4, 6.2, 0);
      const bridgeRoof = new THREE.Mesh(new THREE.BoxGeometry(14.4, 0.35, 4.6), roofMat);
      bridgeRoof.position.set(-0.4, 7.45, 0);

      const stairRight = new THREE.Mesh(new THREE.BoxGeometry(2.0, 4.8, 5.2), this.concreteMat);
      stairRight.position.set(3.85, 3.2, 2.4);
      stairRight.rotation.x = 0.42;

      const stairLeft = new THREE.Mesh(new THREE.BoxGeometry(2.0, 4.8, 5.2), this.concreteMat);
      stairLeft.position.set(-4.65, 3.2, 2.4);
      stairLeft.rotation.x = 0.42;

      const stationHouse = new THREE.Mesh(new THREE.BoxGeometry(6.5, 5.2, 16.0), this.concreteMat);
      stationHouse.position.set(8.6, 2.6, 0);
      const houseRoof = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.5, 17.0), roofMat);
      houseRoof.position.set(8.6, 5.4, 0);

      overpassGrp.add(bridgeDeck, bridgeWin, bridgeRoof, stairRight, stairLeft, stationHouse, houseRoof);
      group.add(overpassGrp);
    }

    const buildFormattedPlatform = (platOffX, platW, hasBothEdges, hasBackFence) => {
      const segs = 32;
      const dz = platLen / segs;
      for (let i = 0; i < segs; i++) {
        const z0 = st.z - halfPlat + i * dz;
        const z1 = z0 + dz;
        const x0 = this.getTrackCenterX(z0) + platOffX;
        const x1 = this.getTrackCenterX(z1) + platOffX;
        const y0 = this.getTrackY(z0);
        const y1 = this.getTrackY(z1);
        const segLen = Math.hypot(x1 - x0, z1 - z0);
        const yaw = Math.atan2(x1 - x0, z1 - z0);
        const segGrp = new THREE.Group();
        segGrp.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5, (z0 + z1) * 0.5);
        segGrp.rotation.y = yaw;

        const bodySeg = new THREE.Mesh(new THREE.BoxGeometry(platW - 0.16, 1.05, segLen + 0.6), platMat);
        bodySeg.position.set(0, 0.48, 0);

        const topDeck = new THREE.Mesh(new THREE.BoxGeometry(platW + 0.14, 0.12, segLen + 0.6), platTopMat);
        topDeck.position.set(0, 1.06, 0);
        segGrp.add(bodySeg, topDeck);

        const edgeSides = hasBothEdges ? [-1, 1] : [1];
        edgeSides.forEach((edgeSide) => {
          const yLine = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, segLen + 0.6), yellowLineMat);
          yLine.position.set(edgeSide * (platW * 0.5 - 0.28), 1.13, 0);
          segGrp.add(yLine);
        });

        if (hasBackFence) {
          const backFence = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.15, segLen + 0.6), fenceMat);
          backFence.position.set(-(platW * 0.5 - 0.08), 1.68, 0);
          segGrp.add(backFence);
        }

        if (!st.isTerminal && i >= 5 && i <= segs - 6) {
          const roof = new THREE.Mesh(new THREE.BoxGeometry(platW + 0.7, 0.20, segLen + 0.6), roofMat);
          roof.position.set(0, 4.35, 0);
          segGrp.add(roof);
        }
        if (i % 5 === 2) {
          const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 4.7, 8), roofMat);
          pillar.position.set(0, 3.4, 0);
          segGrp.add(pillar);
        }

        group.add(segGrp);
      }

      [-1, 1].forEach((endDir) => {
        const endZ = st.z + endDir * (halfPlat + 1.5);
        const ecx = this.getTrackCenterX(endZ) + platOffX;
        const ecy = this.getTrackY(endZ);
        const eyaw = this.getTrackYaw(endZ);
        const slope = new THREE.Mesh(new THREE.BoxGeometry(platW, 0.65, 3.0), platTopMat);
        slope.position.set(ecx, ecy + 0.35, endZ);
        slope.rotation.order = 'YXZ';
        slope.rotation.y = eyaw;
        slope.rotation.x = endDir * 0.25;
        group.add(slope);
      });
    };

    // 2番線(DOWN_MAIN x=1.9) と 1番線(DOWN_SIDING x=5.8) の間の島式ホーム:
    // 中心 x = 3.85, 幅 = 0.94 (topDeck幅 1.08 -> 左端 3.31, 右端 4.39 -> 各線路中心から1.41m〜1.49mで車両と隙間なく整列)
    // ※線路間隔を広げる代わりに、ホーム端を車両限界(±1.46m)にぴったり合わせた建築限界準拠寸法にする
    buildFormattedPlatform(3.85, 0.92, true, false);
    // 上り本線(UP_MAIN x=-1.9) 左側の単式ホーム: 中心 x = -4.55, 幅 = 2.34 (topDeck右端 = -4.55 + 1.24 = -3.31 -> 線路中心-1.9から1.41m)
    buildFormattedPlatform(-4.55, 2.34, false, true);
    if (st.isTerminal) {
      // 1番線(x=5.8) と 3番線(x=10.6) の間の島式ホーム: 中心 x = 8.20, 幅 = 1.84 (topDeck幅 1.98 -> 左端 7.21, 右端 9.19 -> 各線路中心から1.41m)
      buildFormattedPlatform(8.20, 1.84, true, false);
    }

    const addBansenAndStopMarkers = (zBoard, xOff, label, isTarget) => {
      const bTex = this.createTrackNumberSignTexture(label, isTarget);
      const bSign = new THREE.Mesh(
        new THREE.PlaneGeometry(0.95, 0.95),
        new THREE.MeshBasicMaterial({ map: bTex, side: THREE.DoubleSide })
      );
      bSign.position.set(this.getTrackCenterX(zBoard) + xOff, this.getTrackY(zBoard) + 3.55, zBoard);
      bSign.rotation.y = this.getTrackYaw(zBoard) + Math.PI;
      group.add(bSign);
    };

    // 島式ホーム(x=3.85)上: 左側(x=3.35)が2番線(DOWN_MAIN)、右側(x=4.35)が1番線(DOWN_SIDING)
    addBansenAndStopMarkers(st.z - 28, 3.32, '2番', st.assignedBansen === '2番線');
    addBansenAndStopMarkers(st.z - 28, 4.38, '1番', st.assignedBansen === '1番線');
    if (st.isTerminal) {
      addBansenAndStopMarkers(st.z - 28, 8.75, '3番', st.assignedBansen === '3番線');
    }

    const stopSignCanvas = document.createElement('canvas');
    stopSignCanvas.width = 128;
    stopSignCanvas.height = 128;
    const stCtx = stopSignCanvas.getContext('2d');
    stCtx.fillStyle = '#0f172a';
    stCtx.fillRect(0, 0, 128, 128);
    stCtx.fillStyle = '#facc15';
    stCtx.beginPath();
    stCtx.moveTo(64, 8);
    stCtx.lineTo(120, 64);
    stCtx.lineTo(64, 120);
    stCtx.lineTo(8, 64);
    stCtx.closePath();
    stCtx.fill();
    stCtx.fillStyle = '#0f172a';
    stCtx.font = 'bold 46px sans-serif';
    stCtx.textAlign = 'center';
    stCtx.textBaseline = 'middle';
    stCtx.fillText('停', 64, 66);

    const stopTargetMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.75, 0.75),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(stopSignCanvas), side: THREE.DoubleSide })
    );
    const stopX = this.getTrackCenterX(st.z) + st.stopOffsetX + (st.stopOffsetX > 3 ? -1.3 : 1.3);
    stopTargetMesh.position.set(stopX, this.getTrackY(st.z) + 2.1, st.z);
    stopTargetMesh.rotation.y = this.getTrackYaw(st.z) + Math.PI;
    group.add(stopTargetMesh);

    const createStationSignBoard = (zPos, xOff, rotOffset) => {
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

      const signBoard = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6, 1.0),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sCanvas), side: THREE.DoubleSide })
      );
      signBoard.position.set(this.getTrackCenterX(zPos) + xOff, this.getTrackY(zPos) + 3.2, zPos);
      signBoard.rotation.y = this.getTrackYaw(zPos) + rotOffset;
      group.add(signBoard);
    };

    createStationSignBoard(st.z + 18, 3.85, Math.PI);
    createStationSignBoard(st.z - 18, -4.65, 0);

    const depTex = this.createDepartureBoardTexture(st);
    const depBoard = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.9, 0.22),
      new THREE.MeshBasicMaterial({ map: depTex })
    );
    const dzBoard = st.z - 14;
    depBoard.position.set(this.getTrackCenterX(dzBoard) + 3.85, this.getTrackY(dzBoard) + 3.65, dzBoard);
    depBoard.rotation.y = this.getTrackYaw(dzBoard) + Math.PI;
    group.add(depBoard);

    if (st.hasOvertakeTrain) {
      const overtakeSeries = Math.random() > 0.5 ? '813' : '811';
      const overtakeTrain = this.createDetailedTrain(overtakeSeries, 3, true);
      this.placeArticulatedTrainOnTrack(overtakeTrain, st.z + 24, TRACK_X.DOWN_SIDING, true);
      group.add(overtakeTrain.root);
    }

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
      const bSegs = 36;
      const bLen = 240;
      const bStartZ = st.z + (halfPlat - 8);
      const startOff = branchInfo.dir > 0 ? TRACK_X.DOWN_SIDING : TRACK_X.UP_MAIN;
      const branchRailMat = new THREE.MeshStandardMaterial({ color: 0xb4b8c0, metalness: 0.85, roughness: 0.22 });
      const branchBallastMat = new THREE.MeshBasicMaterial({ map: this.ballastTex, color: 0x9aa0a6, side: THREE.DoubleSide });

      const getBranchOff = (t) => startOff + branchInfo.dir * (Math.pow(t, 1.75) * 58.0);

      const bPos = [], bUvs = [], bIdx = [];
      for (let i = 0; i <= bSegs; i++) {
        const t = i / bSegs;
        const bz = bStartZ + t * bLen;
        const bcx = this.getTrackCenterX(bz);
        const bcy = this.getTrackY(bz);
        const centerX = bcx + getBranchOff(t);

        bPos.push(centerX - 2.1, bcy + 0.04, bz, centerX + 2.1, bcy + 0.04, bz);
        bUvs.push(0, t * 48, 1, t * 48);

        if (i < bSegs) {
          const tNext = (i + 1) / bSegs;
          const zNext = bStartZ + tNext * bLen;
          const nextX = this.getTrackCenterX(zNext) + getBranchOff(tNext);
          const nextY = this.getTrackY(zNext);
          const segLen = Math.hypot(nextX - centerX, zNext - bz);
          const yaw = Math.atan2(nextX - centerX, zNext - bz);

          [-0.533, 0.533].forEach((rOff) => {
            const rail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.15, segLen + 0.16), branchRailMat);
            rail.position.set((centerX + nextX) * 0.5 + rOff, (bcy + nextY) * 0.5 + 0.20, (bz + zNext) * 0.5);
            rail.rotation.y = yaw;
            group.add(rail);
          });

          const wire = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, segLen + 0.16), this.wireMat);
          wire.position.set((centerX + nextX) * 0.5, (bcy + nextY) * 0.5 + 5.15, (bz + zNext) * 0.5);
          wire.rotation.y = yaw;
          group.add(wire);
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

      for (let k = 0; k <= 160; k++) {
        const t = k / 160;
        const bz = bStartZ + t * bLen;
        const bx = this.getTrackCenterX(bz) + getBranchOff(t);
        const by = this.getTrackY(bz);
        const byaw = this.getTrackYaw(bz) + branchInfo.dir * t * 0.35;
        const sleeper = new THREE.Mesh(this.geoSleeper, this.sleeperMat);
        sleeper.position.set(bx, by + 0.08, bz);
        sleeper.rotation.y = byaw;
        group.add(sleeper);

        if (k % 32 === 16) {
          const singlePole = new THREE.Mesh(this.geoPolePost, this.poleMat);
          singlePole.position.set(bx + branchInfo.dir * 2.2, by + 3.1, bz);
          group.add(singlePole);
        }
      }

      const signZ = bStartZ + 18;
      const scx = this.getTrackCenterX(signZ) + startOff + branchInfo.dir * 4.8;
      const scy = this.getTrackY(signZ);
      const bCanvas = document.createElement('canvas');
      bCanvas.width = 340;
      bCanvas.height = 104;
      const bCtx = bCanvas.getContext('2d');
      bCtx.fillStyle = '#0f172a';
      bCtx.fillRect(0, 0, 340, 104);
      bCtx.strokeStyle = '#38bdf8';
      bCtx.lineWidth = 4;
      bCtx.strokeRect(2, 2, 336, 100);
      bCtx.fillStyle = '#38bdf8';
      bCtx.font = 'bold 18px sans-serif';
      bCtx.textAlign = 'center';
      bCtx.fillText(branchInfo.dir > 0 ? '◀ LEFT BRANCH' : 'RIGHT BRANCH ▶', 170, 34);
      bCtx.fillStyle = '#ffffff';
      bCtx.font = 'bold 21px "Hiragino Kaku Gothic ProN", sans-serif';
      bCtx.fillText(branchInfo.label, 170, 72);

      const bBoard = new THREE.Mesh(
        new THREE.PlaneGeometry(3.2, 1.05),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bCanvas), side: THREE.DoubleSide })
      );
      bBoard.position.set(scx, scy + 2.7, signZ);
      bBoard.rotation.y = this.getTrackYaw(signZ) + Math.PI;
      group.add(bBoard);
    }

    this.scene.add(group);
    return group;
  }

  // ==========================================
  // 極限ディテール対向車両・物理・操作
  // ==========================================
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

  createFrontRollSignTexture(series) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#05080f';
    ctx.fillRect(0, 0, 256, 64);
    const labelMap = {
      '883': { type: '特急', color: '#dc2626', dest: 'SONIC 博多' },
      '885': { type: '特急', color: '#2563eb', dest: 'SONIC 大分' },
      '787': { type: '特急', color: '#b91c1c', dest: 'にちりん' },
      '811': { type: '普通', color: '#1d4ed8', dest: '門司港' },
      '813': { type: '快速', color: '#ea580c', dest: '久留米' }
    };
    const info = labelMap[series] || labelMap['813'];
    ctx.fillStyle = info.color;
    ctx.fillRect(10, 10, 76, 44);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(info.type, 48, 40);
    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(info.dest, 98, 42);
    return new THREE.CanvasTexture(canvas);
  }

  createDetailedTrain(series, numCars, isDownward) {
    const root = new THREE.Group();
    const cars = [];
    const carPitch = 20.6;

    const palettes = {
      '883': { body: 0x1d4ed8, roof: 0x1e3a8a, stripe: 0xfacc15, frontMask: 0x0f172a, skirt: 0x1e293b, dest: 'ソニック 大分' },
      '885': { body: 0xf8fafc, roof: 0xe2e8f0, stripe: 0x2563eb, frontMask: 0x0f172a, skirt: 0x334155, dest: 'ソニック 博多' },
      '787': { body: 0x334155, roof: 0x1e293b, stripe: 0x94a3b8, frontMask: 0x090d16, skirt: 0x0f172a, dest: 'にちりん 宮崎' },
      '811': { body: 0xe2e8f0, roof: 0x94a3b8, stripe: 0x1d4ed8, frontMask: 0x1e3a8a, skirt: 0x334155, dest: '普通 門司港' },
      '813': { body: 0xcbd5e1, roof: 0x64748b, stripe: 0xdc2626, frontMask: 0xb91c1c, skirt: 0x1e293b, dest: '快速 久留米' }
    };
    const pal = palettes[series] || palettes['813'];

    const bodyMat = new THREE.MeshStandardMaterial({
      color: pal.body,
      metalness: (series === '883' || series === '787') ? 0.65 : 0.38,
      roughness: series === '885' ? 0.16 : 0.26
    });
    const roofMat = new THREE.MeshStandardMaterial({ color: pal.roof, metalness: 0.42, roughness: 0.44 });
    const stripeMat = new THREE.MeshBasicMaterial({ color: pal.stripe });
    const maskMat = new THREE.MeshStandardMaterial({ color: pal.frontMask, metalness: 0.55, roughness: 0.22 });
    const skirtMat = new THREE.MeshStandardMaterial({ color: pal.skirt, metalness: 0.55, roughness: 0.4 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.88, roughness: 0.10 });
    const interiorLitMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const seatBackMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.72, roughness: 0.28 });
    const bogieMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.62, roughness: 0.48 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.20 });
    const acUnitMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.45, roughness: 0.38 });
    const headLightMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
    const tailLightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const gangwayMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });

    const sideLedMat = new THREE.MeshBasicMaterial({ map: this.createSideLedTexture(series, pal.dest) });
    const frontSignMat = new THREE.MeshBasicMaterial({ map: this.createFrontRollSignTexture(series) });

    for (let i = 0; i < numCars; i++) {
      const carGroup = new THREE.Group();
      const isHead = (i === 0);
      const isTail = (i === numCars - 1);
      const bodyLen = (isHead || isTail) ? 18.6 : 19.6;
      const bodyZOff = isHead ? 0.5 : isTail ? -0.5 : 0;

      const body = new THREE.Mesh(new THREE.BoxGeometry(2.92, 3.12, bodyLen), bodyMat);
      body.position.set(0, 2.08, bodyZOff);

      const roof = new THREE.Mesh(
        new THREE.CylinderGeometry(1.42, 1.46, bodyLen, 14, 1, false, -Math.PI * 0.5, Math.PI),
        roofMat
      );
      roof.rotation.z = Math.PI * 0.5;
      roof.rotation.y = Math.PI * 0.5;
      roof.position.set(0, 3.58, bodyZOff);
      carGroup.add(body, roof);

      const rainGutter = new THREE.Mesh(new THREE.BoxGeometry(2.98, 0.08, bodyLen + 0.04), frameMat);
      rainGutter.position.set(0, 3.56, bodyZOff);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.26, bodyLen + 0.02), stripeMat);
      stripe.position.set(0, 1.48, bodyZOff);
      carGroup.add(rainGutter, stripe);

      if (series === '883' || series === '813' || series === '885') {
        const upperStripe = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.12, bodyLen + 0.02), stripeMat);
        upperStripe.position.set(0, 3.36, bodyZOff);
        carGroup.add(upperStripe);
      }

      const winBack = new THREE.Mesh(new THREE.BoxGeometry(2.93, 0.86, bodyLen - 1.4), interiorLitMat);
      winBack.position.set(0, 2.52, bodyZOff);
      const winBand = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.88, bodyLen - 1.4), glassMat);
      winBand.position.set(0, 2.52, bodyZOff);
      carGroup.add(winBack, winBand);

      const numPillars = 9;
      for (let p = 0; p <= numPillars; p++) {
        const pz = bodyZOff - (bodyLen - 2.0) * 0.5 + (p / numPillars) * (bodyLen - 2.0);
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.98, 0.92, 0.16), bodyMat);
        pillar.position.set(0, 2.52, pz);
        carGroup.add(pillar);

        if (p < numPillars) {
          const seatSil = new THREE.Mesh(new THREE.BoxGeometry(2.94, 0.42, 0.24), seatBackMat);
          seatSil.position.set(0, 2.30, pz + 0.6);
          carGroup.add(seatSil);
        }
      }

      const doorZPositions = (series === '883' || series === '885' || series === '787')
        ? [-6.8, 6.8]
        : [-6.4, 0, 6.4];
      doorZPositions.forEach((dz) => {
        [-1, 1].forEach((side) => {
          const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.98, 1.22), frameMat);
          doorFrame.position.set(side * 1.465, 1.92, bodyZOff + dz);
          const doorCenterSeal = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.96, 0.04), bogieMat);
          doorCenterSeal.position.set(side * 1.472, 1.92, bodyZOff + dz);
          const doorWin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.80, 0.76), glassMat);
          doorWin.position.set(side * 1.47, 2.42, bodyZOff + dz);
          const step = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.06, 1.24), wheelMat);
          step.position.set(side * 1.48, 0.94, bodyZOff + dz);
          carGroup.add(doorFrame, doorCenterSeal, doorWin, step);
        });
      });

      [-1, 1].forEach((side) => {
        const ledPanel = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.25), sideLedMat);
        ledPanel.position.set(side * 1.475, 2.98, bodyZOff + 3.2);
        ledPanel.rotation.y = side > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        carGroup.add(ledPanel);
      });

      [-4.6, 4.6].forEach((acz) => {
        const acBox = new THREE.Mesh(new THREE.BoxGeometry(1.80, 0.42, 3.6), acUnitMat);
        acBox.position.set(0, 3.92, bodyZOff + acz);
        const acFanGrille = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.45, 2.8), frameMat);
        acFanGrille.position.set(0, 3.92, bodyZOff + acz);
        carGroup.add(acBox, acFanGrille);
      });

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
        const shoe = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.06, 0.18), wheelMat);
        shoe.position.set(0, 1.32, -0.35);

        pantaGrp.add(baseFrame, lowerArm, upperArm, shoe);
        carGroup.add(pantaGrp);
      }

      [-3.4, 0, 3.4].forEach((uz, idx) => {
        const eqBox = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.62, idx === 1 ? 3.2 : 2.2), bogieMat);
        eqBox.position.set(0, 0.72, bodyZOff + uz);
        carGroup.add(eqBox);
      });

      [-6.8, 6.8].forEach((bz) => {
        const bogieFrame = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.34, 2.4), bogieMat);
        bogieFrame.position.set(0, 0.48, bodyZOff + bz);
        carGroup.add(bogieFrame);

        [-0.95, 0.95].forEach((axOff) => {
          [-0.86, 0.86].forEach((axBoxX) => {
            const axleBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.28), frameMat);
            axleBox.position.set(axBoxX, 0.44, bodyZOff + bz + axOff);
            carGroup.add(axleBox);
          });
          [-0.533, 0.533].forEach((wx) => {
            const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 14), wheelMat);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(wx, 0.42, bodyZOff + bz + axOff);
            carGroup.add(wheel);
          });
        });
      });

      if (!isTail) {
        const gangway = new THREE.Mesh(new THREE.BoxGeometry(1.65, 2.45, 1.1), gangwayMat);
        gangway.position.set(0, 2.05, 10.1);
        carGroup.add(gangway);
      }

      if (isHead || isTail) {
        const endGroup = new THREE.Group();
        if (isTail && !isHead) endGroup.rotation.y = Math.PI;

        const isStreamlined = (series === '883' || series === '885' || series === '787');
        const noseLen = isStreamlined ? 2.05 : 1.05;

        const noseLower = new THREE.Mesh(new THREE.BoxGeometry(2.88, 1.38, noseLen), bodyMat);
        noseLower.position.set(0, 1.38, -8.8 - noseLen * 0.45);
        endGroup.add(noseLower);

        const noseUpper = new THREE.Mesh(new THREE.BoxGeometry(2.82, 1.78, noseLen * 0.85), maskMat);
        noseUpper.position.set(0, 2.75, -8.8 - noseLen * 0.32);
        noseUpper.rotation.x = isStreamlined ? 0.30 : 0.08;
        endGroup.add(noseUpper);

        const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.60, 1.16, 0.14), glassMat);
        windshield.position.set(0, 2.78, -8.8 - noseLen * 0.74);
        windshield.rotation.x = isStreamlined ? 0.34 : 0.10;
        endGroup.add(windshield);

        [-0.65, 0.65].forEach((wx) => {
          const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.64, 0.05), frameMat);
          wiper.position.set(wx, 2.55, -8.8 - noseLen * 0.80);
          wiper.rotation.z = 0.25;
          endGroup.add(wiper);
        });

        [-1, 1].forEach((side) => {
          const cabDoor = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.85, 0.68), frameMat);
          cabDoor.position.set(side * 1.465, 1.95, -8.5);
          endGroup.add(cabDoor);
        });

        if (series === '883') {
          const sonicV = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.28, noseLen * 0.94), stripeMat);
          sonicV.position.set(0, 1.98, -8.8 - noseLen * 0.48);
          endGroup.add(sonicV);
        } else if (series === '885') {
          const blueArc = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.22, noseLen * 0.94), stripeMat);
          blueArc.position.set(0, 1.85, -8.8 - noseLen * 0.48);
          endGroup.add(blueArc);
        } else if (series === '811' || series === '813') {
          const gangDoor = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.72, 0.08), frameMat);
          gangDoor.position.set(0, 2.15, -8.8 - noseLen * 0.88);
          const frontLed = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.28), frontSignMat);
          frontLed.position.set(0, 3.36, -8.8 - noseLen * 0.78);
          frontLed.rotation.y = Math.PI;
          endGroup.add(gangDoor, frontLed);
        }

        const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.80, 0.60, 0.68), skirtMat);
        skirt.position.set(0, 0.54, -8.8 - noseLen * 0.72);
        const coupler = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.30, 0.78), frameMat);
        coupler.position.set(0, 0.86, -8.8 - noseLen * 0.92);
        endGroup.add(skirt, coupler);

        const activeLightMat = isHead ? headLightMat : tailLightMat;
        [-0.96, 0.96].forEach((lx) => {
          const outerLamp = new THREE.Mesh(new THREE.CircleGeometry(0.18, 14), activeLightMat);
          outerLamp.position.set(lx, 1.38, -8.8 - noseLen * 0.96);
          outerLamp.rotation.y = Math.PI;

          const innerLamp = new THREE.Mesh(new THREE.CircleGeometry(0.14, 12), activeLightMat);
          innerLamp.position.set(lx * 0.72, 1.38, -8.8 - noseLen * 0.96);
          innerLamp.rotation.y = Math.PI;
          endGroup.add(outerLamp, innerLamp);
        });

        if (isHead) {
          const upperBeam = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.15, 0.1), headLightMat);
          upperBeam.position.set(0, 3.50, -8.8 - noseLen * 0.56);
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
    if (this.distance + 860 > this.nextOncomingSpawn) {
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
      const spawnZ = this.distance + 920;
      this.scene.add(trainObj.root);
      this.oncomingTrains.push({ z: spawnZ, speedMs: speedKmh / 3.6, speedKmh, numCars, trainObj });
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

      if (tr.z + 130 < this.distance - 140) {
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
      if (this.stations[i].z >= this.distance - 15) return this.stations[i];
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
    const targetRoll = THREE.MathUtils.clamp(curv * this.speedMs * this.speedMs * 0.045, -0.075, 0.075);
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
      if (!this.doorsOpen && this.lastStoppedStationSeq !== nextSt.seq) {
        this.statusType = 'good';
        this.statusMessage = `${nextSt.name}駅 ${nextSt.assignedBansen} 停止位置よし！[D]でドア開`;
      }
    } else if (!this.doorsOpen) {
      if (inTerminalAtsZone && this.speedKmh > 65) {
        this.statusType = 'warn';
        this.statusMessage = `【ATS制限 65km/h】${nextSt.name}駅 進入制限超過！減速してください`;
      } else if (inTerminalAtsZone) {
        this.statusType = 'normal';
        this.statusMessage = `【ATS作動中・制限 65km/h】${nextSt.name}駅 ${nextSt.assignedBansen} 停車`;
      } else if (this.speedKmh > 130) {
        this.statusType = 'warn';
        this.statusMessage = '速度超過注意！ブレーキで減速してください';
      } else if (!isTargetStop && distToStop > 0 && distToStop < 480) {
        this.statusType = 'normal';
        this.statusMessage = nextSt.hasOvertakeTrain
          ? `${nextSt.name}駅 本線高速通過（1番線停車中の普通列車を追い抜き）`
          : `${nextSt.name}駅 本線高速通過（2番線）`;
      } else if (isTargetStop && distToStop > 0 && distToStop < 600) {
        this.statusType = 'normal';
        this.statusMessage = nextSt.isTerminal
          ? `まもなく主要駅 ${nextSt.name}（高架駅ビル進入・${nextSt.assignedBansen}停車）`
          : `まもなく ${nextSt.name}駅（ポイント分岐・${nextSt.assignedBansen}停車）`;
      } else {
        this.statusType = 'normal';
        this.statusMessage = `[↑/S]加速 [↓/W]ブレーキ [N]惰行 [D]ドア [E]種別切替 [C]視点`;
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

    if (this.skyDome) this.skyDome.position.copy(this.camera.position);

    if (this.seaPlane) {
      this.seaPlane.position.x = cx;
      this.seaPlane.position.z = this.distance;
      if (this.seaTex) {
        this.seaTex.offset.x = cx * 0.015;
        this.seaTex.offset.y = -this.distance * 0.015;
      }
    }

    this.meterFrameCounter = (this.meterFrameCounter + 1) % 2;
    if (this.meterFrameCounter === 0) {
      this.updateCabMeterTexture();
    }
  }

  updateHudControls() {
    const handle = document.getElementById('mascon-handle');
    if (handle) {
      // notch: -8 (EB, top 0%) to +5 (P5, bottom 100%)
      const ratio = (5 - this.notch) / 13;
      const pct = THREE.MathUtils.clamp(ratio * 84 + 4, 4, 88);
      handle.style.top = `${pct}%`;
    }

    document.querySelectorAll('.notch-item').forEach((el) => {
      const targetN = Number(el.getAttribute('data-n'));
      const isMatch =
        targetN === this.notch ||
        (targetN === -4 && this.notch < 0 && this.notch > -8) ||
        (targetN === 3 && this.notch > 0 && this.notch < 5);
      el.classList.toggle('active-n', isMatch);
    });

    const btnExp = document.getElementById('btn-express');
    const btnLoc = document.getElementById('btn-local');
    if (btnExp && btnLoc) {
      btnExp.classList.toggle('active-exp', this.trainType === 'express');
      btnLoc.classList.toggle('active-loc', this.trainType === 'local');
    }

    const btnDoor = document.getElementById('btn-door');
    if (btnDoor) {
      btnDoor.textContent = this.doorsOpen ? 'ドア閉 [D]' : 'ドア開 [D]';
      btnDoor.classList.toggle('open', this.doorsOpen);
    }
  }

  setNotch(n) {
    this.soundEngine.init();
    const clamped = THREE.MathUtils.clamp(n, -8, 5);
    if (this.doorsOpen && clamped > 0) return;
    this.notch = clamped;
    this.updateCabMeterTexture();
    this.updateHudControls();
  }

  toggleDoors() {
    this.soundEngine.init();
    if (this.speedKmh > 0.5) return;
    this.doorsOpen = !this.doorsOpen;
    this.soundEngine.playDoorChime(this.doorsOpen);

    const nextSt = this.getNextStation();
    if (this.doorsOpen) {
      if (nextSt && Math.abs(nextSt.z - this.distance) <= 15 && this.lastStoppedStationSeq !== nextSt.seq) {
        this.lastStoppedStationSeq = nextSt.seq;
        this.stoppedCount++;
      }
      this.statusType = 'good';
      this.statusMessage = nextSt ? `${nextSt.name}駅 ${nextSt.assignedBansen} ドア開扉中（一点チャイム）` : 'ドア開扉中';
    } else {
      this.statusType = 'normal';
      this.statusMessage = '戸閉完了！[↑/S]でP力行可能（出発進行）';
    }
    this.updateCabMeterTexture();
    this.updateHudControls();
  }

  setTrainType(type) {
    this.trainType = type;
    this.updateCabMeterTexture();
    this.updateHudControls();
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
    this.updateCabMeterTexture();
    this.updateHudControls();
  }

  setupEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('pointerdown', () => this.soundEngine.init(), { once: true });

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let startNotch = 0;
    let startYaw = 0;

    this.renderer.domElement.addEventListener('pointerdown', (e) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startNotch = this.notch;
      startYaw = this.headYaw;
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dy) > Math.abs(dx)) {
        const deltaNotch = Math.round(dy / 22);
        this.setNotch(startNotch + deltaNotch);
      } else {
        this.headYaw = THREE.MathUtils.clamp(startYaw - dx * 0.002, -0.45, 0.45);
      }
    });

    window.addEventListener('pointerup', () => { isDragging = false; });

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
        case ' ':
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
        case 'e':
          this.setTrainType(this.trainType === 'express' ? 'local' : 'express');
          break;
        case 'b':
          this.quickPassBoost();
          break;
      }
    });
  }

  animate(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    this.ensureTrackChunks();
    this.updatePhysics(dt);
    this.updateTrafficTrains(dt);
    this.updateCamera();

    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(this.animate);
  }
}

let sim;
function startSimulator() {
  if (typeof THREE === 'undefined') return;
  if (!sim) sim = new KyushuRailwaySim();
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', startSimulator);
} else {
  startSimulator();
}
