document.documentElement.classList.add('js');

const motionQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
let siteMotionPaused=localStorage.getItem('tengze-motion-paused')==='true';
document.documentElement.classList.toggle('motion-paused',siteMotionPaused);

const copy={
  zh:{
    brand:'藤则',intro:'简介',works:'代表作',publications:'发表',exhibitions:'展览',contact:'联络',
    role:'青年诗人，艺术家',enterAction:'探索藤则诗世界',aboutLabel:'简介',worksSub:'诗歌作品',
    publicationHistory:'发表履历',publicationHistorySub:'诗集、期刊与选本',
    exhibitionsSub:'展览记录',contactSub:'电子邮箱与社交媒体',
    bio1:'藤则，青年诗人，艺术家。2007年出生于杭州，现居札幌。',
    bio2:'系华语青年诗歌社群“裴安诗社”创办人之一。长期从事现代诗的编辑、审稿和策展。',
    bio3:'诗歌作品曾在西安诗歌Vitamin Poem维他命诗、保定偏爱书店“液体诗歌展”等社群和活动参与展览。',
    bio4:'著有诗集《午夜1點：枕頭裏的夢》。',
    bio5:'我希望通过在文本中进行实验和模拟，构建一个不属于现实却又和现实相互重叠的世界。同时我也热衷于进行现代诗的推广和国际化活动，例如曾受邀参加“诗歌24小时”、策划东京“深水炸弹”诗歌展等活动。',
    mainland:'中国大陆',hongkong:'中国香港',usa:'美国',canada:'加拿大',japan:'日本',book:'诗集',
    contactLead:'欢迎就诗歌创作、编辑、策展与合作进行联络。',wechat:'公众号',instagram:'Instagram',
    sourceBook:'—— 选自《午夜1點：枕頭裏的夢》',sourceFestival:'—— 收录于 WILDsound Writing Festival',
    thornTitle:'荆棘记',smokeTitle:'二手烟循环',
    tcEdition:'繁体中文版',enEdition:'英文版',jaEdition:'日文版',
    previousExcerpt:'上一段诗句',nextExcerpt:'下一段诗句',pauseExcerpts:'暂停轮换',resumeExcerpts:'继续轮换',
    pauseMotion:'暂停全站动态',resumeMotion:'继续全站动态',imagePreview:'图片预览',closePreview:'关闭预览',
    bookTitle:'《午夜1點：枕頭裏的夢》',viewPublication:'查看刊物',
    venueJiangnan:'《江南诗》',issueJiangnan:'2025年第4期',
    venueSichuan:'《四川诗人》',issueSichuan:'2025年第3期',
    venueLittlePoetry:'《小诗界》',issueLittlePoetry:'2025年第三季（总第29期）',
    venueShici:'《诗词》',issueShici:'2025年第19期',
    venueVoiceVerse:'《聲韻詩刊》',issueVoiceVerse:'第83期',
    venueNewYork:'《纽约一行诗刊》',issueNewYork:'2025年9月第3期（总第19期）',
    venueDriftwood:'《漂木诗刊》',issueDriftwood:'2025年9月，第24期',
    venueWorldChinese:'入选《世界华语诗萃 2025》',issueWorldChinese:'《漂木诗刊》特辑，第1卷',
    venueLyricPlanet:'《抒情詩の惑星》',issueLyricPlanet:'2026年9月',
    galleryOverview:'展览现场',galleryWall:'展墙',galleryArrangement:'展陈细节',
    galleryCards:'诗歌卡片',galleryWorkDetail:'作品细节',
    galleryHeroVerse:'海浪一阵阵地，把十几年前的我，拉回到\n此时海边，我在看海鸥',
    galleryVerse1:'在文字的深海里我看不到岸上的光',
    galleryVerse2:'画面在加热的过程里扭曲起来',
    galleryVerse3:'纸上写的话\n是通往地狱的台阶。',
    galleryVerse4:'波浪翻滚着逼迫月亮露出身形',
    galleryVerse5:'在梦里做诚实的人，做无法逃走的家伙',
    galleryVerse6:'墙壁上写满句子，散开在湖泊倒影里',
    galleryVerse7:'纸片花在地狱开放'
  },
  zht:{
    brand:'藤則',intro:'簡介',works:'代表作',publications:'發表',exhibitions:'展覽',contact:'聯絡',
    role:'青年詩人，藝術家',enterAction:'探索藤則詩世界',aboutLabel:'簡介',worksSub:'詩歌作品',
    publicationHistory:'發表履歷',publicationHistorySub:'詩集、期刊與選本',
    exhibitionsSub:'展覽記錄',contactSub:'電子郵箱與社交媒體',
    bio1:'藤則，青年詩人，藝術家。2007年出生於杭州，現居札幌。',
    bio2:'係華語青年詩歌社群「裴安詩社」創辦人之一。長期從事現代詩的編輯、審稿和策展。',
    bio3:'詩歌作品曾在西安詩歌Vitamin Poem維他命詩、保定偏愛書店「液體詩歌展」等社群和活動參與展覽。',
    bio4:'著有詩集《午夜1點：枕頭裏的夢》。',
    bio5:'我希望通過在文本中進行實驗和模擬，構建一個不屬於現實卻又和現實相互重疊的世界。同時我也熱衷於進行現代詩的推廣和國際化活動，例如曾受邀參加「詩歌24小時」、策劃東京「深水炸彈」詩歌展等活動。',
    mainland:'中國大陸',hongkong:'香港',usa:'美國',canada:'加拿大',japan:'日本',book:'詩集',
    contactLead:'歡迎就詩歌創作、編輯、策展與合作進行聯絡。',wechat:'公眾號',instagram:'Instagram',
    sourceBook:'—— 選自《午夜1點：枕頭裏的夢》',sourceFestival:'—— 收錄於 WILDsound Writing Festival',
    thornTitle:'荊棘記',smokeTitle:'二手煙循環',
    tcEdition:'繁體中文版',enEdition:'英文版',jaEdition:'日文版',
    previousExcerpt:'上一段詩句',nextExcerpt:'下一段詩句',pauseExcerpts:'暫停輪換',resumeExcerpts:'繼續輪換',
    pauseMotion:'暫停全站動態',resumeMotion:'繼續全站動態',imagePreview:'圖片預覽',closePreview:'關閉預覽',
    bookTitle:'《午夜1點：枕頭裏的夢》',viewPublication:'查看刊物',
    venueJiangnan:'《江南詩》',issueJiangnan:'2025年第4期',
    venueSichuan:'《四川詩人》',issueSichuan:'2025年第3期',
    venueLittlePoetry:'《小詩界》',issueLittlePoetry:'2025年第三季（總第29期）',
    venueShici:'《詩詞》',issueShici:'2025年第19期',
    venueVoiceVerse:'《聲韻詩刊》',issueVoiceVerse:'第83期',
    venueNewYork:'《紐約一行詩刊》',issueNewYork:'2025年9月第3期（總第19期）',
    venueDriftwood:'《漂木詩刊》',issueDriftwood:'2025年9月，第24期',
    venueWorldChinese:'入選《世界華語詩萃 2025》',issueWorldChinese:'《漂木詩刊》特輯，第1卷',
    venueLyricPlanet:'《抒情詩の惑星》',issueLyricPlanet:'2026年9月號',
    galleryOverview:'展覽現場',galleryWall:'展牆',galleryArrangement:'展陳細節',
    galleryCards:'詩歌卡片',galleryWorkDetail:'作品細節',
    galleryHeroVerse:'海浪一陣陣地，把十幾年前的我，拉回到\n此時海邊，我在看海鷗',
    galleryVerse1:'在文字的深海裡我看不到岸上的光',
    galleryVerse2:'畫面在加熱的過程裡扭曲起來',
    galleryVerse3:'紙上寫的話\n是通往地獄的臺階。',
    galleryVerse4:'波浪翻滾著逼迫月亮露出身形',
    galleryVerse5:'在夢裡做誠實的人，做無法逃走的傢伙',
    galleryVerse6:'牆壁上寫滿句子，散開在湖泊倒影裡',
    galleryVerse7:'紙片花在地獄開放'
  },
  en:{
    brand:'Tengze/Fujinori',intro:'About',works:'Works',publications:'Publications',exhibitions:'Exhibitions',contact:'Contact',
    role:'Poet and artist',enterAction:'Explore Tengze/Fujinori’s poetic world',aboutLabel:'About',worksSub:'Selected poems',
    publicationHistory:'Publications',publicationHistorySub:'Books, journals & anthologies',
    exhibitionsSub:'Exhibition documentation',contactSub:'Email and social media',
    bio1:'Tengze/Fujinori is a young poet and artist, born in Hangzhou in 2007 and currently based in Sapporo.',
    bio2:'He is one of the founders of Pei An Poetry Society, a Chinese-language youth poetry community, and has long worked in modern poetry editing, reviewing and curating.',
    bio3:'His poetry has been shown through communities and events including Vitamin Poem in Xi’an and the “Liquid Poetry Exhibition” at Pian’ai Bookstore in Baoding.',
    bio4:'He is the author of the poetry collection Midnight 1: Dreams Inside the Pillow.',
    bio5:'Through experimentation and simulation in text, I hope to construct a world that does not belong to reality yet overlaps with it. I am also committed to promoting modern poetry and its international exchange, including participating by invitation in “24 Hours of Poetry” and curating the “Depth Charge” poetry exhibition in Tokyo.',
    mainland:'Mainland China',hongkong:'Hong Kong',usa:'United States',canada:'Canada',japan:'Japan',book:'Book',
    contactLead:'For poetry, editing, curatorial and collaboration enquiries.',wechat:'WeChat',instagram:'Instagram',
    sourceBook:'— From Midnight 1: Dreams Inside the Pillow',sourceFestival:'— Published by WILDsound Writing Festival',
    thornTitle:'Notes on Thorns',smokeTitle:'Secondhand Smoke Cycle',
    tcEdition:'Traditional Chinese',enEdition:'English',jaEdition:'Japanese',
    previousExcerpt:'Previous excerpt',nextExcerpt:'Next excerpt',pauseExcerpts:'Pause excerpts',resumeExcerpts:'Resume excerpts',
    pauseMotion:'Pause site motion',resumeMotion:'Resume site motion',imagePreview:'Image preview',closePreview:'Close preview',
    bookTitle:'Midnight 1: Dreams Inside the Pillow',viewPublication:'View publication',
    venueJiangnan:'Jiangnan Poetry',issueJiangnan:'No. 4, 2025',
    venueSichuan:'Sichuan Poets',issueSichuan:'No. 3, 2025',
    venueLittlePoetry:'Short Poetry World',issueLittlePoetry:'Q3 2025 (overall no. 29)',
    venueShici:'Poetry & Ci',issueShici:'No. 19, 2025',
    venueVoiceVerse:'Voice & Verse Poetry Magazine',issueVoiceVerse:'No. 83',
    venueNewYork:'New York One-Line Poetry Journal',issueNewYork:'September 2025, No. 3 (overall no. 19)',
    venueDriftwood:'Driftwood Poetry',issueDriftwood:'September 2025, No. 24',
    venueWorldChinese:'Selected for World Chinese Poetry 2025',issueWorldChinese:'Driftwood Poetry special issue, Vol. 1',
    venueLyricPlanet:'Planet of Lyric Poetry',issueLyricPlanet:'September 2026',
    galleryOverview:'Exhibition view',galleryWall:'Installation wall',galleryArrangement:'Installation detail',
    galleryCards:'Poetry cards',galleryWorkDetail:'Work detail',
    galleryHeroVerse:'Wave after wave pulls the self I was more than a decade ago\nback to this shore, where I watch the gulls.',
    galleryVerse1:'In the deep sea of words, I cannot see the light on shore.',
    galleryVerse2:'The image warps as it heats.',
    galleryVerse3:'The words written on paper\nare steps leading into hell.',
    galleryVerse4:'Rolling waves force the moon to reveal itself.',
    galleryVerse5:'In dreams, be honest; become someone who cannot escape.',
    galleryVerse6:'Sentences cover the walls, scattering through the lake’s reflection.',
    galleryVerse7:'Paper flowers bloom in hell.'
  },
  ja:{
    brand:'藤則（Fujinori）',intro:'紹介',works:'代表作',publications:'掲載歴',exhibitions:'展示',contact:'連絡',
    role:'詩人・アーティスト',enterAction:'藤則の詩世界を探索する',aboutLabel:'紹介',worksSub:'詩作品',
    publicationHistory:'刊行・掲載歴',publicationHistorySub:'詩集・雑誌・アンソロジー',
    exhibitionsSub:'展示記録',contactSub:'メール・ソーシャルメディア',
    bio1:'藤則（Fujinori）は若手詩人、アーティスト。2007年に杭州で生まれ、現在は札幌在住。',
    bio2:'華語圏の若手詩歌コミュニティ「裴安詩社」の創設者の一人。長年、現代詩の編集、査読、キュレーションに携わる。',
    bio3:'詩作品は、西安のVitamin Poem維他命詩、保定・偏愛書店の「液体詩歌展」などのコミュニティやイベントで展示されている。',
    bio4:'詩集『午夜1點：枕頭裏的夢』を刊行。',
    bio5:'私はテキストの中で実験とシミュレーションを行い、現実には属さないが現実と重なり合う世界を構築したいと考えています。また、現代詩の普及と国際化にも力を注ぎ、「詩歌24時間」への招待参加、東京「深水炸弹」詩歌展の企画などを行ってきました。',
    mainland:'中国大陸',hongkong:'香港',usa:'アメリカ',canada:'カナダ',japan:'日本',book:'詩集',
    contactLead:'詩作、編集、キュレーション、協働に関するご連絡はこちらへ。',wechat:'WeChat',instagram:'Instagram',
    sourceBook:'—— 詩集『午夜1點：枕頭裏的夢』より',sourceFestival:'—— WILDsound Writing Festival 掲載',
    thornTitle:'荊棘記',smokeTitle:'受動喫煙の循環',
    tcEdition:'繁体中国語版',enEdition:'英語版',jaEdition:'日本語版',
    previousExcerpt:'前の詩句',nextExcerpt:'次の詩句',pauseExcerpts:'自動切替を停止',resumeExcerpts:'自動切替を再開',
    pauseMotion:'サイトの動きを停止',resumeMotion:'サイトの動きを再開',imagePreview:'画像プレビュー',closePreview:'閉じる',
    bookTitle:'『深夜1時：枕の中の夢』',viewPublication:'掲載ページ',
    venueJiangnan:'『江南詩』',issueJiangnan:'2025年第4号',
    venueSichuan:'『四川詩人』',issueSichuan:'2025年第3号',
    venueLittlePoetry:'『小詩界』',issueLittlePoetry:'2025年第3季（通巻29号）',
    venueShici:'『詩詞』',issueShici:'2025年第19号',
    venueVoiceVerse:'『聲韻詩刊』',issueVoiceVerse:'第83号',
    venueNewYork:'『ニューヨーク一行詩刊』',issueNewYork:'2025年9月・第3号（通巻19号）',
    venueDriftwood:'『漂木詩刊』',issueDriftwood:'2025年9月・第24号',
    venueWorldChinese:'『世界華語詩萃 2025』入選',issueWorldChinese:'『漂木詩刊』特集・第1巻',
    venueLyricPlanet:'『抒情詩の惑星』',issueLyricPlanet:'2026年9月掲載',
    galleryOverview:'展示風景',galleryWall:'展示壁面',galleryArrangement:'展示ディテール',
    galleryCards:'詩のカード',galleryWorkDetail:'作品ディテール',
    galleryHeroVerse:'波が次々と、十数年前の私を、\n今この海辺へ引き戻す。私はカモメを見ている。',
    galleryVerse1:'言葉の深海で、岸の光が見えない。',
    galleryVerse2:'画面は熱せられるうちに歪んでいく。',
    galleryVerse3:'紙に書かれた言葉は、\n地獄へ通じる階段だ。',
    galleryVerse4:'波がうねり、月にその姿を現すよう迫る。',
    galleryVerse5:'夢の中では正直な人になり、逃げられない者になる。',
    galleryVerse6:'壁いっぱいに書かれた言葉が、湖面の反射の中へ散っていく。',
    galleryVerse7:'紙の花は地獄で咲く。'
  }
};

const fragments={
  zh:[
    {source:'——《鲤鱼门》',lines:['吃鱼的鸟把天空划开','小船和大船在相同的时间里，带着泪','又奔赴相反的航线。']},
    {source:'——《海的地平线》',lines:['大海不残忍。大海平等地爱所有人。']},
    {source:'——《九龙》',lines:['这座绚丽的城市，此刻、正在黑暗中呼吸','在九龙，从慌乱的间隙，找到了寂静的机会']},
    {source:'——《夏季失温》',lines:['地上的高楼是人的墓碑','城市，是我们的墓园。']},
    {source:'——《夏季失温》',lines:['皮肤的皮肤上是凝固的冰','猛犸象，把象牙藏在我的肉里']},
    {source:'——《夏季失温》',lines:['我喘不上气，空气是固体，冻住','肌肉从上到下被压垮。']},
    {source:'——《我是一只被水淹死的鱼》',lines:['我吸入无形的气体，吐出有形的气泡']},
    {source:'——《海里的一件事》',lines:['分不清影子和光，我周围每个人都是这样','在梦里做诚实的人，做无法逃走的家伙']},
    {source:'——《影子和皮肉》',lines:['当风吹过','那个你便破碎成一片片的镜头']},
    {source:'——《土壤朝圣之旅》',lines:['陆地是不可触碰的幻觉','风吹过波浪翻腾，瞬间语言重组']}
  ],
  zht:[
    {source:'——《鯉魚門》',lines:['吃魚的鳥把天空劃開','小船和大船在相同的時間裡，帶著淚','又奔赴相反的航線。']},
    {source:'——《海的地平線》',lines:['大海不殘忍。大海平等地愛所有人。']},
    {source:'——《九龍》',lines:['這座絢麗的城市，此刻、正在黑暗中呼吸','在九龍，從慌亂的間隙，找到了寂靜的機會']},
    {source:'——《夏季失溫》',lines:['地上的高樓是人的墓碑','城市，是我們的墓園。']},
    {source:'——《夏季失溫》',lines:['皮膚的皮膚上是凝固的冰','猛獁象，把象牙藏在我的肉裡']},
    {source:'——《夏季失溫》',lines:['我喘不上氣，空氣是固體，凍住','肌肉從上到下被壓垮。']},
    {source:'——《我是一隻被水淹死的魚》',lines:['我吸入無形的氣體，吐出有形的氣泡']},
    {source:'——《海裡的一件事》',lines:['分不清影子和光，我周圍每個人都是這樣','在夢裡做誠實的人，做無法逃走的傢伙']},
    {source:'——《影子和皮肉》',lines:['當風吹過','那個你便破碎成一片片的鏡頭']},
    {source:'——《土壤朝聖之旅》',lines:['陸地是不可觸碰的幻覺','風吹過波浪翻騰，瞬間語言重組']}
  ],
  en:[
    {source:'— “Lei Yue Mun”',lines:['A fish-eating bird cuts the sky open.','Small boats and large boats, in the same moment, carry their tears','and set out again on opposite routes.']},
    {source:'— “The Sea’s Horizon”',lines:['The sea is not cruel. The sea loves everyone equally.']},
    {source:'— “Kowloon”',lines:['This radiant city is breathing in the dark at this very moment.','In Kowloon, I found an opening for silence between moments of panic.']},
    {source:'— “Summer Hypothermia”',lines:['The high-rises rising from the ground are humankind’s tombstones.','The city is our cemetery.']},
    {source:'— “Summer Hypothermia”',lines:['On the skin of skin lies solidified ice.','A mammoth hides its tusks inside my flesh.']},
    {source:'— “Summer Hypothermia”',lines:['I cannot catch my breath. The air is solid, frozen,','crushing my muscles from top to bottom.']},
    {source:'— “I Am a Fish Drowned by Water”',lines:['I breathe in invisible gas and exhale visible bubbles.']},
    {source:'— “An Event in the Sea”',lines:['I cannot tell shadow from light; everyone around me is the same.','In dreams, be honest; become someone who cannot escape.']},
    {source:'— “Shadow and Flesh”',lines:['When the wind passes,','that other you shatters into scattered frames.']},
    {source:'— “A Pilgrimage of Soil”',lines:['Land is an untouchable illusion.','The wind sweeps over, waves overturn—in an instant, language recomposes itself.']}
  ],
  ja:[
    {source:'——「鯉魚門」',lines:['魚を食う鳥が、空を切り裂く。','小さな船も大きな船も、同じ時の中で涙を携え、','再び正反対の航路へ向かう。']},
    {source:'——「海の地平線」',lines:['海は残酷ではない。海はすべての人を等しく愛する。']},
    {source:'——「九龍」',lines:['この絢爛な都市は、今、闇の中で呼吸している。','九龍で、慌ただしさの隙間に、静寂の機会を見つけた。']},
    {source:'——「夏季失温」',lines:['地上の高層ビルは、人間の墓碑。','都市は、私たちの墓苑だ。']},
    {source:'——「夏季失温」',lines:['皮膚の皮膚の上には、凝固した氷がある。','マンモスは、牙を私の肉の中に隠す。']},
    {source:'——「夏季失温」',lines:['息ができない。空気は固体となり、凍りつき、','筋肉を上から下まで押し潰す。']},
    {source:'——「水に溺れ死んだ魚」',lines:['目に見えない気体を吸い、目に見える泡を吐く。']},
    {source:'——「海の中のある出来事」',lines:['影と光の区別がつかない。私の周りの誰もがそうだ。','夢の中では正直な人になり、逃げられない者になる。']},
    {source:'——「影と肉体」',lines:['風が吹くと、','もう一人の君は、ばらばらの映像へと砕ける。']},
    {source:'——「土壌巡礼の旅」',lines:['陸地は、触れることのできない幻だ。','風が吹き、波がうねり、その瞬間、言葉は組み替えられる。']}
  ]
};

const ambientVerses={
  about:{
    zh:[
      {line:'这颗熟悉星球的陌生另一侧',source:'——《月球上的河》'},
      {line:'突然意识到自己从来没有去过罗布泊\n从世界惊醒',source:'——《罗布泊》'}
    ],
    zht:[
      {line:'這顆熟悉星球的陌生另一側',source:'——《月球上的河》'},
      {line:'突然意識到自己從來沒有去過羅布泊\n從世界驚醒',source:'——《羅布泊》'}
    ],
    en:[
      {line:'The unfamiliar far side of this familiar planet.',source:'— “A River on the Moon”'},
      {line:'Suddenly I realize I have never been to Lop Nur\nand wake from the world.',source:'— “Lop Nur”'}
    ],
    ja:[
      {line:'この見慣れた星の、見知らぬ裏側。',source:'——「月の川」'},
      {line:'突然、自分は一度もロプノールへ行ったことがないと気づき、\n世界から目を覚ます。',source:'——「ロプノール」'}
    ]
  },
  works:{
    zh:[
      {line:'另一视角下，所有故事都是一个环线',source:'——《荆棘记》'},
      {line:'于是你在沉默中打破沉默，\n在黑暗中成为黑暗',source:'——《二手烟循环》'}
    ],
    zht:[
      {line:'另一視角下，所有故事都是一個環線',source:'——《荊棘記》'},
      {line:'於是你在沉默中打破沉默，\n在黑暗中成為黑暗',source:'——《二手煙循環》'}
    ],
    en:[
      {line:'From another angle, every story is a loop.',source:'— “Notes on Thorns”'},
      {line:'So you break silence within silence,\nbecome darkness within darkness.',source:'— “Secondhand Smoke Cycle”'}
    ],
    ja:[
      {line:'別の視点では、すべての物語が環状線である。',source:'——「荊棘記」'},
      {line:'そこであなたは沈黙の中で沈黙を破り、\n闇の中で闇になる。',source:'——「受動喫煙の循環」'}
    ]
  },
  publications:{
    zh:[
      {line:'墙壁上写满句子，散开在湖泊倒影里',source:'——《土壤朝圣之旅》'},
      {line:'文字留在曾经那位小孩的脑海里。',source:'——《哑剧舞台》'}
    ],
    zht:[
      {line:'牆壁上寫滿句子，散開在湖泊倒影裡',source:'——《土壤朝聖之旅》'},
      {line:'文字留在曾經那位小孩的腦海裡。',source:'——《啞劇舞臺》'}
    ],
    en:[
      {line:'Sentences cover the walls, scattering through the lake’s reflection.',source:'— “A Pilgrimage of Soil”'},
      {line:'The words remain in the mind of the child from all those years ago.',source:'— “Mime Stage”'}
    ],
    ja:[
      {line:'壁いっぱいに書かれた言葉が、湖面の反射の中へ散っていく。',source:'——「土壌巡礼の旅」'},
      {line:'言葉は、かつてのあの子どもの脳裏に残った。',source:'——「無言劇の舞台」'}
    ]
  },
  exhibitions:{
    zh:[
      {line:'我爱看涂鸦，各种字母，各种画',source:'——《街道是一场寂静的白》'},
      {line:'客人注视着，看其中变化的形状：\n里面有龙，也有蛇；不过几分钟后都会失踪。',source:'——《哑剧舞台》'}
    ],
    zht:[
      {line:'我愛看塗鴉，各種字母，各種畫',source:'——《街道是一場寂靜的白》'},
      {line:'客人注視著，看其中變化的形狀：\n裡面有龍，也有蛇；不過幾分鐘後都會失蹤。',source:'——《啞劇舞臺》'}
    ],
    en:[
      {line:'I love looking at graffiti—every kind of letter, every kind of drawing.',source:'— “The Street Is an Expanse of Silent White”'},
      {line:'The guests watch the shifting shapes within:\na dragon, a snake—within minutes, all are gone.',source:'— “Mime Stage”'}
    ],
    ja:[
      {line:'私は落書きを見るのが好きだ。さまざまな文字、さまざまな絵。',source:'——「街道は静寂の白」'},
      {line:'客はその中で移ろう形を見つめる。\n龍もいれば蛇もいる。だが、数分もすればすべて消えてしまう。',source:'——「無言劇の舞台」'}
    ]
  },
  contact:{
    zh:[
      {line:'对于海鸥，陌生反倒是一种亲切',source:'——《海鸥献礼》'},
      {line:'他们把海螺当成收音机，\n专门听海浪的声音',source:'——《海鸥献礼》'}
    ],
    zht:[
      {line:'對於海鷗，陌生反倒是一種親切',source:'——《海鷗獻禮》'},
      {line:'他們把海螺當成收音機，\n專門聽海浪的聲音',source:'——《海鷗獻禮》'}
    ],
    en:[
      {line:'For seagulls, strangeness is a kind of intimacy.',source:'— “An Offering to the Seagulls”'},
      {line:'They use conch shells as radios,\ntuned only to the sound of waves.',source:'— “An Offering to the Seagulls”'}
    ],
    ja:[
      {line:'カモメにとっては、見知らぬものほど、かえって親しみ深い。',source:'——「カモメへの献礼」'},
      {line:'彼らは巻貝をラジオにして、\n波の音だけを聴く。',source:'——「カモメへの献礼」'}
    ]
  }
};

const fragmentMotifs=['sea','sea','city','city','ice','ice','air','shadow','mirror','soil'];
const pageMotifs={entry:'sea',about:'sea',works:'orbit',publications:'archive',exhibitions:'wave',contact:'signal'};

const pageTitles={
  entry:null,
  about:'intro',
  works:'works',
  publications:'publicationHistory',
  exhibitions:'exhibitions',
  contact:'contact'
};

const seoTitles={
  zh:{
    entry:'藤则｜青年诗人、艺术家',
    about:'藤则简介｜青年诗人、艺术家',
    works:'藤则诗歌代表作｜现代诗作品',
    publications:'藤则发表履历与诗集',
    exhibitions:'藤则诗歌展览与艺术项目',
    contact:'联络藤则｜诗歌、编辑与策展合作'
  },
  zht:{
    entry:'藤則｜青年詩人、藝術家',
    about:'藤則簡介｜青年詩人、藝術家',
    works:'藤則詩歌代表作｜現代詩作品',
    publications:'藤則發表履歷與詩集',
    exhibitions:'藤則詩歌展覽與藝術項目',
    contact:'聯絡藤則｜詩歌、編輯與策展合作'
  },
  en:{
    entry:'Tengze / Fujinori | Young Poet and Artist',
    about:'About Tengze / Fujinori | Poet and Artist',
    works:'Poems by Tengze / Fujinori | Selected Works',
    publications:'Tengze / Fujinori | Publications and Poetry Book',
    exhibitions:'Tengze / Fujinori | Poetry Exhibitions',
    contact:'Contact Tengze / Fujinori | Poetry and Curatorial Work'
  },
  ja:{
    entry:'藤則（Fujinori）｜若手詩人・アーティスト',
    about:'藤則（Fujinori）紹介｜詩人・アーティスト',
    works:'藤則（Fujinori）の代表作｜現代詩',
    publications:'藤則（Fujinori）｜詩集・掲載歴',
    exhibitions:'藤則（Fujinori）｜詩歌展示・芸術活動',
    contact:'藤則（Fujinori）への連絡｜詩・編集・企画'
  }
};

const seoDescriptions={
  zh:{
    entry:'藤则，2007年生于杭州、现居札幌的青年诗人、艺术家。浏览诗歌代表作、发表履历、诗集与展览记录。',
    about:'藤则简介：2007年生于杭州、现居札幌的青年诗人、艺术家，华语青年诗歌社群裴安诗社创办人之一。',
    works:'阅读青年诗人藤则的现代诗代表作，以及简体中文、繁体中文、英语和日语版本。',
    publications:'藤则的专业发表履历、文学期刊收录、国际诗歌选本与诗集《午夜1點：枕頭裏的夢》。',
    exhibitions:'青年诗人、艺术家藤则的诗歌展览、策展项目与现场艺术档案。',
    contact:'联系青年诗人、艺术家藤则，洽谈诗歌、编辑、策展与国际合作。'
  },
  zht:{
    entry:'藤則，2007年生於杭州、現居札幌的青年詩人、藝術家。瀏覽詩歌代表作、發表履歷、詩集與展覽記錄。',
    about:'藤則簡介：2007年生於杭州、現居札幌的青年詩人、藝術家，華語青年詩歌社群裴安詩社創辦人之一。',
    works:'閱讀青年詩人藤則的現代詩代表作，以及簡體中文、繁體中文、英語和日語版本。',
    publications:'藤則的專業發表履歷、文學期刊收錄、國際詩歌選本與詩集《午夜1點：枕頭裏的夢》。',
    exhibitions:'青年詩人、藝術家藤則的詩歌展覽、策展項目與現場藝術檔案。',
    contact:'聯絡青年詩人、藝術家藤則，洽談詩歌、編輯、策展與國際合作。'
  },
  en:{
    entry:'Tengze, also known as Fujinori, is a young poet and artist born in Hangzhou in 2007 and based in Sapporo. Explore his poems, publications and exhibitions.',
    about:'Biography of Tengze / Fujinori, a young Chinese-language poet and artist based in Sapporo and a co-founder of Pei An Poetry Society.',
    works:'Selected contemporary poems by Tengze / Fujinori, presented in Chinese, English and Japanese.',
    publications:'The publication record, literary journals, international anthologies and poetry book of poet Tengze / Fujinori.',
    exhibitions:'Poetry exhibitions, curatorial projects and installation documentation by poet and artist Tengze / Fujinori.',
    contact:'Contact poet and artist Tengze / Fujinori for poetry, editing, curatorial and international collaborations.'
  },
  ja:{
    entry:'藤則（Fujinori）は、2007年杭州生まれ、札幌在住の若手詩人・アーティスト。代表詩、掲載歴、詩集、展示記録を紹介します。',
    about:'札幌を拠点に活動する若手詩人・アーティスト、藤則（Fujinori）の紹介。華語青年詩歌コミュニティ「裴安詩社」創設者の一人。',
    works:'藤則（Fujinori）の現代詩代表作を、中国語、英語、日本語で紹介します。',
    publications:'詩人・藤則（Fujinori）の詩集、文芸誌掲載、国際アンソロジー収録などの活動歴。',
    exhibitions:'詩人・アーティスト藤則（Fujinori）の詩歌展示、キュレーション、インスタレーション記録。',
    contact:'詩、編集、キュレーション、国際協働に関する藤則（Fujinori）への連絡先。'
  }
};

function initStructuredData(){
  const data={
    '@context':'https://schema.org',
    '@graph':[
      {
        '@type':'Person',
        '@id':'https://tengze-poet.github.io/art/#person',
        name:'藤则',
        alternateName:['藤則','Tengze','Fujinori','藤則（Fujinori）'],
        url:'https://tengze-poet.github.io/art/',
        jobTitle:['青年诗人','青年詩人','Young Poet','若手詩人','Artist','アーティスト'],
        description:'藤则（藤則／Tengze／Fujinori），2007年生于杭州、现居札幌的青年诗人、艺术家。',
        birthPlace:{'@type':'City',name:'Hangzhou'},
        homeLocation:{'@type':'City',name:'Sapporo'},
        sameAs:['https://www.instagram.com/fujinori2007/'],
        knowsAbout:['Modern poetry','Chinese poetry','Poetry editing','Poetry curation','International poetry exchange']
      },
      {
        '@type':'WebSite',
        '@id':'https://tengze-poet.github.io/art/#website',
        url:'https://tengze-poet.github.io/art/',
        name:'藤则／藤則 — Tengze / Fujinori',
        inLanguage:['zh-CN','zh-Hant','en','ja'],
        about:{'@id':'https://tengze-poet.github.io/art/#person'}
      }
    ]
  };
  const node=document.createElement('script');
  node.type='application/ld+json';
  node.textContent=JSON.stringify(data);
  document.head.append(node);
}

function updateSeoMetadata(lang){
  const page=document.body.dataset.page||'entry';
  const title=seoTitles[lang]?.[page]||seoTitles.zht[page];
  const description=seoDescriptions[lang]?.[page]||seoDescriptions.zht[page];
  document.title=title;
  document.querySelector('meta[name="description"]')?.setAttribute('content',description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content',title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content',description);

  const canonical=document.querySelector('link[rel="canonical"]');
  const requested=new URLSearchParams(location.search).get('lang');
  if(canonical&&copy[requested])canonical.href=`${location.origin}${location.pathname}?lang=${requested}`;
}

function initPoeticField(){
  const page=document.body.dataset.page||'about';
  const field=document.createElement('div');
  field.className='poetic-field';
  field.dataset.motif=pageMotifs[page]||'sea';
  field.setAttribute('aria-hidden','true');
  field.innerHTML=`
    <svg class="poetic-field__drawing" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
      <path class="poetic-axis" d="M-90 720 C240 590 420 810 720 668 S1160 530 1530 700" />
      <g class="poetic-motif poetic-motif--sea" data-motif-layer="sea">
        <path class="motif-line" pathLength="1" d="M-100 610 C130 545 290 670 515 610 S900 548 1120 612 S1390 654 1540 594" />
        <path class="motif-line motif-line--soft" pathLength="1" d="M-120 655 C120 600 300 715 530 658 S905 598 1140 657 S1395 703 1555 642" />
        <path class="motif-line motif-line--accent" pathLength="1" d="M790 236 C914 188 1025 286 1142 231 S1342 182 1490 250" />
      </g>
      <g class="poetic-motif poetic-motif--city" data-motif-layer="city">
        <path class="motif-line" pathLength="1" d="M770 735 V548 H824 V650 H868 V452 H932 V615 H984 V514 H1044 V682 H1100 V420 H1170 V590 H1220 V486 H1288 V735" />
        <path class="motif-line motif-line--soft" pathLength="1" d="M708 755 H1348" />
        <path class="motif-line motif-line--accent" pathLength="1" d="M864 420 V374 M1098 386 V330" />
      </g>
      <g class="poetic-motif poetic-motif--ice" data-motif-layer="ice">
        <path class="motif-line" pathLength="1" d="M1050 90 L995 258 L1080 338 L1024 472 L1124 560 L1065 788" />
        <path class="motif-line motif-line--soft" pathLength="1" d="M1080 338 L1218 284 L1308 340 M1024 472 L875 420 L786 478 M1124 560 L1272 618" />
        <path class="motif-line motif-line--accent" pathLength="1" d="M995 258 L886 208 M1065 788 L1170 844" />
      </g>
      <g class="poetic-motif poetic-motif--air" data-motif-layer="air">
        <path class="motif-line motif-line--soft" pathLength="1" d="M830 778 C790 632 940 562 880 426 S930 215 1080 104" />
        <circle class="motif-line" pathLength="1" cx="870" cy="640" r="28" />
        <circle class="motif-line motif-line--accent" pathLength="1" cx="970" cy="468" r="16" />
        <circle class="motif-line" pathLength="1" cx="914" cy="312" r="42" />
        <circle class="motif-line motif-line--soft" pathLength="1" cx="1090" cy="214" r="23" />
      </g>
      <g class="poetic-motif poetic-motif--shadow" data-motif-layer="shadow">
        <path class="motif-line" pathLength="1" d="M744 750 C910 666 808 510 990 444 S1088 258 1250 170" />
        <path class="motif-line motif-line--soft" pathLength="1" d="M814 790 C970 684 872 536 1050 470 S1150 284 1310 200" />
        <path class="motif-line motif-line--accent" pathLength="1" d="M990 444 L1050 470" />
      </g>
      <g class="poetic-motif poetic-motif--mirror" data-motif-layer="mirror">
        <path class="motif-line" pathLength="1" d="M812 212 L974 166 L1014 326 L846 352 Z" />
        <path class="motif-line motif-line--soft" pathLength="1" d="M1038 350 L1240 288 L1300 478 L1090 516 Z" />
        <path class="motif-line" pathLength="1" d="M742 426 L920 390 L964 592 L786 628 Z" />
        <path class="motif-line motif-line--accent" pathLength="1" d="M990 574 L1162 548 L1198 716 L1022 748 Z" />
      </g>
      <g class="poetic-motif poetic-motif--soil" data-motif-layer="soil">
        <path class="motif-line" pathLength="1" d="M788 468 C824 282 1115 224 1290 374 C1450 510 1270 708 1032 682 C846 662 742 572 788 468 Z" />
        <path class="motif-line motif-line--soft" pathLength="1" d="M854 470 C900 340 1100 316 1218 410 C1324 494 1210 620 1042 606 C902 594 820 548 854 470 Z" />
        <path class="motif-line motif-line--accent" pathLength="1" d="M934 474 C976 406 1090 396 1150 446 C1210 496 1140 548 1048 540 C972 534 908 516 934 474 Z" />
      </g>
      <g class="poetic-motif poetic-motif--orbit" data-motif-layer="orbit">
        <ellipse class="motif-line" pathLength="1" cx="1090" cy="455" rx="286" ry="158" transform="rotate(-18 1090 455)" />
        <ellipse class="motif-line motif-line--soft" pathLength="1" cx="1090" cy="455" rx="204" ry="284" transform="rotate(34 1090 455)" />
        <path class="motif-line motif-line--accent" pathLength="1" d="M830 606 C986 520 1124 404 1328 268" />
        <circle class="motif-node" cx="1026" cy="484" r="5" />
      </g>
      <g class="poetic-motif poetic-motif--archive" data-motif-layer="archive">
        <path class="motif-line" pathLength="1" d="M1132 72 C1078 214 1192 318 1122 458 S1176 696 1098 844" />
        <path class="motif-line motif-line--soft" pathLength="1" d="M830 218 H1128 M910 458 H1122 M792 690 H1130" />
        <circle class="motif-line motif-line--accent" pathLength="1" cx="1130" cy="218" r="8" />
        <circle class="motif-line" pathLength="1" cx="1122" cy="458" r="8" />
        <circle class="motif-line" pathLength="1" cx="1130" cy="690" r="8" />
      </g>
      <g class="poetic-motif poetic-motif--wave" data-motif-layer="wave">
        <path class="motif-line" pathLength="1" d="M-90 648 C214 524 354 766 680 630 S1138 530 1520 670" />
        <path class="motif-line motif-line--soft" pathLength="1" d="M-80 716 C212 602 410 814 724 694 S1172 602 1530 738" />
        <path class="motif-line motif-line--accent" pathLength="1" d="M340 20 V238 M718 20 V172 M1110 20 V286" />
      </g>
      <g class="poetic-motif poetic-motif--signal" data-motif-layer="signal">
        <path class="motif-line" pathLength="1" d="M610 758 C720 648 756 506 914 450 C1050 402 1122 310 1238 142" />
        <path class="motif-line motif-line--soft" pathLength="1" d="M914 450 C1052 520 1178 610 1378 644" />
        <circle class="motif-line" pathLength="1" cx="778" cy="574" r="14" />
        <circle class="motif-line motif-line--accent" pathLength="1" cx="914" cy="450" r="22" />
        <circle class="motif-line" pathLength="1" cx="1114" cy="332" r="10" />
      </g>
    </svg>`;
  const scene=field.querySelector('.poetic-field__drawing');
  const narrowScene=window.matchMedia('(max-width:700px)');
  const syncFraming=()=>scene.setAttribute('preserveAspectRatio',narrowScene.matches?'xMaxYMid slice':'xMidYMid slice');
  syncFraming();
  narrowScene.addEventListener?.('change',syncFraming);
  document.body.prepend(field);
  window.requestAnimationFrame(()=>field.classList.add('is-ready'));

  return{
    setLanguage(){},
    setMotif(motif){
      if(!motif||field.dataset.motif===motif)return;
      field.dataset.motif=motif;
    }
  };
}

function initPoemDiagrams(){
  const diagrams=[
    `<svg viewBox="0 0 120 120" focusable="false"><ellipse class="diagram-line" pathLength="1" cx="60" cy="60" rx="42" ry="26" transform="rotate(-22 60 60)"/><path class="diagram-line diagram-line--accent" pathLength="1" d="M22 72 L14 78 M34 38 L27 28 M62 31 L64 19 M87 42 L98 33 M97 69 L108 74"/><circle class="diagram-node" cx="87" cy="42" r="3"/></svg>`,
    `<svg viewBox="0 0 120 120" focusable="false"><circle class="diagram-line" pathLength="1" cx="28" cy="88" r="8"/><circle class="diagram-line diagram-line--accent" pathLength="1" cx="92" cy="30" r="8"/><path class="diagram-line" pathLength="1" d="M34 82 C48 52 66 64 86 36"/><path class="diagram-line diagram-line--soft" pathLength="1" d="M25 78 C48 38 76 54 96 40"/></svg>`,
    `<svg viewBox="0 0 120 120" focusable="false"><path class="diagram-line" pathLength="1" d="M18 72 H36 V48 H54 V66 H74 V34 H96 V72"/><path class="diagram-line diagram-line--soft" pathLength="1" d="M22 86 C38 78 50 94 66 86 S94 78 106 88"/><path class="diagram-line diagram-line--accent" pathLength="1" d="M30 96 C45 89 56 103 72 96 S94 90 104 98"/></svg>`
  ];
  document.querySelectorAll('.poem').forEach((poem,index)=>{
    const diagram=document.createElement('div');
    diagram.className='poem-diagram';
    diagram.setAttribute('aria-hidden','true');
    diagram.innerHTML=diagrams[index%diagrams.length];
    poem.append(diagram);
  });
}

function initEntryPoems(){
  const root=document.querySelector('[data-entry-poems]');
  if(!root)return null;
  const nodes=[...root.querySelectorAll('.entry-verse')];
  let language='zh';
  let pool=[];
  let cursor=0;
  let timerId=0;
  let transitionIds=[];

  const buildPool=lang=>[
    ...fragments[lang].flatMap(fragment=>fragment.lines),
    ...Object.values(ambientVerses).flatMap(page=>page[lang].map(item=>item.line.replace(/\n/g,' ')))
  ];
  const canRotate=()=>!motionQuery.matches&&!siteMotionPaused&&!document.hidden;

  function clearTransitions(){
    transitionIds.forEach(id=>window.clearTimeout(id));
    transitionIds=[];
    nodes.forEach(node=>node.classList.remove('is-changing'));
  }

  function renderAll(){
    pool=buildPool(language);
    nodes.forEach((node,index)=>{node.textContent=pool[(index*2)%pool.length]});
  }

  function restart(){
    window.clearTimeout(timerId);
    if(!canRotate()){
      clearTransitions();
      return;
    }
    timerId=window.setTimeout(rotate,2400);
  }

  function rotate(){
    if(!canRotate()){restart();return}
    const round=cursor++;
    const targets=[round%nodes.length,(round*5+7)%nodes.length,(round*7+13)%nodes.length];
    [...new Set(targets)].forEach((nodeIndex,batchIndex)=>{
      const node=nodes[nodeIndex];
      node.classList.add('is-changing');
      const transitionId=window.setTimeout(()=>{
        node.textContent=pool[(round*3+nodeIndex*5+batchIndex+19)%pool.length];
        node.classList.remove('is-changing');
        transitionIds=transitionIds.filter(id=>id!==transitionId);
      },360+batchIndex*90);
      transitionIds.push(transitionId);
    });
    timerId=window.setTimeout(rotate,2900);
  }

  document.addEventListener('visibilitychange',restart);
  motionQuery.addEventListener?.('change',restart);
  return{
    setLanguage(lang){
      language=fragments[lang]?lang:'zh';
      clearTransitions();
      renderAll();
      restart();
    },
    syncMotion(){restart()}
  };
}

function initMotionControl(){
  const header=document.querySelector('.header-inner,.entry-header-inner');
  if(!header)return null;
  const button=document.createElement('button');
  button.type='button';
  button.className='motion-toggle';
  header.append(button);
  let language='zh';

  const update=()=>{
    button.textContent=siteMotionPaused?'▶':'Ⅱ';
    button.setAttribute('aria-pressed',String(siteMotionPaused));
    button.setAttribute('aria-label',copy[language][siteMotionPaused?'resumeMotion':'pauseMotion']);
    button.title=copy[language][siteMotionPaused?'resumeMotion':'pauseMotion'];
  };

  button.addEventListener('click',()=>{
    siteMotionPaused=!siteMotionPaused;
    document.documentElement.classList.toggle('motion-paused',siteMotionPaused);
    localStorage.setItem('tengze-motion-paused',String(siteMotionPaused));
    update();
    poemReelController?.syncMotion();
    entryPoemsController?.syncMotion();
  });
  update();

  return{
    setLanguage(lang){language=lang;update()}
  };
}

function initPageMotion(){
  const root=document.documentElement;
  const field=document.querySelector('.poetic-field');
  let frame=0;
  let pointerX=0;
  let pointerY=0;

  const render=()=>{
    frame=0;
    const maximum=Math.max(document.documentElement.scrollHeight-window.innerHeight,1);
    const progress=Math.min(Math.max(window.scrollY/maximum,0),1);
    root.style.setProperty('--scroll-progress',String(progress));
    if(field&&!motionQuery.matches){
      field.style.setProperty('--field-scroll',`${(-progress*16).toFixed(2)}px`);
      field.style.setProperty('--field-x',`${pointerX.toFixed(2)}px`);
      field.style.setProperty('--field-y',`${pointerY.toFixed(2)}px`);
    }
  };
  const queue=()=>{if(!frame)frame=window.requestAnimationFrame(render)};
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue,{passive:true});

  if(field&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
    window.addEventListener('pointermove',event=>{
      if(motionQuery.matches)return;
      pointerX=(event.clientX/window.innerWidth-.5)*8;
      pointerY=(event.clientY/window.innerHeight-.5)*6;
      queue();
    },{passive:true});
    document.documentElement.addEventListener('pointerleave',()=>{
      pointerX=0;
      pointerY=0;
      queue();
    });
  }

  const syncVisibility=()=>root.classList.toggle('animations-paused',document.hidden);
  document.addEventListener('visibilitychange',syncVisibility);
  motionQuery.addEventListener?.('change',()=>{
    if(motionQuery.matches&&field){
      field.style.setProperty('--field-x','0px');
      field.style.setProperty('--field-y','0px');
      field.style.setProperty('--field-scroll','0px');
    }
    queue();
  });
  render();
}

let activeLanguage='zht';
let poemReelController=null;
let poeticFieldController=null;
let motionControlController=null;
let entryPoemsController=null;

function setLanguage(language){
  const lang=copy[language]?language:'zht';
  activeLanguage=lang;
  document.documentElement.lang=lang==='zht'?'zh-Hant':lang==='zh'?'zh-CN':lang;
  document.querySelectorAll('[data-i18n]').forEach(element=>{
    const value=copy[lang][element.dataset.i18n];
    if(value!==undefined)element.textContent=value;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(element=>{
    const value=copy[lang][element.dataset.i18nAria];
    if(value!==undefined)element.setAttribute('aria-label',value);
  });
  document.querySelectorAll('[data-lang-content]').forEach(element=>{
    element.hidden=element.dataset.langContent!==lang;
  });
  document.querySelectorAll('.lang-button').forEach(button=>{
    const active=button.dataset.lang===lang;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',String(active));
  });
  if(poeticFieldController)poeticFieldController.setLanguage(lang);
  if(motionControlController)motionControlController.setLanguage(lang);
  if(entryPoemsController)entryPoemsController.setLanguage(lang);
  if(poemReelController)poemReelController.setLanguage(lang);
  updateSeoMetadata(lang);
  localStorage.setItem('tengze-language-v2',lang);
}

function detectPreferredLanguage(){
  const requested=new URLSearchParams(location.search).get('lang');
  if(copy[requested])return requested;

  const saved=localStorage.getItem('tengze-language-v2');
  if(copy[saved])return saved;

  const preferred=[...(navigator.languages||[]),navigator.language].filter(Boolean);
  for(const value of preferred){
    const language=value.toLowerCase();
    if(language.startsWith('zh')){
      if(/(?:hant|tw|hk|mo)/.test(language))return 'zht';
      if(/(?:hans|cn|sg)/.test(language))return 'zh';
      return 'zht';
    }
    if(language.startsWith('ja'))return 'ja';
    if(language.startsWith('en'))return 'en';
  }
  return 'zht';
}

function initPoemReel(){
  const root=document.querySelector('[data-poem-reel]');
  if(!root)return null;

  const lineNodes=[...root.querySelectorAll('[data-fragment-line]')];
  const sourceNode=root.querySelector('[data-fragment-source]');
  const countNode=root.querySelector('[data-fragment-count]');
  const statusNode=root.querySelector('[data-reel-status]');
  const previousButton=root.querySelector('[data-reel-prev]');
  const nextButton=root.querySelector('[data-reel-next]');
  const pauseButton=root.querySelector('[data-reel-pause]');
  let language='zh';
  let index=0;
  let timerId=0;
  let transitionId=0;
  let manualPause=false;
  let transientPause=false;

  const canAutoPlay=()=>!motionQuery.matches&&!siteMotionPaused&&!manualPause&&!transientPause&&!document.hidden;

  function updatePauseButton(){
    pauseButton.textContent=manualPause?'▶':'Ⅱ';
    pauseButton.setAttribute('aria-pressed',String(manualPause));
    pauseButton.setAttribute('aria-label',copy[language][manualPause?'resumeExcerpts':'pauseExcerpts']);
  }

  function restartTimer(){
    window.clearTimeout(timerId);
    root.classList.remove('is-cycling');
    if(canAutoPlay()){
      void root.offsetWidth;
      root.classList.add('is-cycling');
      timerId=window.setTimeout(()=>show(index+1),8500);
    }
  }

  function commit(manual){
    const collection=fragments[language]||fragments.zh;
    const fragment=collection[index];
    lineNodes.forEach((node,lineIndex)=>{
      const value=fragment.lines[lineIndex]||'';
      node.textContent=value;
      node.hidden=!value;
    });
    sourceNode.textContent=fragment.source;
    countNode.textContent=`${String(index+1).padStart(2,'0')} / ${String(collection.length).padStart(2,'0')}`;
    if(poeticFieldController)poeticFieldController.setMotif(fragmentMotifs[index]);
    root.classList.remove('is-changing');
    if(manual&&statusNode)statusNode.textContent=`${fragment.lines.join(' ')} ${fragment.source}`;
    restartTimer();
  }

  function show(next,{manual=false,instant=false}={}){
    const total=(fragments[language]||fragments.zh).length;
    index=((next%total)+total)%total;
    window.clearTimeout(timerId);
    window.clearTimeout(transitionId);
    root.classList.remove('is-cycling');
    if(!instant&&!motionQuery.matches){
      root.classList.add('is-changing');
      transitionId=window.setTimeout(()=>commit(manual),230);
    }else{
      commit(manual);
    }
  }

  previousButton.addEventListener('click',()=>show(index-1,{manual:true}));
  nextButton.addEventListener('click',()=>show(index+1,{manual:true}));
  pauseButton.addEventListener('click',()=>{
    manualPause=!manualPause;
    updatePauseButton();
    restartTimer();
  });
  root.addEventListener('pointerenter',()=>{transientPause=true;restartTimer()});
  root.addEventListener('pointerleave',()=>{transientPause=false;restartTimer()});
  root.addEventListener('focusin',()=>{transientPause=true;restartTimer()});
  root.addEventListener('focusout',event=>{
    if(!root.contains(event.relatedTarget)){transientPause=false;restartTimer()}
  });
  document.addEventListener('visibilitychange',restartTimer);
  motionQuery.addEventListener?.('change',restartTimer);

  return{
    setLanguage(lang){
      language=lang;
      updatePauseButton();
      show(index,{instant:true});
    },
    syncMotion(){restartTimer()}
  };
}

poeticFieldController=initPoeticField();
initPoemDiagrams();
entryPoemsController=initEntryPoems();
poemReelController=initPoemReel();
motionControlController=initMotionControl();
initStructuredData();

document.querySelectorAll('.lang-button').forEach(button=>{
  button.addEventListener('click',()=>{
    const url=new URL(location.href);
    url.searchParams.set('lang',button.dataset.lang);
    history.replaceState(null,'',url);
    const change=()=>setLanguage(button.dataset.lang);
    if(document.startViewTransition&&!motionQuery.matches){
      document.startViewTransition(change);
    }else{
      change();
    }
  });
});

setLanguage(detectPreferredLanguage());
document.querySelectorAll('[data-year]').forEach(node=>{node.textContent=new Date().getFullYear()});
initPageMotion();

const revealItems=[...document.querySelectorAll('.page-head,.bio,.poem,.pub-section,.gallery figure,.contact-grid')];
revealItems.forEach((item,index)=>{
  item.classList.add('reveal-item');
  item.style.setProperty('--reveal-delay',`${Math.min((index%4)*55,165)}ms`);
});
if(revealItems.length&&!motionQuery.matches&&'IntersectionObserver'in window){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:.08,rootMargin:'0px 0px -5% 0px'});
  revealItems.forEach(item=>revealObserver.observe(item));
}else{
  revealItems.forEach(item=>item.classList.add('is-visible'));
}

const galleryItems=[...document.querySelectorAll('.gallery figure')];
const lightbox=document.querySelector('.lightbox');
if(lightbox){
  const image=lightbox.querySelector('img');
  const closeButton=lightbox.querySelector('button');
  const backgroundElements=[document.querySelector('.site-header'),document.querySelector('main'),document.querySelector('.site-footer')].filter(Boolean);
  let lastTrigger=null;

  const open=figure=>{
    const source=figure.querySelector('img');
    lastTrigger=figure;
    image.src=source.src;
    image.alt=source.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
    backgroundElements.forEach(element=>{element.inert=true});
    document.body.classList.add('lightbox-open');
    closeButton.focus();
  };
  const close=()=>{
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden','true');
    backgroundElements.forEach(element=>{element.inert=false});
    document.body.classList.remove('lightbox-open');
    image.src='';
    if(lastTrigger)lastTrigger.focus();
  };

  galleryItems.forEach(figure=>{
    figure.addEventListener('click',()=>open(figure));
    figure.addEventListener('keydown',event=>{
      if(event.key==='Enter'||event.key===' '){
        event.preventDefault();
        open(figure);
      }
    });
  });
  closeButton.addEventListener('click',close);
  lightbox.addEventListener('click',event=>{if(event.target===lightbox)close()});
  lightbox.addEventListener('keydown',event=>{
    if(event.key==='Tab'){
      event.preventDefault();
      closeButton.focus();
    }
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&lightbox.classList.contains('open'))close();
  });
}
