export const site = {
  defaultLocale: 'en', name: 'Leni', email: 'leni@example.com', emailPlaceholder: true,
  cv: null, linkedIn: null, profile: {}, season: '01', seasonRange: '2026 — 27', seasonShort: '26/27',
};
export const categories = {
  "product": {
    "en": "Product",
    "zh-CN": "产品",
    "ja": "プロダクト"
  },
  "culture": {
    "en": "Culture",
    "zh-CN": "文化",
    "ja": "文化"
  },
  "design": {
    "en": "Design",
    "zh-CN": "设计",
    "ja": "デザイン"
  },
  "operations": {
    "en": "Operations",
    "zh-CN": "运营",
    "ja": "運営"
  },
  "marketing": {
    "en": "Marketing",
    "zh-CN": "市场营销",
    "ja": "マーケティング"
  }
};
export const tags = {
  "digital": {
    "en": "Digital",
    "zh-CN": "数字",
    "ja": "デジタル"
  },
  "archive": {
    "en": "Archive",
    "zh-CN": "档案",
    "ja": "アーカイブ"
  },
  "research": {
    "en": "Research",
    "zh-CN": "研究",
    "ja": "リサーチ"
  },
  "branding": {
    "en": "Branding",
    "zh-CN": "品牌",
    "ja": "ブランディング"
  }
};
export const productions = [
  {
    "id": "01",
    "slug": "encore-mate",
    "title": {
      "en": "Encore Mate"
    },
    "category": "product",
    "tags": [
      "digital"
    ],
    "tone": "white",
    "featured": true,
    "subtitle": {
      "zh-CN": "基于演出场次的同行匹配与计划设计",
      "en": "Companion matching and planning by performance",
      "ja": "公演回を軸にした同行者探しと予定の調整"
    },
    "summary": {
      "zh-CN": "Encore Mate 面向独自观演与跨城出行的成年观众，将场次、活动偏好和可用时间组织为一份同行计划。",
      "en": "Encore Mate helps adult concertgoers find company for specific parts of a show day, from dinner to the journey home.",
      "ja": "Encore Mate は、一人で公演に参加する成人や遠方からの来場者が、食事や帰路など予定の一部を共にする相手を探せるサービスの提案です。"
    },
    "ticketArt": "./shared/assets/matinee/encore-mate.svg",
    "story": {
      "type": {
        "zh-CN": "课程项目 · 团队合作",
        "en": "Group coursework",
        "ja": "授業課題・グループ制作"
      },
      "discipline": {
        "zh-CN": "产品策略 / 交互设计",
        "en": "Product strategy / UX",
        "ja": "プロダクト戦略 / UX"
      },
      "scope": {
        "zh-CN": "目标市场与用户分析\n功能架构与交互原型\n信任与安全机制设计",
        "en": "Audience analysis\nProduct flows and prototype\nTrust and safety design",
        "ja": "市場・ユーザー分析\n機能設計とプロトタイプ\n信頼と安全に関する設計"
      },
      "overview": [
        {
          "zh-CN": "同一场演唱会的两位观众，可能只在开演前有一个小时的共同安排。一位想找人一起吃饭、拍照，另一位希望结伴排队，散场后各自回家。喜欢同一位艺人，只能说明他们为什么来到这里。能否同行，还取决于双方愿意把哪一段时间留给彼此。",
          "en": "Two people going to the same concert may have just an hour in common. One wants company for dinner and photos. The other would like someone to queue with before going home separately. A shared artist explains why they are there. Their plans determine whether meeting makes sense.",
          "ja": "同じ公演に行く二人でも、予定が重なるのは開演前の一時間だけかもしれません。一人は食事と写真撮影を楽しみたい。もう一人は一緒に列に並び、終演後は別々に帰りたい。同行できるかどうかは、どの時間をどう過ごしたいかによって変わります。"
        },
        {
          "zh-CN": "Encore Mate 是面向中国内地成年观众的同行服务原型。我负责目标市场与用户需求分析，并将「同场、同程、共同活动」三个条件转化为从场次选择、同行申请到见面计划的交互流程。",
          "en": "Encore Mate is a companion-finding prototype for adult concertgoers in mainland China. I analysed the target audience and translated three considerations into the product flow: the performance, the journey and the activities people want to share.",
          "ja": "Encore Mate は中国本土の成人の観客向けに企画した同行者探しのプロトタイプです。私は市場と利用者のニーズを分析し、公演回、移動経路、一緒にしたいことの三点を、公演選択から同行申請、待ち合わせまでの操作に落とし込みました。"
        }
      ],
      "figures": [
        {
          "kind": "screens",
          "imgs": [
            "./shared/assets/matinee/e34-0.webp",
            "./shared/assets/matinee/e35-3.webp"
          ],
          "caption": {
            "zh-CN": "产品入口与演出发现",
            "en": "Entry and show discovery",
            "ja": "スタート画面と公演一覧"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "目标用户与使用情境",
            "en": "Audience and use cases",
            "ja": "対象ユーザーと利用場面"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我将独自持票的观众设为主要用户，同时考虑跨城观演者，以及习惯独自看演出、偶尔愿意与人结伴的观众。三类需求可以发生在同一个人身上，甚至随演出地点变化。",
            "en": "I prioritised solo ticket holders while considering people travelling to another city and independent fans who occasionally want company. These needs can overlap. The same person may want different arrangements depending on the venue.",
            "ja": "主な対象を一人でチケットを持つ観客とし、遠征する人や、普段は一人で楽しみながら時には同行者を求める人も想定しました。これらのニーズは重なり、同じ人でも会場によって変わります。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "在广州学生的情境设定中，困难在于从大量帖子和私信里筛出同场、也愿意提前见面的人。我据此把聚餐与拍照做成可分别选择的活动。另一位赴上海观演的年轻上班族更关心在哪里会合、散场后能否同行，因此集合区域和返程安排也需要在联系前说清楚。",
            "en": "In one scenario, a student in Guangzhou has to sift through posts to find someone free for dinner and photos. I made these activities independently selectable. A young worker travelling to Shanghai needs a meeting point and a plan for the return trip. That prompted me to surface location and travel preferences before contact.",
            "ja": "広州の学生という想定では、投稿やメッセージを読み比べて食事や撮影の相手を探す手間が課題です。そこで二つの活動を個別に選べるようにしました。上海に遠征する会社員の例では合流場所と帰り道が重要なため、連絡を取る前に希望するエリアや移動の予定を示せるようにしました。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "场次选择与参与权限",
            "en": "Sessions and access",
            "ja": "公演回と利用範囲"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "首次进入时，用户可以先以访客身份浏览。建立个人资料时，城市、交流语言和兴趣用于介绍自己。身份认证放在开启匹配功能的节点，票务认证则对应所选场次。原型以模拟状态演示两项流程，未接入真实身份或票务系统。",
            "en": "Visitors can browse before creating a profile. City, languages and interests introduce the person. Identity verification gates matching, while ticket verification relates to the selected session. Both checks are simulated in the prototype.",
            "ja": "プロフィールを作る前にゲストとして閲覧できます。都市、言語、興味をプロフィールにまとめ、マッチングには本人確認、選んだ公演回にはチケット確認を対応させました。どちらも実際の照合を行わない模擬機能です。"
          }
        },
        {
          "kind": "screens",
          "imgs": [
            "./shared/assets/matinee/e35-2.webp",
            "./shared/assets/matinee/e35-0.webp"
          ],
          "caption": {
            "zh-CN": "场次详情与模拟票务认证",
            "en": "Session details and simulated ticket check",
            "ja": "公演詳細とチケット確認のデモ"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "同一位艺人在同一座场馆连演两晚，观众仍可能没有见面的机会。因此，演出详情页需要进一步确认日期与开演时间。后续发布的同行需求始终保留这组信息，用户在修改计划时也能核对场次。",
            "en": "Two nights by the same artist at the same venue still have different audiences. Selecting a date and start time anchors the request to one performance. Those details stay visible when editing the plan.",
            "ja": "同じアーティストが同じ会場で二夜連続公演を行っても、来場日は異なります。日付と開演時刻を指定し、同行条件を編集する際にも公演回を確認できるようにしました。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "同行需求的结构化",
            "en": "Defining a shared plan",
            "ja": "同行条件の設計"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我把一次观演拆成可以单独约定的活动，包括开演前聚餐、购买周边、排队、拍照、场馆会合与散场同行。用户可以选择其中一项或多项，再填写可用时间、集合区域、人数和补充说明。",
            "en": "I divided the day into optional activities including dinner, merchandise shopping, queuing, photography, meeting at the venue and travelling home. People can choose any combination and add a time window, meeting area, group size and notes.",
            "ja": "開演前の食事、グッズ購入、整列、写真撮影、会場での合流、終演後の移動を個別に選べるようにしました。希望を組み合わせ、空き時間、集合エリア、人数、補足を記入します。"
          }
        },
        {
          "kind": "screens",
          "imgs": [
            "./shared/assets/matinee/e36-1.webp",
            "./shared/assets/matinee/e36-3.webp"
          ],
          "caption": {
            "zh-CN": "活动偏好与时间、地点约束",
            "en": "Activities, availability and meeting area",
            "ja": "活動の希望・時間帯・集合エリア"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "以原型中的 AFTER HOURS 场次为例，演出于 19:00 开始，同行时间设为 17:30 至 19:00。这个时间窗口明确了邀请的边界。两个人可以一起度过开演前的九十分钟，入场后再按各自座位分开。",
            "en": "In the AFTER HOURS example, the show begins at 19:00 and the request covers 17:30 to 19:00. The invitation lasts ninety minutes. Both people can then head to their own seats.",
            "ja": "例に挙げた AFTER HOURS は19時開演で、同行希望は17時半から19時までです。開演前の90分間だけを共にし、入場後はそれぞれの席へ向かう予定が明確になります。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "匹配申请与双向同意",
            "en": "Requests and mutual consent",
            "ja": "同行申請と相互同意"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "候选卡片将共同活动、可用时间与个人兴趣放在一起，便于比较哪一项安排真正重合。用户可以查看资料、略过或发出申请。申请发出后进入等待状态，只有接收方同意，双方才能进入私聊。",
            "en": "Candidate cards place shared activities, availability and interests together for comparison. A visitor can inspect a profile, pass or send a request. The request stays pending until the recipient accepts, at which point private chat opens.",
            "ja": "候補カードでは共通の活動、空き時間、興味を見比べられます。プロフィールの確認、見送り、申請を選べます。申請は相手が承認するまで保留となり、承認後に個別チャットが開きます。"
          }
        },
        {
          "kind": "screens",
          "imgs": [
            "./shared/assets/matinee/e40-1.webp",
            "./shared/assets/matinee/e40-0.webp"
          ],
          "caption": {
            "zh-CN": "等待确认与私聊界面",
            "en": "Pending request and private chat",
            "ja": "承認待ちと個別チャット"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "进入对话后，双方可以将商量好的安排整理成一份计划，再邀请对方确认。这里有两次独立的选择：接受交流，以及同意见面。原型通过模拟对方回应来演示两次状态变化。",
            "en": "A conversation can lead to a plan that the other person is invited to confirm. Agreeing to talk and agreeing to meet are separate decisions. The prototype simulates the other person’s responses to demonstrate both transitions.",
            "ja": "会話で決まった内容を予定にまとめ、相手に確認を依頼できます。話すことへの同意と会うことへの同意を分け、相手の応答をシミュレーションして状態の変化を示しました。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "信任机制与使用边界",
            "en": "Trust and boundaries",
            "ja": "信頼と利用上の境界"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我将同行记录分为已完成计划、确认出席、取消与核实爽约。提前取消和无故缺席对同行者造成的影响不同，保留事件类型有助于用户结合情境判断。公开场所会合、自愿分享行程、举报复核与申诉也纳入了安全方案，其中人工审核仍属于服务设想。",
            "en": "I separated completed plans, confirmed attendance, cancellations and verified no-shows. Cancelling in advance and failing to appear have different consequences. The safety proposal also covers public meeting places, optional itinerary sharing, report review and appeals. Human moderation remains a service concept.",
            "ja": "同行履歴は計画の完了、出席確認、キャンセル、確認済みの無断欠席に分けました。事前の取り消しと無断欠席では相手への影響が異なるためです。公共の場での合流、任意の予定共有、通報の審査と異議申し立ても提案し、人による審査は構想段階です。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "票券语言与观演档案",
            "en": "Ticket design and concert history",
            "ja": "チケット表現と鑑賞記録"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "票券贯穿演出发现与个人档案。首页把日期、地点和演出名称排成票面，选择演出时以撕票动效进入详情。到了观演历史页，相同的票面结构用来保存看过的演出。信息的用途从决定下一次出发，转为辨认过去的某个夜晚。",
            "en": "A ticket links discovery to the personal archive. On the home screen, a tear animation opens the details of an upcoming performance. The archive uses the same arrangement of title, venue and date to recognise a night already spent there.",
            "ja": "公演一覧と個人の記録をチケットの形で結びました。一覧では券を切る動きで詳細を開き、履歴では同じ配置の公演名、会場、日付から、かつて訪れた夜を振り返れます。"
          }
        },
        {
          "kind": "screens",
          "imgs": [
            "./shared/assets/matinee/e39-1.webp",
            "./shared/assets/matinee/e39-0.webp"
          ],
          "caption": {
            "zh-CN": "添加演出与个人票根收藏",
            "en": "Adding a show and archiving ticket stubs",
            "ja": "公演の追加と半券のコレクション"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "原型评估",
            "en": "Prototype evaluation",
            "ja": "プロトタイプの評価"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "当前原型使用示例演出与模拟回应。下一步需要检验的是，用户能否在发出申请前准确说出双方重合的时间和活动，以及能否区分「接受聊天」和「确认见面」。这两项任务可以用于后续可用性测试，判断哪些信息仍需提前呈现。",
            "en": "The prototype uses sample shows and simulated responses. A usability study could ask people to identify the shared time and activities before sending a request, then distinguish permission to chat from confirmation of a meeting. Both tasks would reveal what information needs to appear earlier.",
            "ja": "現段階では架空の公演と模擬応答を使っています。今後は、申請前に共通の時間と活動を説明できるか、チャットの承認と待ち合わせの確定を区別できるかを検証し、早い段階で示すべき情報を見直します。"
          }
        },
        {
          "kind": "website",
          "url": "https://kkr917.github.io/encore-mate/",
          "text": {
            "zh-CN": "复制产品原型链接",
            "en": "Copy prototype link",
            "ja": "プロトタイプのリンクをコピー"
          }
        }
      ]
    }
  },
  {
    "id": "261002",
    "slug": "the-hidden-game-case-analysis",
    "title": {
      "en": "The Hidden Game",
      "zh-CN": "The Hidden Game",
      "ja": "The Hidden Game"
    },
    "subtitle": {
      "zh-CN": "体育商业的案例拆解",
      "en": "A case analysis of the sports business",
      "ja": "スポーツビジネスのケース分析"
    },
    "category": "marketing",
    "tags": [
      "research"
    ],
    "tone": "lavender",
    "summary": {
      "zh-CN": "以《The Hidden Game》为材料的体育商业案例分析：五条关键趋势、F1 与 Netflix 的转播合作、国际化过程中的赞助决策，以及数字工具与人工智能如何帮助品牌评估赞助效果。",
      "en": "A case analysis of the sports business built on The Hidden Game: five key trends, the Formula One and Netflix partnership, sponsorship decisions during internationalisation, and how digital tools and AI let a brand judge what a sponsorship actually delivers.",
      "ja": "『The Hidden Game』を素材にしたスポーツビジネスのケース分析。五つの主要トレンド、F1とNetflixの提携、国際展開におけるスポンサー判断、そしてデジタルツールとAIがスポンサー効果の評価をどう助けるかを論じます。"
    },
    "legacySlug": "the-hidden-game",
    "ticketArt": "./shared/assets/matinee/the-hidden-game.svg",
    "story": {
      "type": {
        "zh-CN": "课程论文 · 个人作业",
        "en": "Coursework essay",
        "ja": "授業レポート・個人作業"
      },
      "disciplineLabel": {
        "zh-CN": "写作范围",
        "en": "Writing scope",
        "ja": "執筆範囲"
      },
      "discipline": {
        "zh-CN": "案例分析 / 商业写作",
        "en": "Case analysis / Business writing",
        "ja": "ケース分析 / ビジネス文章"
      },
      "figures": [
        {
          "kind": "heading",
          "text": {
            "en": "1. Five Key Trends in the Sports Business",
            "zh-CN": "1. 体育商业的五条关键趋势",
            "ja": "1. スポーツビジネスにおける五つの主要トレンド"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Transversality refers to the links between sport and industries such as media, finance and health care. These relationships allow sports organisations to obtain funds, expertise and communication channels, and also bring new audiences and opportunities for partners to apply their own services.",
            "zh-CN": "跨界（transversality）指体育与媒体、金融、医疗等产业之间的联结。这些关系让体育组织获得资金、专业能力和传播渠道，同时也为合作方带来新的受众，以及把自身服务落地的机会。",
            "ja": "トランスバーサリティとは、スポーツとメディア、金融、医療などの産業との結びつきを指す。こうした関係はスポーツ組織に資金、専門知識、伝達のチャネルをもたらすと同時に、パートナー企業に新たな観客と自社サービスを展開する機会をもたらす。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Internationalization allows sports organisations to reach audiences beyond their original fan base. Leagues and teams can reach overseas spectators by adapting competition formats, holding competitions in other countries, and adjusting event schedules.",
            "zh-CN": "国际化让体育组织触达原有球迷群体之外的受众。联赛与球队可以通过调整赛制、在海外举办比赛、调整赛事日程，接触海外观众。",
            "ja": "国際化は、スポーツ組織が元来のファン層の外側にいる観客に届くことを可能にする。リーグやチームは、競技形式を調整し、海外で大会を開催し、日程を調整することで、海外の観客に到達できる。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Professionalization is reflected in the changes in the financing and management methods of sports organisations. Professional managers and institutional investors play a greater role, and venue investment also enables sports organisations to carry out activities beyond match days.",
            "zh-CN": "专业化体现在体育组织融资与管理方式的变化上。职业经理人与机构投资者发挥更大的作用，场馆投资也让体育组织得以在比赛日之外开展活动。",
            "ja": "専門化は、スポーツ組織の資金調達と経営手法の変化に表れる。プロの経営者や機関投資家の役割が大きくなり、スタジアムへの投資によって、スポーツ組織は試合日以外にも活動を行えるようになる。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Digital Transformation and AI have changed the way sports organisations operate and how fans follow sport. Streaming media and social media give fans more access to content, and data analysis and artificial intelligence support decision-making in performance, operations and marketing.",
            "zh-CN": "数字化转型与人工智能改变了体育组织的运作方式，也改变了球迷追随体育的方式。流媒体与社交媒体让球迷接触到更多内容，数据分析与人工智能则在竞技表现、运营与营销上支撑决策。",
            "ja": "デジタル化とAIは、スポーツ組織の運営のしかたと、ファンがスポーツを追う方法を変えた。ストリーミングとSNSはファンが触れられるコンテンツを増やし、データ分析と人工知能は競技パフォーマンス、運営、マーケティングの意思決定を支える。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "A Sustainable Future for the Sports Industry covers environmental responsibility and social participation. The case illustrates this trend through more environmentally friendly venues, support for women's sports, and community projects.",
            "zh-CN": "体育产业的可持续未来涵盖环境责任与社会参与。这个案例通过更环保的场馆、对女子体育的支持以及社区项目来说明这一趋势。",
            "ja": "スポーツ産業の持続可能な未来は、環境への責任と社会的参加を扱う。このケースは、より環境に配慮したスタジアム、女子スポーツへの支援、地域プロジェクトを通じてこのトレンドを示している。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "en": "2. Media and Entertainment: Formula One and Netflix",
            "zh-CN": "2. 媒体与娱乐：一级方程式与 Netflix",
            "ja": "2. メディアとエンタメ：F1とNetflix"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Formula 1: Drive to Survive shows how a racing season can become a documentary series in its own right. Formula One (F1) provides the competition and access to drivers and teams, while Netflix brings their stories to a streaming audience. The series borrows from reality television by following drivers and teams on and off the track. New viewers can follow a driver’s story before learning the rules, while existing fans can see what rarely appears in a live broadcast.",
            "zh-CN": "《Formula 1: Drive to Survive》说明，一个赛季本身就能成为一部纪录片。一级方程式（F1）提供比赛，以及接触车手与车队的机会，Netflix 则把他们的故事带给流媒体观众。这部系列片借鉴真人秀的做法，跟拍车手与车队在赛道内外。新观众可以先跟着一位车手的故事走，再慢慢了解规则；老观众则能看到直播里很少出现的东西。",
            "ja": "『Formula 1: Drive to Survive』は、一つのシーズンがそれ自体でドキュメンタリー作品になり得ることを示した。F1はレースと、ドライバーやチームへのアクセスを提供し、Netflixはその物語をストリーミングの観客に届ける。このシリーズはリアリティ番組の手法を用い、ドライバーとチームをコースの内外で追いかける。新しい観客はルールを学ぶ前にドライバーの物語を追うことができ、既存のファンは生中継ではほとんど見られないものを見ることができる。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Netflix gains a series with a story that continues to develop with each race. F1 gains another way to introduce new viewers to the championship and keep existing fans interested between races. Similar cooperation can follow a team's whole season to show how it copes with setbacks and makes decisions. Highlighting conflicts can make the story more attractive, but it may also make the audience misunderstand the relationship between the drivers. For example, Max Verstappen raised this concern in an interview with the Associated Press in 2021. He said he chose not to take part in the series that season because he believed it presented rivalries that did not exist.",
            "zh-CN": "Netflix 得到一部随着每场比赛继续发展的系列片。F1 则多了一种把新观众引入锦标赛、并在比赛间隙维持老观众兴趣的方式。类似的合作也可以跟拍一支球队的整个赛季，呈现它如何应对挫折、如何做决定。突出冲突能让故事更有吸引力，但也可能让观众误解车手之间的关系。例如 Max Verstappen 在 2021 年接受美联社采访时提出了这一担忧。他说，自己那一年选择不参与该系列片，因为他认为片子呈现了并不存在的对立。",
            "ja": "Netflixは、レースごとに物語が展開し続けるシリーズを得る。F1は、新しい観客を選手権に引き入れ、レースの合間も既存のファンの関心を保つもう一つの手段を得る。同様の協業は、チームのシーズン全体を追い、挫折にどう対応し、どう意思決定するかを描くこともできる。対立を強調すれば物語は魅力的になるが、観客がドライバー同士の関係を誤解するおそれもある。たとえばマックス・フェルスタッペンは2021年、AP通信のインタビューでこの懸念を口にした。彼は、存在しないライバル関係を描いていると考えるため、そのシーズンはシリーズへの参加を見送ったと語った。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Monteiro and Rodriguez Valero pointed out that after the release of the series, F1 received more attention, and the broadcast rights fee paid by ESPN at the next renewal also increased. The case has not determined how much of the increase in the rights fee can be attributed to the series. To evaluate whether this cooperation has helped F1 cultivate long-term audiences, it would be useful to know how many viewers watched a race for the first time after seeing the series and whether they kept watching.",
            "zh-CN": "Monteiro 与 Rodriguez Valero 指出，系列片播出之后，F1 获得了更多关注，ESPN 在下一次续约时支付的转播权费用也有所上升。这个案例并未确定，转播权费用的增长中有多少可以归因于该系列片。要评估这项合作是否帮助 F1 培养了长期观众，还需要知道：有多少观众是在看过系列片之后第一次观看比赛，以及他们是否持续观看。",
            "ja": "MonteiroとRodriguez Valeroは、シリーズの公開後にF1への注目が高まり、次回の契約更新でESPNが支払う放送権料も増加したと指摘している。このケースは、放送権料の増加分のうちどれだけをシリーズに帰属させられるかを特定していない。この協業がF1の長期的な観客育成に寄与したかを評価するには、シリーズを見た後に初めてレースを観た観客が何人いたのか、そしてその後も視聴を続けたのかを知る必要がある。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "en": "3. Internationalization and Global Sponsorship Decisions",
            "zh-CN": "3. 国际化与全球赞助决策",
            "ja": "3. 国際化とスポンサー判断"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "When sports organisations expand overseas, they will face audiences with different viewing habits. F1 introduced the shorter Sprint format in 2021, giving fans another way to watch competitive action during a race weekend. The case regards this as a response to the audience's preference for shorter events. The attractiveness of the Sprint format in each market needs to be evaluated separately.",
            "zh-CN": "体育组织向海外扩张时，会面对观看习惯不同的受众。F1 在 2021 年推出更短的冲刺赛（Sprint）赛制，让球迷在比赛周末多一种观看竞技的方式。案例把这视为对受众偏好更短赛事的一种回应。冲刺赛在各个市场的吸引力需要分别评估。",
            "ja": "スポーツ組織が海外に展開するとき、視聴習慣の異なる観客と向き合うことになる。F1は2021年に短縮版のスプリント形式を導入し、レースウィークエンドに競技を観る別の方法をファンに提供した。ケースはこれを、より短い競技を好む観客の嗜好への対応と位置づけている。スプリント形式の魅力は市場ごとに個別に評価する必要がある。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Scheduling also involves a trade-off. The case describes how La Liga adjusted kick-off times to reach overseas viewers and how this affected local fan engagement. The case also discusses how Saudi Arabia's sports investment created opportunities for international cooperation, and at the same time triggered criticism of its use of sports to improve its national image.",
            "zh-CN": "赛程安排同样涉及取舍。案例描述了西甲如何调整开球时间以触达海外观众，以及这如何影响本地球迷的参与。案例还讨论了沙特的体育投资如何创造国际合作机会，同时又如何因借体育改善国家形象而引发批评。",
            "ja": "日程の調整にもトレードオフが伴う。ケースは、ラ・リーガが海外の視聴者に届くためにキックオフ時間を調整したこと、そしてそれが地元ファンの関与にどう影響したかを描いている。また、サウジアラビアのスポーツ投資が国際協力の機会を生む一方で、国家イメージの向上にスポーツを利用しているとして批判を招いたことも論じている。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Before signing the contract, the brand should clarify the audience it wants to reach in each key market and understand how they follow the sport. If the local live broadcast time is inconvenient, the right to distribute short clips locally may be more useful than additional exposure during the live broadcast. The brand should also consider how audiences in these markets will view its association with the event and its partners.",
            "zh-CN": "签约之前，品牌应当明确它在各个关键市场想触达的受众，并了解他们如何追随这项运动。如果当地直播时间不方便，在当地分发短视频的权利，可能比直播中的额外曝光更有用。品牌也应考虑，这些市场的受众会如何看待它与赛事及其合作方之间的关联。",
            "ja": "契約に署名する前に、ブランドは主要市場ごとに到達したい観客を明確にし、彼らがそのスポーツをどう追っているかを理解すべきである。現地の生中継の時間が不便であれば、生中継での追加露出よりも、短いクリップを現地で配信する権利のほうが有用かもしれない。ブランドはまた、これらの市場の観客が、自社とイベントおよびそのパートナーとの結びつきをどう見るかも考慮すべきである。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "In F1,a team sponsorship may derive part of its value from a driver’s appeal in the target market. In a Sky interview reported by Motorsport.com, Toto Wolff linked the departure of two sponsors to Mercedes' decision to replace Lewis Hamilton with Kimi Antonelli, while other partners chose to stay. The report did not explain which sponsorship rights each brand valued. However, if the brand originally planned to use a driver to reach fans in a specific market, it may re-evaluate the entire team sponsorship. Before renewing the contract, the brand should judge how much the original promotion plan can be implemented, and whether the team itself can continue to reach the audience it wants.",
            "zh-CN": "在 F1 中，一支车队的赞助价值，可能部分来自车手在目标市场的影响力。在 Motorsport.com 报道的一次 Sky 采访中，Toto Wolff 把两家赞助商的离开，与 Mercedes 决定用 Kimi Antonelli 替换 Lewis Hamilton 联系在一起，而其他合作方选择了留下。该报道没有说明，每个品牌看重的是哪些赞助权益。不过，如果品牌原本计划借某位车手触达特定市场的球迷，它可能会重新评估整个车队赞助。续约之前，品牌应当判断：原有的推广计划还能实现多少，以及车队本身是否仍能触达它想要的受众。",
            "ja": "F1では、チームスポンサーの価値の一部が、ターゲット市場におけるドライバーの訴求力に由来する場合がある。Motorsport.comが報じたSkyのインタビューで、トト・ヴォルフは2社のスポンサーの離脱を、メルセデスがルイス・ハミルトンをキミ・アントネッリに交代させる決定と結びつけた。一方で、他のパートナーは残留を選んだ。報道は、各ブランドがどのスポンサー権利を重視したかを説明していない。しかし、ブランドがもともと特定市場のファンに届くためにドライバーを活用する計画だったなら、チームスポンサー全体を再評価する可能性がある。契約を更新する前に、ブランドは当初の販促計画をどこまで実行できるのか、チーム自体が望む観客に届き続けられるのかを判断すべきである。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "en": "4. Digital Technology, AI and Sponsorship Evaluation",
            "zh-CN": "4. 数字技术、AI 与赞助评估",
            "ja": "4. デジタル技術、AI、スポンサー評価"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "The case introduces how F1 teams use RaceWatch to analyse real-time telemetry data and simulate changing race conditions. Engineers and strategists can use this information to adjust their decisions during the competition. A commercial example of artificial intelligence is to recommend personalised race highlights or merchandise to fans according to their preferences. By providing a service that fans use, a technology sponsor can give them first-hand experience of what the company offers.",
            "zh-CN": "案例介绍了 F1 车队如何使用 RaceWatch 分析实时遥测数据、模拟不断变化的比赛状况。工程师与策略人员可以据此在比赛中调整决策。人工智能的一个商业例子，是按球迷的偏好为其推荐个性化的比赛集锦或商品。通过提供球迷真正会用的服务，技术类赞助商能让球迷亲身感受这家公司提供的东西。",
            "ja": "ケースは、F1チームがRaceWatchを使ってリアルタイムのテレメトリーデータを分析し、変化するレース状況をシミュレーションする方法を紹介している。エンジニアやストラテジストはこの情報をもとに、競技中に判断を調整できる。人工知能の商業的な例は、ファンの好みに合わせて個別化したレースハイライトやグッズを推薦することである。ファンが実際に使うサービスを提供することで、テクノロジー系スポンサーは自社の提供価値をファンに直接体験してもらえる。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Digital tools can help sponsors measure what the audience does after seeing the content. Suppose a sponsor uses a team’s behind-the-scenes clips to promote products in a certain market. It can count how many people in the target audience watch the clips, how many people visit the product page through the campaign link, and how many people redeem the discount. Artificial intelligence can help classify fans' feedback by theme, and also identify the differences in the reactions of different audience groups. A redemption through the campaign link shows how a customer responded, but some customers might have bought the product anyway.",
            "zh-CN": "数字工具可以帮助赞助商衡量，受众在看到内容之后做了什么。假设某赞助商使用车队的幕后片段，在某个市场推广产品。它可以统计：目标受众中有多少人看了片段、有多少人通过活动链接访问了产品页、有多少人兑换了折扣。人工智能可以帮助按主题为球迷的反馈分类，也能识别不同受众群体在反应上的差异。通过活动链接完成兑换，说明顾客做出了回应，但有些顾客本来也会购买该产品。",
            "ja": "デジタルツールは、スポンサーがコンテンツを見た後に観客が何をしたかを測定する助けになる。あるスポンサーが、特定市場で製品を宣伝するためにチームの舞台裏映像を使うとしよう。ターゲット観客のうち何人が映像を視聴したか、何人がキャンペーンリンクから製品ページを訪れたか、何人が割引を利用したかを数えられる。人工知能はファンの反応をテーマ別に分類し、観客層ごとの反応の違いを識別するのにも役立つ。キャンペーンリンク経由の利用は顧客の反応を示すが、そもそも購入する予定だった顧客もいる。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "To estimate the additional purchases generated by the campaign, the brand can compare the changes in purchasing behaviour between the exposed audience and a similar group that did not see it. A concurrent promotion may still affect the comparison results. Brands also need to confirm whether they have the right to link viewing data with purchase records. Digital tools and artificial intelligence can make it easier to analyse the audience's response. The quality of the data and the choice of comparison group determine the extent to which the sponsor can judge the contribution of the campaign.",
            "zh-CN": "要估算这场活动带来的增量购买，品牌可以比较接触过内容的受众，与一个相似但没看到内容的群体，在购买行为上的变化。同期进行的其他促销，仍然可能影响比较结果。品牌还需要确认，自己是否有权把观看数据与购买记录关联起来。数字工具与人工智能可以让分析受众反应变得更容易。数据质量与对照组的选择，决定了赞助商能在多大程度上判断这场活动的贡献。",
            "ja": "キャンペーンが生んだ追加購入を見積もるには、ブランドは接触した観客と、接触しなかった類似のグループとの購買行動の変化を比較できる。同時期の別の販促が比較結果に影響することもある。ブランドはまた、視聴データと購買記録を結びつける権利があるかを確認する必要がある。デジタルツールと人工知能は観客の反応の分析を容易にする。データの品質と比較グループの選び方が、スポンサーがキャンペーンの貢献をどこまで判断できるかを決める。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "en": "Conclusion",
            "zh-CN": "结论",
            "ja": "結論"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Media partnerships can provide the audience with a new way to follow sports events. As sports organisations expand into the international market, sponsors need to judge which audiences they can reach and which sponsorship rights help them reach those audiences. The value of a sponsorship depends on the extent to which it achieves these goals and whether the brand can convincingly measure the contribution of the partnership.",
            "zh-CN": "媒体合作可以为受众提供一种追随体育赛事的新方式。随着体育组织向国际市场扩张，赞助商需要判断，自己能够触达哪些受众，以及哪些赞助权益有助于触达这些受众。一项赞助的价值，取决于它在多大程度上实现了这些目标，以及品牌能否有说服力地衡量这项合作的贡献。",
            "ja": "メディアとの提携は、観客にスポーツイベントを追う新しい方法を提供できる。スポーツ組織が国際市場へ拡大するにつれ、スポンサーは、どの観客に届けるのか、どのスポンサー権利がその到達を助けるのかを見極める必要がある。スポンサーシップの価値は、こうした目標をどこまで達成できるか、そしてブランドが提携の貢献を説得力をもって測定できるかどうかにかかっている。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "en": "References",
            "zh-CN": "参考文献",
            "ja": "参考文献"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "The Associated Press. (2021). F1ying Dutchman’s exclusive AP interview goes viral.",
            "zh-CN": "The Associated Press. (2021). F1ying Dutchman’s exclusive AP interview goes viral.",
            "ja": "The Associated Press. (2021). F1ying Dutchman’s exclusive AP interview goes viral."
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Monteiro, F., & Rodriguez Valero, I. (2025). The Hidden Game: Uncovering the Business of Sports. INSEAD background note, 01/2025-6963.",
            "zh-CN": "Monteiro, F., & Rodriguez Valero, I. (2025). The Hidden Game: Uncovering the Business of Sports. INSEAD background note, 01/2025-6963.",
            "ja": "Monteiro, F., & Rodriguez Valero, I. (2025). The Hidden Game: Uncovering the Business of Sports. INSEAD background note, 01/2025-6963."
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Motorsport.com. (2026, November 2). Toto Wolff: Two sponsors left Mercedes after promoting Kimi Antonelli into F1.",
            "zh-CN": "Motorsport.com. (2026, November 2). Toto Wolff: Two sponsors left Mercedes after promoting Kimi Antonelli into F1.",
            "ja": "Motorsport.com. (2026, November 2). Toto Wolff: Two sponsors left Mercedes after promoting Kimi Antonelli into F1."
          }
        }
      ]
    }
  },
  {
    "id": "261003",
    "slug": "tai-kwun-digital-marketing",
    "title": {
      "en": "Tai Kwun",
      "zh-CN": "Tai Kwun",
      "ja": "Tai Kwun"
    },
    "subtitle": {
      "en": "An evaluation of digital marketing technology at Tai Kwun",
      "zh-CN": "大馆数字营销技术的应用与成效评估",
      "ja": "大館におけるデジタルマーケティング技術の評価"
    },
    "category": "marketing",
    "tags": [
      "research"
    ],
    "tone": "dark",
    "summary": {
      "en": "A field evaluation of digital marketing at Tai Kwun: what arts technology, QR codes and the membership programme each solve, and where the visitor journey breaks. It ends with a QR-based activity recommendation service and a method for testing whether it works.",
      "zh-CN": "对香港大馆数字营销的实地评估：艺术科技、二维码与会员计划各自解决了什么，参观动线又在哪里断开。最后提出一项基于二维码的活动推荐服务，并给出检验其成效的方法。",
      "ja": "香港・大館のデジタルマーケティングを現地で評価したレポート。アートテクノロジー、QRコード、会員プログラムがそれぞれ何を解決し、来館者の流れがどこで途切れるのかを検討します。最後に、QRコードを使ったイベント提案サービスと、その効果を確かめる方法を提示します。"
    },
    "legacySlug": "creator-operations",
    "ticketArt": "./shared/assets/matinee/creator-operations.svg",
    "story": {
      "type": {
        "en": "Coursework essay",
        "zh-CN": "课程论文 · 个人作业",
        "ja": "授業レポート・個人作業"
      },
      "disciplineLabel": {
        "en": "Writing scope",
        "zh-CN": "写作范围",
        "ja": "執筆範囲"
      },
      "discipline": {
        "en": "Evaluation and proposal",
        "zh-CN": "评估与提案",
        "ja": "評価と提案"
      },
      "figures": [
        {
          "kind": "heading",
          "text": {
            "en": "1. Application and effectiveness of existing digital marketing technology",
            "zh-CN": "1. 数字营销的应用与成效",
            "ja": "1. 既存デジタルマーケティング技術の活用と効果"
          }
        },
        {
          "kind": "heading",
          "text": {
            "en": "1.1 Art Technology and Cultural Experience",
            "zh-CN": "1.1 艺术科技与文化体验",
            "ja": "1.1 アートテクノロジーと文化体験"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Tai Kwun uses Arts Tech to present historical and cultural content. In the former Central Magistracy, electronic screens display historical information through images and videos, and provide additional information about the history of the building. These screens serve as digital touchpoints that support digital cultural education. However, some of the display content is similar to ordinary image slideshows, which does not particularly encourage me to explore the relevant history further. Instead, I relied more on the tour guide's explanations and printed materials to understand the historical background.",
            "zh-CN": "大馆用艺术科技来呈现历史与文化内容。在旧中央裁判司署，电子屏幕以图像和影像展示历史信息，并补充这栋建筑的历史。这些屏幕成为支持数字文化教育的触点。不过，部分展示内容更接近普通的图片幻灯片，并未特别促使我进一步探究相关历史。我反而更多依靠导览讲解和印刷材料来理解历史背景。",
            "ja": "大館はアートテクノロジーを用いて歴史や文化の内容を提示しています。旧中央裁判司署では、電子スクリーンが画像や映像で歴史情報を映し、建物の来歴について補足情報を提供しています。このスクリーンはデジタル文化教育を支える接点になっています。ただし、展示内容の一部は通常のスライドショーに近く、関連する歴史をさらに調べようという気持ちにはあまりつながりませんでした。むしろ、歴史的背景の理解にはガイドの説明や印刷物に頼ることが多くなりました。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "This shows that digital display can effectively convey information, but it may not create emotional participation. In a non-commercial cultural environment, the purpose of art technology should not only be to change the medium of presentation of information, but its value also depends on whether it can improve the cultural experience of visitors.",
            "zh-CN": "这说明数字展示能有效传达信息，却未必能带来情感层面的参与。在非商业的文化环境中，艺术科技的目的不应只是改变信息的呈现媒介，它的价值还取决于能否改善参观者的文化体验。",
            "ja": "つまり、デジタル展示は情報を効果的に伝えられますが、感情的な参加を生むとは限りません。非商業的な文化環境では、アートテクノロジーの目的は情報の提示媒体を変えることだけではなく、来館者の文化的体験をより良くできるかどうかにその価値がかかっています。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "en": "1.2 QR code and online and offline integrated marketing",
            "zh-CN": "1.2 二维码与线上线下整合营销",
            "ja": "1.2 QRコードとオンライン・オフライン統合"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Tai Kwun uses QR codes on printed materials to connect visitors with online information, including daily activities, guided tour bookings and self-guided routes. This allows visitors to access updated information more easily. During my field trip, I was particularly impressed by the brochures. Their graphic design, printing quality and paper texture matched Tai Kwun's artistic atmosphere. However, I noticed that information about exhibitions, performances and other services was spread across different brochures, with QR codes linking to separate pages. This works well for visitors who already have a plan, but those visiting casually may need to look through several brochures before finding something interesting.",
            "zh-CN": "大馆在印刷品上使用二维码，把参观者与线上信息连起来，包括每日活动、导览预约和自助路线。这让参观者更容易获取更新的信息。实地考察时，宣传册给我留下的印象尤其深：平面设计、印刷质量和纸张质感都与大馆的艺术氛围相称。不过我也注意到，展览、演出和其他服务的信息分散在不同的宣传册中，二维码分别指向不同页面。这对已有计划的参观者很有效，但随意到访的人可能要翻好几本宣传册才找到感兴趣的内容。",
            "ja": "大館は印刷物にQRコードを載せ、日々のイベント、ガイドツアーの予約、セルフガイドのルートなど、オンラインの情報へ来館者をつないでいます。これにより、更新された情報を得やすくなっています。現地調査では、パンフレットが特に印象に残りました。グラフィックデザイン、印刷の質、紙の質感が大館の芸術的な雰囲気に合っていました。一方で、展覧会や公演、その他のサービスの情報は複数のパンフレットに分かれており、QRコードもそれぞれ別のページにつながっていることに気づきました。すでに予定を決めている来館者には有効ですが、ふらりと訪れた人は興味のある内容を見つけるまで何冊も見る必要がありそうです。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "I think this creates a gap in the customer journey. Attractive brochures can catch visitors' attention, but this does not necessarily encourage them to scan the codes or join activities. While QR codes help connect offline and online marketing, scattered information may limit their effectiveness in encouraging spontaneous participation.",
            "zh-CN": "我认为这造成了顾客旅程中的断点。精美的宣传册能吸引参观者的注意，却不一定促使他们扫码或参与活动。二维码确实有助于连接线下与线上营销，但分散的信息可能限制它们在促发即时参与上的效果。",
            "ja": "これはカスタマージャーニーに切れ目を生んでいると考えます。魅力的なパンフレットは来館者の注意を引きますが、それがQRコードの読み取りやイベント参加につながるとは限りません。QRコードはオフラインとオンラインのマーケティングをつなぐ助けになりますが、情報が分散していると、自発的な参加を促す効果は限られるでしょう。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "en": "1.3 Mobile Application and Loyalty Marketing",
            "zh-CN": "1.3 移动应用与会员营销",
            "ja": "1.3 モバイルアプリとロイヤルティ"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Tai Kwun's official app and TK FAN membership programme provide event information and membership benefits, helping maintain visitor relationships and encourage repeat visits.",
            "zh-CN": "大馆的官方应用与 TK FAN 会员计划提供活动信息和会员权益，有助于维系参观者关系并鼓励再次到访。",
            "ja": "大館の公式アプリと TK FAN 会員プログラムは、イベント情報と会員特典を提供し、来館者との関係を保ち、再訪を促すのに役立っています。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "However, their usefulness depends on visitors' needs. People planning to attend exhibitions may be willing to use these services, while those visiting for coffee or a walk may not want to download an app. Although these tools support loyalty marketing, they may be less effective at encouraging casual visitors to join activities spontaneously. This is based on possible visitor behaviour rather than the app's actual performance.",
            "zh-CN": "不过，它们的用处取决于参观者的需求。打算看展的人可能愿意使用这些服务，而只是来喝咖啡或散步的人未必想下载一个应用。尽管这些工具支持会员营销，但在促使随意到访者自发参与活动方面，效果可能较弱。这一判断基于参观者可能的行为，而不是应用的实际表现。",
            "ja": "ただし、その有用性は来館者のニーズによります。展覧会を見る予定のある人はこうしたサービスを利用するかもしれませんが、コーヒーや散歩のために訪れた人はアプリをダウンロードしたくないかもしれません。これらのツールはロイヤルティ・マーケティングを支えますが、ふらりと訪れた人の自発的な参加を促す効果は弱い可能性があります。これは実際のアプリの成果ではなく、来館者の行動についての推測に基づくものです。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "en": "2. A New Digital Marketing Proposal",
            "zh-CN": "2. 一项新的数字营销提案",
            "ja": "2. 新たなデジタルマーケティング提案"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "To encourage visitors to stay longer, I propose a QR code-based cultural activity recommendation service for people without a fixed visit plan. Small cards could be placed in participating cafes, restaurants and rest areas, following Tai Kwun's existing visual style with a message such as \"Discover Current and Upcoming Events\". Each QR code would open the same mobile-friendly website. Based on the scanning location and current time, the page would recommend three to five nearby activities, such as exhibitions, upcoming performances or heritage experiences. Each recommendation would show walking distance, estimated duration, price and admission requirements. Visitors would not need to download an app or register.",
            "zh-CN": "为了让参观者停留更久，我提出一项基于二维码的文化活动推荐服务，面向没有固定参观计划的人。小卡片可以放在参与合作的咖啡厅、餐厅和休息区，沿用大馆现有的视觉风格，并写上类似「发现正在发生与即将开始的活动」的提示。每个二维码都打开同一个适配手机的网站。页面根据扫码位置和当前时间，推荐三到五个附近的活动，例如展览、即将开场的演出或历史体验。每条推荐都标出步行距离、预计时长、价格和入场要求。参观者无需下载应用或注册。",
            "ja": "来館者の滞在時間を延ばすために、訪問の予定を決めていない人に向けた、QRコードを使った文化イベントのレコメンドサービスを提案します。協力店のカフェやレストラン、休憩エリアに小さなカードを置き、大館の既存のビジュアルに合わせて「開催中・近日開催のイベントを見つける」といった文言を添えます。QRコードはどれも同じスマートフォン向けサイトを開きます。読み取った場所と現在時刻に基づき、近くのイベントを3〜5件（展覧会、これから始まる公演、歴史体験など）提示します。各候補には徒歩距離、所要時間の目安、料金、入場条件を表示します。アプリのダウンロードや登録は不要です。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Unlike existing activity catalogues, this service would help visitors make decisions during their visit rather than plan ahead. For example, someone finishing coffee might discover a free performance starting nearby in twenty minutes and decide to stay. The idea also keeps the appeal of Tai Kwun's printed materials while bringing activity information together in one place.",
            "zh-CN": "与现有的活动目录不同，这项服务帮助参观者在到访过程中做决定，而不是提前规划。例如，喝完咖啡的人可能发现附近二十分钟后有一场免费演出，于是决定留下来。这个想法也保留了大馆印刷品的吸引力，同时把活动信息集中到一处。",
            "ja": "既存のイベント一覧とは異なり、このサービスは事前の計画ではなく、滞在中の判断を助けます。たとえば、コーヒーを飲み終えた人が、近くで20分後に無料の公演が始まることに気づき、滞在を延ばすことを決めるかもしれません。大館の印刷物の魅力を保ちながら、イベント情報を一か所にまとめる狙いもあります。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "en": "Tai Kwun could evaluate the proposal through a small-scale A/B test, randomly directing QR code users to either the existing activity catalogue or the new recommendation page. Comparing click-through rates would help measure online engagement. A voluntary exit survey could also collect visitors' reported stay time and participation in additional activities. This would show whether the service encourages longer visits and, more importantly, greater cultural participation.",
            "zh-CN": "大馆可以通过小规模 A/B 测试来评估这个提案：把扫码用户随机导向现有的活动目录或新的推荐页面，比较点击率即可衡量线上参与。还可以做自愿的离场问卷，收集参观者自述的停留时长和额外活动参与情况。这样就能看出这项服务是否促成了更长的停留，更重要的是，是否带来了更多的文化参与。",
            "ja": "この提案は、小規模なA/Bテストで評価できます。QRコードの利用者を既存のイベント一覧と新しいレコメンドページにランダムに振り分け、クリック率を比較すれば、オンラインでの反応を測れます。退館時の任意アンケートで、滞在時間や追加参加の実態を尋ねることもできます。これにより、滞在時間が延びたか、さらに重要な点として、文化的な参加が増えたかを確認できます。"
          }
        }
      ]
    }
  },
  {
    "id": "261001",
    "slug": "day-at-the-palace",
    "title": {
      "en": "A Day Working at the Palace"
    },
    "subtitle": {
      "zh-CN": "香港故宫文化博物馆 · 角色体验与互动推广设计",
      "en": "A role-play campaign proposal for the Hong Kong Palace Museum",
      "ja": "香港故宮文化博物館を舞台にした職業体験キャンペーンの提案"
    },
    "category": "design",
    "tags": [
      "digital",
      "research"
    ],
    "tone": "sage",
    "summary": {
      "zh-CN": "「在故宫工作一天」是以香港故宫文化博物馆为背景、面向年轻观众与亲子家庭的文化推广提案。参观者以史官、侍卫或工匠的身份领取任务，在辨读器物、观察建筑和复原画面的过程中，逐步收集小马的职业服装。",
      "en": "A Day Working at the Palace is a campaign proposal for young visitors and families at the Hong Kong Palace Museum. Visitors take on the duties of a historian, a guard or an artisan. Reading an object, inspecting a gate and reconstructing a painting each unlock a new outfit for a pony companion.",
      "ja": "「故宮で働く一日」は、香港故宮文化博物館を舞台に、若い世代や親子を対象としたキャンペーンの提案です。史官、衛兵、職人の仕事を通して、器物の由来を調べ、建築の細部を観察し、絵を復元しながら、子馬の衣装を集めます。"
    },
    "legacySlug": "hong-kong-palace-museum-project",
    "ticketArt": "./shared/assets/matinee/day-at-the-palace.svg",
    "story": {
      "type": {
        "zh-CN": "课程项目 · 团队合作",
        "en": "Group coursework",
        "ja": "授業課題・グループ制作"
      },
      "discipline": {
        "zh-CN": "文化推广 / 角色设计 / 数字互动",
        "en": "Cultural campaign / Character design / Digital experience",
        "ja": "文化広報 / キャラクター / デジタル体験"
      },
      "scope": {
        "zh-CN": "角色与服装 / 互动叙事\n玩法与网站设计实现\n玩偶效果图",
        "en": "Characters and costumes\nNarrative and gameplay\nWeb design and build\nPlush visualisation",
        "ja": "キャラクター・衣装設計\n物語・ゲーム設計\nサイト設計・実装\nぬいぐるみの完成予想図"
      },
      "overview": [
        {
          "zh-CN": "「在故宫工作一天」是以香港故宫文化博物馆为背景、面向年轻观众与亲子家庭的文化推广提案。参观者以史官、侍卫或工匠的身份领取任务，在辨读器物、观察建筑和复原画面的过程中，逐步收集小马的职业服装。",
          "en": "A Day Working at the Palace is a campaign proposal for young visitors and families at the Hong Kong Palace Museum. Visitors take on the duties of a historian, a guard or an artisan. Reading an object, inspecting a gate and reconstructing a painting each unlock a new outfit for a pony companion.",
          "ja": "「故宮で働く一日」は、香港故宮文化博物館を舞台に、若い世代や親子を対象としたキャンペーンの提案です。史官、衛兵、職人の仕事を通して、器物の由来を調べ、建築の細部を観察し、絵を復元しながら、子馬の衣装を集めます。"
        },
        {
          "zh-CN": "团队提出宫廷职业体验的方向，并选定马作为角色原型。在此基础上，我负责角色与服装设计、三条任务线的故事和玩法，以及互动网站的设计与实现。我也制作了毛绒玩偶的情境效果图，探索角色在数字体验之外的应用。",
          "en": "The group proposed the court professions and chose a horse as the starting point for the character. I developed the pony and its wardrobe, devised the stories and mechanics for all three missions, and designed and built the interactive website. I also visualised the character as a plush souvenir in everyday settings.",
          "ja": "チームで宮廷の仕事を体験するという方向性を決め、馬をモチーフに選びました。私はキャラクターと衣装、三つの任務の物語と遊び方を設計し、ウェブサイトのデザインと実装を担当しました。さらに、ぬいぐるみとして日常に取り入れた場面も視覚化しました。"
        }
      ],
      "figures": [
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-01-hero.jpg",
          "caption": {
            "zh-CN": "三种职业玩偶 · 博物馆场景效果图",
            "en": "Plush concepts at the museum · visualisation",
            "ja": "博物館を背景にしたぬいぐるみのイメージ"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "设计命题",
            "en": "Design brief",
            "ja": "設計の視点"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "在展厅里，知道一件展品的名称和年代，未必就知道该看哪里。我们将这个问题作为参观体验的起点：能否用一项具体的工作，引导观众主动寻找展品中的信息？",
            "en": "An object label can establish a name and a date while leaving a first-time visitor unsure where to look. We asked whether a specific duty could give visitors a reason to examine an object more closely.",
            "ja": "展示ラベルから作品名や年代が分かっても、初めて見る人にはどこに注目すればよいか分からないことがあります。そこで、具体的な仕事を与えることで、自分から手がかりを探すきっかけをつくれないかと考えました。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我把职业职责转化为三种观看方式。史官需要从器物资料中提取线索，侍卫需要核对建筑构件，工匠则要判断相邻画面如何衔接。同一套参观框架由此容纳了阅读、观察和动手操作三种不同的参与方式。",
            "en": "I translated each duty into a way of looking. The historian retrieves evidence from an object record. The guard checks architectural details. The artisan judges how adjacent fragments fit together. The same visit can therefore involve reading, close observation and hands-on reconstruction.",
            "ja": "私は職務の違いを三つの鑑賞方法に置き換えました。史官は器物の資料から情報を読み取り、衛兵は建築の細部を点検し、職人は隣り合う絵のつながりを判断します。一つの鑑賞体験に、読む、観察する、手を動かすという三つの入口を設けました。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "角色开发与造型",
            "en": "Character development",
            "ja": "キャラクター造形"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "在与香港赛马会合作的设想下，团队选定了马的形象。我的设计从两个使用尺度展开：在手机的职业选择页上，小马需要缩小到一张卡片中；作为玩偶，它又需要具备从侧面和背面都能辨认的轮廓。",
            "en": "The proposed collaboration with the Hong Kong Jockey Club led the team to a horse. I developed the pony at two scales. It had to read within a small role card on a phone and retain a distinctive silhouette from the side and back as a plush toy.",
            "ja": "香港ジョッキークラブとの連携を想定し、チームは馬を選びました。私はスマートフォンの小さな職業カードと、横や後ろからも見るぬいぐるみという二つのスケールを想定して造形を考えました。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-02-character.jpg",
          "caption": {
            "zh-CN": "基础形象、多视图与配色",
            "en": "Base character, turnarounds and palette",
            "ja": "基本形・多面図・配色"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我参考了 Mii 虚拟人偶的头身比例、日式毛绒玩偶的圆润外形，以及低多边形造型中对体块的概括方式。较大的头部与短肢压缩了身体的长度，突出的口鼻、耳朵和鬃毛则保留了马的特征。",
            "en": "I drew on the proportions of Mii avatars, the rounded contours of Japanese plush toys and the simple volumes of low-poly models. A large head and short limbs compact the figure. The projecting muzzle, ears and mane keep its equine profile legible.",
            "ja": "Mii の頭身、日本のぬいぐるみの丸み、ローポリゴンモデルの単純な立体構成を参考にしました。頭を大きく、手足を短くまとめ、前に出た鼻先、耳、たてがみで馬らしい横顔を残しています。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "米色身体与暖棕色鬃毛构成稳定的底色。换装时，脸部、鬃毛和身体比例保持一致，颜色变化集中在服装上。这样即使三种职业并排出现，观众仍能认出同一匹小马。",
            "en": "Cream and warm brown anchor the body and mane. The face, mane and proportions stay constant across costumes, leaving colour changes to the clothing. Placed side by side, the three professions read as one character in different roles.",
            "ja": "体のクリーム色とたてがみの温かい茶色を基調に、顔や頭身を固定し、衣装で色を変えました。三つの職業を並べても、同じ子馬が着替えたことが伝わります。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "职业与服装系统",
            "en": "Costume system",
            "ja": "職業と衣装"
          }
        },
        {
          "kind": "strip",
          "imgs": [
            "./shared/assets/matinee/historian.jpg",
            "./shared/assets/matinee/guard.jpg",
            "./shared/assets/matinee/artisan.jpg"
          ],
          "caption": {
            "zh-CN": "史官、侍卫与工匠",
            "en": "Historian, guard and artisan",
            "ja": "史官・衛兵・職人"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我为每套服装保留了少量具有职业指向的细节。史官身着灰绿色长袍，手持卷轴。侍卫的砖红色制服以腰带收束，帽饰强化了轮廓。工匠的蓝色上衣外罩浅色围裙，画笔提示了任务中的手工操作。",
            "en": "I reduced each costume to a few occupational cues. A sage robe and scroll identify the historian. A belt defines the guard’s brick-red tunic, with a hat changing the silhouette. A pale apron over blue and a brush anticipate the artisan’s work.",
            "ja": "衣装は職業を示す少数の特徴に絞りました。史官はセージ色の長衣と巻物、衛兵はれんが色の制服を締める帯と帽子、職人は青い上着に淡い色の前掛けと筆を組み合わせています。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "同一套服装会先后出现在职业选择、任务完成和个人收藏三个界面。它在入口处说明身份，在任务结束时成为奖励，最后又作为参观记录保存在衣橱里。",
            "en": "Each outfit appears three times. It identifies a role at selection, marks the reward at completion and remains in the wardrobe as a record of the visit.",
            "ja": "同じ衣装が職業選択、任務完了、コレクションの三つの画面に登場します。入口では役割を示し、完了時には報酬となり、最後は体験の記録として残ります。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "数字体验架构",
            "en": "Digital experience",
            "ja": "ウェブ体験の構成"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "网站将职业卡片与博物馆示意地图并置。选择职业时，观众可以同时查看任务地点、操作方式和对应服装。三条路线没有固定先后顺序，每条路线都能独立完成，进度统一记录在收藏页。",
            "en": "Role cards sit alongside an illustrated museum map. Selecting a profession reveals the location, activity and outfit together. Visitors can take the three routes in any order. Each has its own completion criteria and contributes to a shared collection.",
            "ja": "職業カードと館内の概略図を並べ、職業を選ぶと場所、操作方法、衣装を確認できるようにしました。三つの任務は好きな順に進められ、進捗は一つのコレクションにまとまります。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-03-roles.jpg",
          "caption": {
            "zh-CN": "职业选择与路线地图",
            "en": "Role selection and route map",
            "ja": "職業選択とルートマップ"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我将体验设计为可在手机和桌面浏览器中使用的网站，提供英文、繁体中文和简体中文。地图负责交代路线之间的关系，进入任务后，界面将注意力集中到一件器物、一扇门或一幅画上。",
            "en": "I designed the site for mobile and desktop browsers in English, Traditional Chinese and Simplified Chinese. The map establishes how the routes relate. Inside each mission, attention shifts to a single object, door or painting.",
            "ja": "スマートフォンとパソコンのブラウザに対応し、英語、繁体字中国語、簡体字中国語を用意しました。地図で全体の位置関係を示し、任務に入ると一つの器、一枚の門扉、一幅の絵に視線を集めます。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "史官 · 器物解读",
            "en": "Historian · Object interpretation",
            "ja": "史官｜器物の読解"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "史官路线以青花莲纹瓶为对象。观众在取景框中点击模拟扫描，进入器物档案。我把解读内容拆成三个问题：青花如何烧成，莲纹有何寓意，宫廷用瓷来自哪里？",
            "en": "The historian begins with a blue-and-white lotus vase. A simulated scan opens an object record organised around three questions. How was the blue decoration fired? What did the lotus signify? Where was porcelain for the court made?",
            "ja": "史官の任務では蓮の文様を描いた染付の瓶を扱います。模擬スキャンで資料を開き、青の発色方法、蓮の意味、宮廷用磁器の産地という三つの観点から読み解きます。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/scan.jpg",
          "caption": {
            "zh-CN": "青花莲纹瓶 · 模拟扫描",
            "en": "Lotus vase · simulated scan",
            "ja": "蓮文の瓶・模擬スキャン"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "最后一道题要求观众辨认御窑所在地。若一时想不起景德镇，提示会引导观众回到产地一栏。这样，档案既是第一次阅读的材料，也是答题时可以再次查阅的依据。",
            "en": "The final question asks visitors to identify the site of the imperial kilns. A hint points back to the location entry, where they can find Jingdezhen. The record doubles as a reference during the quiz.",
            "ja": "最後に御窯の所在地を問います。景徳鎮という地名を思い出せないときは、ヒントが産地の欄へと導きます。最初に読んだ資料を解答の手がかりとしてもう一度使う構成です。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-04-story.jpg",
          "caption": {
            "zh-CN": "器物档案与知识线索",
            "en": "Object record and clues",
            "ja": "器物の資料と手がかり"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "侍卫 · 建筑观察",
            "en": "Guard · Architectural observation",
            "ja": "衛兵｜建築の観察"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "侍卫的工作是检查宫门。我把狮首门环、石刻莲花和铜门钉设为三处可点击的目标。门环的轮廓突出，莲花藏在靠近地面的石构件上，门钉则以重复的阵列覆盖门面。寻找三者时，视线需要在不同高度和尺度之间移动。",
            "en": "The guard inspects a gate. I made three details selectable. A lion-head knocker stands out in relief, a lotus sits low in the stone threshold, and brass studs repeat across the door. Finding them requires scanning the image at different heights and scales.",
            "ja": "衛兵は門を点検します。獅子の顔をかたどった扉の引き手、足元の石に刻まれた蓮、扉一面に並ぶ真鍮の鋲をタップする仕組みです。三つを探すうちに、視線が異なる高さと大きさの細部を行き来します。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-05-gate.jpg",
          "caption": {
            "zh-CN": "宫门细节搜寻",
            "en": "Gate detail search",
            "ja": "門扉の細部を探す"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "找到三处线索后，问题转向门钉的排列：画面中完整的一横排有几枚？任务图中每排七枚。答题后的说明再将这扇示意门与故宫建筑中常见的九行九列门钉作比较，让一次计数成为理解建筑等级的入口。",
            "en": "After the search, visitors count the studs in a full row. The study image has seven. The explanation contrasts this example with the nine-by-nine arrangement seen on many imperial gates, connecting a count to the symbolism of rank.",
            "ja": "次に、横一列の鋲の数を数えます。教材の図では七つです。解説では故宮の門に多く見られる縦横九列の配置と比較し、数と格式の関係に触れます。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "工匠 · 图像重构",
            "en": "Artisan · Image reconstruction",
            "ja": "職人｜図像の再構成"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "工匠路线使用一幅柳下白马的示意画。我将画面划分为九格，每次点击可以旋转一个图块。观众对照完整画面，判断马背的曲线、柳枝的走向和地面的边界能否在相邻图块间接续。",
            "en": "For the artisan, I divided an illustrative painting of a pale horse beneath a willow into nine tiles. A tap rotates one tile. With the reference image alongside, visitors trace the horse’s back, the willow branches and the ground across adjacent edges.",
            "ja": "職人の任務では柳の下の白馬を描いた教材用の絵を九つに分割しました。タップすると一片が回転します。見本を参照し、馬の背の曲線や柳の枝、地面の境界が隣の絵につながる向きを探します。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-06-craft.jpg",
          "caption": {
            "zh-CN": "柳下白马 · 九格旋转拼图",
            "en": "The Willow Horse · rotating tile puzzle",
            "ja": "柳と白馬・回転パズル"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "当所有图块归位，完整的画面与一段关于清代宫廷画马传统的说明一同出现。这条路线把文字解读放在操作之后，让观众先从局部接触画面，再回到整幅作品的题材。",
            "en": "Once the tiles align, a short note introduces horse painting at the Qing court. Here the interpretation follows the activity. Visitors encounter the composition in fragments before returning to its subject as a whole.",
            "ja": "完成後に清代の宮廷で馬が描かれた背景を紹介します。解説を操作の後に置き、細部から入って最後に絵全体の主題に戻る順序にしました。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "服装收藏与数字纪念卡",
            "en": "Wardrobe and digital souvenir",
            "ja": "衣装とデジタル記念カード"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "每完成一项任务，收藏页就会增加一枚职业印章，并开放对应服装。基础形象始终可用，观众也可以随时换回已经获得的服装。印章保留全部完成记录，当前穿着则由个人选择。",
            "en": "Each completed mission adds a stamp and unlocks an outfit. Visitors can return to the original pony or wear any unlocked costume. Stamps keep the complete record while the outfit reflects a personal choice.",
            "ja": "任務を終えるたびにスタンプと衣装が一つずつ増えます。基本の姿にも、獲得した衣装にも自由に着替えられます。スタンプはすべての達成記録を残し、今の姿は本人が選べます。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/collection.jpg",
          "caption": {
            "zh-CN": "个人收藏与换装",
            "en": "Collection and outfit selection",
            "ja": "コレクションと着替え"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "三项任务全部完成后，网站开放纪念卡下载。我把小马的四种形象与三枚印章排列在同一张纵向卡片上。观众可以将这份记录保存为 PNG 图片，离开网站后仍能查看或分享。",
            "en": "Finishing all three missions unlocks a downloadable card. I arranged the four pony looks and three stamps on a single portrait layout. Visitors can save the PNG to revisit or share outside the site.",
            "ja": "三つの任務を終えると記念カードをダウンロードできます。四つの姿と三つのスタンプを縦長の一枚にまとめ、サイトを離れても見返したり共有したりできる PNG 画像にしました。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-07-souvenir.jpg",
          "caption": {
            "zh-CN": "一日工作纪念卡",
            "en": "First day souvenir card",
            "ja": "一日の記念カード"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "衍生品与情境可视化",
            "en": "Plush concepts in context",
            "ja": "ぬいぐるみの展開案"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我将三套职业造型延伸为毛绒玩偶效果图。在屏幕上，职业名称与图标可以辅助识别。到了博物馆门前和港式茶楼的场景里，区分角色就要依靠帽饰的高度、衣襟的颜色和手里的道具。",
            "en": "I carried the three costumes into plush visualisations. On screen, labels and icons help distinguish the roles. Outside the museum and at a dim sum table, that work falls to the height of a hat, the colour of a collar or a prop held in a hoof.",
            "ja": "三つの衣装をぬいぐるみのイメージに展開しました。画面上では職業名やアイコンも識別を助けますが、博物館の前や飲茶の席では、帽子の高さ、襟の色、手にした道具が役割を伝えます。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/plush.jpg",
          "caption": {
            "zh-CN": "职业玩偶 · 香港茶楼场景效果图",
            "en": "Plush concepts at dim sum · visualisation",
            "ja": "飲茶の席でのぬいぐるみのイメージ"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "两组效果图分别对应参观地点与离馆后的日常场景。它们呈现了同一个角色从任务引导、数字收藏到旅行纪念物的三种用途。",
            "en": "The two settings place the pony at the museum and in the city afterwards. Together they show how a guide and digital collectible could also become a travel souvenir.",
            "ja": "館前と街中の二つの場面を通して、案内役やデジタルコレクションとしての子馬が、旅の記念品にもなる可能性を示しました。"
          }
        },
        {
          "kind": "website",
          "url": "https://pixel-perfect-replay-46632.lovable.app",
          "text": {
            "zh-CN": "复制互动网站链接",
            "en": "Copy interactive site link",
            "ja": "体験サイトのリンクをコピー"
          }
        }
      ]
    }
  },
  {
    "id": "240901",
    "slug": "capture-life-not-perfection",
    "title": {
      "en": "Capture Life not Perfection"
    },
    "subtitle": {
      "zh-CN": "为 Kodak 快闪店设计的品牌视觉与互动体验",
      "en": "Visual identity and interactive experience for a Kodak pop-up",
      "ja": "Kodak ポップアップストアのビジュアルと体験設計"
    },
    "category": "design",
    "tags": [
      "branding"
    ],
    "tone": "white",
    "summary": {
      "zh-CN": "如果把 View-Master 放大到可以走进去，会怎样？我们为 Kodak 构想了一座能转动圆盘、观看个人照片的影像亭。",
      "en": "What if you could step inside a View-Master? Our proposal for Kodak turns the familiar reel into a booth for revisiting personal photographs.",
      "ja": "もし View-Master の中に入れたら。円盤を回しながら自分の写真を見返せるブースを、Kodak のために構想しました。"
    },
    "ticketArt": "./shared/assets/matinee/capture-life.svg",
    "story": {
      "type": {
        "zh-CN": "课程项目 · 团队合作",
        "en": "Group coursework",
        "ja": "授業課題・グループ制作"
      },
      "discipline": {
        "zh-CN": "品牌视觉 / 空间体验 / 互动装置",
        "en": "Visual identity / Spatial design / Interactive installation",
        "ja": "ビジュアル / 空間設計 / 体験型インスタレーション"
      },
      "scope": {
        "zh-CN": "概念开发 / 配色 / 材料探索\n贴纸插画 / 3D 建模",
        "en": "Concept / Colour / Materials\nSticker art / 3D modelling",
        "ja": "企画 / 配色 / 素材研究\nステッカー制作 / 3Dモデリング"
      },
      "overview": [
        {
          "zh-CN": "今天，拍下一张照片比以往任何时候都容易。但我们愿意花多少时间重新观看它？",
          "en": "Taking a photograph has never been easier. How much time do we spend looking at it again?",
          "ja": "いつでも気軽に写真を撮れる今、撮った写真を見返す時間は、どれくらいあるでしょうか。"
        },
        {
          "zh-CN": "在这次课程项目中，我们以「Capture Life, Not Perfection」为主题，为 Kodak 构想了一间可以走进去的影像观看装置。观众在亭内转动圆盘，一次看一张照片。画面停留多久，由握着圆盘的人决定。",
          "en": "For this group project, we imagined a Kodak pop-up built around the idea of “Capture Life, Not Perfection.” Visitors would step inside a viewer and turn a reel, one photograph at a time. Each image would stay in place until they chose to move on.",
          "ja": "授業のグループ課題で「Capture Life, Not Perfection」をテーマに、装置の中に入って写真を鑑賞できる Kodak のポップアップストアを企画しました。ブースの中で円盤を回し、一枚ずつ写真を眺める。次の一枚に進むタイミングは、見る人が決めます。"
        }
      ],
      "palette": [
        "#f6bc01",
        "#d20c03",
        "#25272c",
        "#eae9e7",
        "#ed5d17"
      ],
      "figures": [
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-01-logo.jpg",
          "caption": {
            "zh-CN": "品牌标识与口号",
            "en": "Logo and slogan",
            "ja": "ロゴとスローガン"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "为什么是 Kodak？",
            "en": "Why Kodak?",
            "ja": "なぜ Kodak なのか"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "复古风潮让熟悉的黄色胶卷盒重新出现在我们的视野里。最初吸引我们的是胶片的颗粒和色偏。但胶片还有一种独特的时间感：拍完一卷之后，要等照片冲洗出来，才知道自己留下了什么。",
            "en": "A revival of interest in film brought the familiar yellow Kodak box back into view. Grain and unexpected colours first caught our attention. Film also introduces a pause between finishing a roll and discovering what you captured.",
            "ja": "フィルム写真の人気が再び高まり、見覚えのある黄色い箱を目にする機会が増えました。最初に惹かれたのは粒子の質感や独特の色味です。もう一つの魅力は、一本撮り終えてから現像が上がるまで、何が写っているかを楽しみに待つ時間です。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "从一次性相机到家用胶卷，Kodak 的产品一直和日常留影紧密相连。一张合照里没来得及摆好的表情，或是按快门时意外闯进画面的人，往往在多年后成了最值得回看的细节。这正是我们想为 Kodak 留住的部分。",
            "en": "From disposable cameras to rolls of film, Kodak was part of everyday picture-taking. Years later, the detail worth revisiting might be a face caught between poses or somebody wandering into the frame. Those accidents gave our slogan its meaning.",
            "ja": "レンズ付きフィルムやカラーフィルムを通じて、Kodak は日々の記念撮影に寄り添ってきました。集合写真でポーズを取り損ねた表情や、偶然写り込んだ人。何年もたって見返すと、そんな細部にこそ心が動きます。そこから今回のスローガンが生まれました。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-06-references.jpg",
          "caption": {
            "zh-CN": "Kodak 产品与广告参考",
            "en": "Kodak products and advertising references",
            "ja": "Kodak の製品と広告の参考資料"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "重新设计观看的方式",
            "en": "Turning the reel",
            "ja": "円盤を回して見る"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我们从过去的影像观看装置中找到了 View-Master。把圆盘装入机身，眼睛贴近目镜，拨动拨杆，下一幅立体画面才会出现。每次换片都需要一个明确的手部动作。",
            "en": "Our search through older ways of viewing photographs led us to the View-Master. You slip in a reel, look through the eyepieces and press a lever to see the next stereoscopic image. Each change of scene takes a deliberate movement of the hand.",
            "ja": "かつての写真の楽しみ方を調べる中で出会ったのが、立体写真を鑑賞する View-Master です。円盤を差し込み、接眼部をのぞき、レバーを押す。次の場面を見るたびに、手を動かす必要があります。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-05a-reels.jpg",
          "caption": {
            "zh-CN": "View-Master 影像圆盘",
            "en": "View-Master reels",
            "ja": "View-Master のリール"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "如果把这件握在手里的装置放大到可以走进去呢？我们保留了圆盘逐格换片的动作，将目镜里的小画面改为亭内的投影。观众可以停在某一格，也可以继续转动，让几张照片连成一段回忆。",
            "en": "What if the viewer were large enough to step inside? We kept the frame-by-frame movement of the reel and proposed projecting each photograph inside a booth. A visitor could linger on one frame or turn through a sequence of memories.",
            "ja": "手のひらに収まる装置を、人が入れる大きさにしたらどうだろう。円盤で一コマずつ送る動作を残し、接眼部の小さな像をブース内の投影に置き換えました。一枚に見入ることも、続けて回して記憶をたどることもできます。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "从胶片到透明 PVC",
            "en": "From film to clear PVC",
            "ja": "フィルムから透明 PVC へ"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "在材料探索阶段，我提出用透明 PVC 片承载照片。它薄而透光，拿在手里让人联想到胶片，也可以裁成适合圆盘窗口的大小。这样，照片本身就能成为装置中可替换的部件。",
            "en": "I proposed printing the photographs on clear PVC. The thin, transparent sheets recall photographic film and can be cut to fit the windows in the reel. Each photograph could become a replaceable part of the viewer.",
            "ja": "素材を検討する中で、写真を透明な PVC シートに印刷する案を出しました。薄くて光を通すシートは、手に取ると写真フィルムを思わせます。円盤の窓に合わせて切り抜けば、写真そのものが交換できる部品になります。"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "按我的设想，圆盘每转过一格，就有一张印着照片的透明片对准光源。光线穿过片材，把这一格影像投到亭内的观看面上。",
            "en": "In my proposal, each turn would bring a printed sheet into alignment with a light source. Light passing through the sheet would project the photograph onto a surface inside the booth.",
            "ja": "構想では、円盤を一コマ回すごとに、写真を印刷した透明シートが光源の前に来ます。シートを透過した光で、ブース内に写真を映し出す仕組みです。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "属于自己的影像圆盘",
            "en": "A reel of your own",
            "ja": "自分だけのリール"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我们还设想把选片和编排交给观众。你可以从手机相册里挑出几张照片，印在透明 PVC 上，亲手装进圆盘。一段旅程可以按时间排列，也可以从最后一天开始。换一换相邻的两张照片，同一段经历就有了不同的讲法。",
            "en": "We imagined visitors editing their own reels. You could choose photographs from your phone, print them on clear PVC and fit them into the reel by hand. A trip could unfold in order or begin on the last day. Swap two neighbouring frames and the same journey tells a different story.",
            "ja": "写真を選び、並べるところから来場者に参加してもらう案も考えました。スマートフォンから写真を選び、透明 PVC に印刷して、自分の手で円盤にはめ込みます。旅の写真を日付順に並べても、最終日から始めてもいい。隣り合う二枚を入れ替えるだけで、同じ旅の語り方が変わります。"
          }
        },
        {
          "kind": "sequence",
          "text": {
            "zh-CN": "参与式影像体验构想",
            "en": "Proposed visitor sequence",
            "ja": "体験の流れ（構想）"
          },
          "steps": [
            {
              "zh-CN": "选择照片",
              "en": "Select photographs",
              "ja": "写真を選ぶ"
            },
            {
              "zh-CN": "印制透明影像",
              "en": "Print on clear PVC",
              "ja": "透明 PVC に印刷する"
            },
            {
              "zh-CN": "组装个人圆盘",
              "en": "Assemble the reel",
              "ja": "円盤に写真をはめ込む"
            },
            {
              "zh-CN": "放入观看装置",
              "en": "Insert the reel",
              "ja": "装置にセットする"
            },
            {
              "zh-CN": "旋转与观看",
              "en": "Turn the reel to view",
              "ja": "円盤を回して鑑賞する"
            }
          ]
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "视觉语言",
            "en": "A palette drawn from packaging",
            "ja": "パッケージから生まれた配色"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我们把 Kodak 的旧包装、广告和摄影器材放在一起，观察黄色底面、红色边框和深色文字如何分配画面。我参与了项目配色，将黄色留给观看亭的大面积外墙，用红色标出帘幕和面板边界，让入口从远处就能被辨认。",
            "en": "We laid out Kodak packaging, adverts and cameras to study how blocks of yellow, red borders and dark lettering shared the space. I helped develop the palette, using yellow across the booth exterior and red for the curtain and panel edges to mark the entrance from a distance.",
            "ja": "Kodak のパッケージや広告、カメラを並べ、黄色い地に赤い枠と濃色の文字がどう配置されているかを見比べました。私は配色に携わり、外壁には黄色を広く使い、カーテンとパネルの縁には赤を配して、離れていても入口が分かるようにしました。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-02-moodboard.jpg",
          "caption": {
            "zh-CN": "视觉研究与概念拼贴",
            "en": "Visual research and moodboard",
            "ja": "ビジュアルリサーチとムードボード"
          }
        },
        {
          "kind": "palette"
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "主视觉里，红色圆盘从画面下缘露出半圈，沿圆周排列的影像窗口托起手写口号。这组轮廓也出现在贴纸上，把观看装置和可以带走的小物件联系起来。",
            "en": "In the key visual, half a red reel rises from the lower edge. Its arc of windows frames the handwritten slogan above. The same silhouette appears on the stickers, linking the viewer to a small souvenir.",
            "ja": "メインビジュアルでは、下端からのぞく赤い半円と弧を描く窓の上に、手書きの言葉を置いています。ステッカーにも同じ輪郭を使い、鑑賞装置と小さなお土産を結びつけました。"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "空间与建模",
            "en": "Inside the booth",
            "ja": "ブースの空間設計"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我们借鉴了传统自拍亭的布局，把信息面板、观看装置和座位安排在一个紧凑的框架内。面向过道的一侧用来介绍操作方式，另一侧的帘幕拉上后，便围合出一个人的观看空间。",
            "en": "We borrowed the compact layout of a photo booth, fitting an instruction panel, viewer and seat into a single frame. The panel faces passers-by. On the other side, drawing the curtain creates a private space for one person.",
            "ja": "昔ながらの証明写真ボックスを参考に、案内パネルと鑑賞装置、椅子を一つのフレームに収めました。通路側には使い方を示し、もう一方のカーテンを閉めると、一人で写真に向き合える空間になります。"
          }
        },
        {
          "kind": "pair",
          "imgs": [
            "./shared/assets/matinee/fig-03a-booth.jpg",
            "./shared/assets/matinee/fig-03b-booth.jpg"
          ],
          "caption": {
            "zh-CN": "观看亭三维模型 · 透视与正立面",
            "en": "Booth model, perspective and front elevation",
            "ja": "ブースの3Dモデル・透視図と正面図"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我与团队共同设计观看亭的外观，并负责建立三维模型。正面视图便于比较面板与入口的宽度，转到斜侧面，则能同时看到座椅的位置、帘幕的覆盖范围和框架的进深。",
            "en": "I co-designed the exterior and built the 3D model. The front elevation let us compare the widths of the panel and entrance. An oblique view brought the seat, curtain coverage and depth of the frame into view together.",
            "ja": "外観はチームで考え、3Dモデリングは私が担当しました。正面図ではパネルと入口の幅を比較し、斜めからは座面の位置、カーテンが覆う範囲、フレームの奥行きを一度に確認できます。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-05b-insitu.jpg",
          "caption": {
            "zh-CN": "现场示意",
            "en": "Illustrative setting",
            "ja": "会場イメージ"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "可以带走的纪念",
            "en": "A souvenir to take home",
            "ja": "持ち帰れる記念品"
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "我独立完成了这组贴纸的图形设计与插画。我把相机画成一张有表情的脸，机身上方露出一截影像圆盘。我尝试了单色线稿和多色版本，也把手写口号单独做成一枚贴纸，供观众按喜好自由取用。",
            "en": "I designed and illustrated the stickers independently. I gave the camera a face, with a sliver of the reel peeking out above. I drew single-colour and full-colour versions and gave the handwritten slogan a sticker of its own. Visitors could take whichever designs they liked.",
            "ja": "ステッカーのデザインとイラストはすべて私が手がけました。カメラを顔に見立て、カメラの上から円盤をのぞかせています。単色の線画と多色のバージョンに加え、手書きのスローガンも一枚のステッカーに。好きなものを自由に持ち帰れる配布物として考えました。"
          }
        },
        {
          "kind": "full",
          "src": "./shared/assets/matinee/fig-04-stickers.jpg",
          "caption": {
            "zh-CN": "贴纸与插画设计",
            "en": "Sticker designs and illustrations",
            "ja": "ステッカーとイラスト"
          }
        },
        {
          "kind": "heading",
          "text": {
            "zh-CN": "Capture Life, Not Perfection.",
            "en": "Capture Life, Not Perfection.",
            "ja": "Capture Life, Not Perfection."
          }
        },
        {
          "kind": "paragraph",
          "text": {
            "zh-CN": "从一张握在手里的圆盘，到一座可以走进去的观看亭，我们想给那些不够完美的日常瞬间，留出一点被认真观看的时间。",
            "en": "From a reel held in the hand to a viewer large enough to enter, the project grew out of a wish to give imperfect, everyday moments a little more of our time.",
            "ja": "手のひらの円盤から、人が入れる大きさのブースへ。少し不完全な日常の一瞬を、もう少しゆっくりと見返す時間をつくりたいと考えました。"
          }
        }
      ]
    }
  }
];
