/* ==========================================================================
   채그림 포트폴리오 · 내용 파일
   --------------------------------------------------------------------------
   사이트에 보이는 글, 작품, 전시 이력, 연락처는 전부 이 파일에서 고칩니다.
   다른 파일은 건드리지 않아도 됩니다.

   고칠 때 지킬 것
   - 따옴표 " " 안의 글자만 바꾸세요. 따옴표, 쉼표, 괄호는 지우지 마세요.
   - ko 한국어 / en 영어 / ja 일본어 / zh 중국어(간체)
   - 저장한 뒤 index.html을 새로고침하면 바로 반영됩니다.
   ========================================================================== */

/* 재료: 여기서 한 번 고치면 이 재료를 쓰는 모든 작품에 반영됩니다. */
const MEDIUM = {
  mixed: { ko: "혼합재료", en: "Mixed Media", ja: "ミクストメディア", zh: "综合材料" }
};

window.SITE = {

  /* ---------- 기본 정보 ---------- */
  name: { ko: "채그림", en: "Chae Grimm", ja: "チェ・グリム", zh: "Chae Grimm" },
  nameLatin: "Chae Grimm",
  email: "grimm1280nn@gmail.com",
  instagram: "acaecaea",          // @ 없이 아이디만
  copyrightYear: "2026",

  /* ---------- 표지와 작품 소개 글 ---------- */
  intro: {
    headline: {
      ko: "근거보다 먼저 도착한 믿음",
      en: "Belief that arrives before the evidence",
      ja: "根拠よりも先にたどり着いた信念",
      zh: "比根据更早抵达的信念"
    },
    text: {
      ko: "확인되기 전까지 현실이었던 믿음이 망상으로 뒤집히는 찰나를 그립니다. 믿음에 금이 가는 사이 확신은 씁쓸하게 흐려지다가도 달콤하게 선명해집니다.",
      en: "I paint the instant when a belief, real until it was checked, flips over into delusion. As the belief cracks, certainty clouds over bitterly, then turns sweetly vivid again.",
      ja: "確かめられるまでは現実だった信念が、妄想へと裏返る刹那を描きます。信念にひびが入るあいだ、確信はほろ苦くかすんでは、また甘く鮮やかになります。",
      zh: "我描绘那些在被证实之前一直是现实的信念翻转为妄想的刹那。在信念出现裂痕之际，确信时而苦涩地模糊，时而又甜蜜地清晰。"
    }
  },

  /* ---------- WORKS 맨 위에 들어가는 작업 타이틀 ---------- */
  title: {
    ko: "근거 없는 확신의 단맛: 확인하기 전 먼저 믿은 마음들",
    en: "The Sweet Taste of Groundless Certainty: Hearts That Believed Before Checking",
    ja: "根拠のない確信の甘さ：確かめる前に信じた心たち",
    zh: "毫无根据的确信之甜：在确认之前便已相信的心"
  },

  /* ---------- WORKS: 작품 목록 (위에서부터 보이는 순서) ----------
     순서를 바꾸려면 { ... } 덩어리를 통째로 잘라서 원하는 자리에 붙이면 됩니다.
     작품 하나 추가하는 법
     1) 사진을 images/works 폴더에 넣습니다 (파일 이름은 영문·숫자로). 원본 사진을 그대로 써도 됩니다.
        ※ 아이폰 사진은 촬영 위치가 들어 있을 수 있으니, 올리기 전에 사진 앱에서 '위치 포함'을 끄고 내보내세요.
     2) 아래 목록에 { ... } 한 덩어리를 복사해서 붙이고 내용을 바꿉니다. 덩어리 사이에는 쉼표가 있어야 합니다.
     size: 세로x가로 순서로 씁니다. 예: "90.9x72.7cm"
     scale: 화면에서 보일 크기. "XL" 아주 크게, "L" 크게, "M" 중간, "S" 작게. 빼면 실제 크기에 맞춰 자동으로 정해집니다.
     theme: "crimson"을 넣으면 그 작품이 화면 가운데 올 때 바탕이 붉은빛으로 바뀝니다. 없으면 기본 바탕입니다. */
  works: [
    { id: "dream-1", scale: "XL", image: "dream-1.jpg", ratio: 1.619, size: "90.9x145.4cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "꿈을 꾸세요_1", en: "Please, Dream_1", ja: "夢を見てください_1", zh: "请做梦吧_1" } },
    { id: "cloudy-candy", image: "cloudy-candy.jpg", ratio: 2.617, size: "91.0x233.6cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "흐리고 가끔 사탕", en: "Cloudy with Occasional Candy", ja: "曇り時々飴", zh: "多云偶阵糖" } },
    { id: "scrape-1", image: "scrape-1.jpg", ratio: 1.344, size: "45.5x60.6cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "긁어낸 만큼_1", en: "As Much as Scraped Away_1", ja: "削り取った分だけ_1", zh: "刮去多少_1" } },
    { id: "ttakji", scale: "S", image: "ttakji.jpg", ratio: 1.509, size: "60.6x90.9cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "딱지", en: "Stickers", ja: "シール", zh: "贴纸" } },
    { id: "dream-2", scale: "XL", image: "dream-2.jpg", ratio: 0.798, size: "90.9x72.7cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "꿈을 꾸세요_2", en: "Please, Dream_2", ja: "夢を見てください_2", zh: "请做梦吧_2" } },
    { id: "cover-cover", image: "cover-cover.jpg", ratio: 0.59, size: "162.2x97cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "덮어도 덮어도", en: "Cover After Cover", ja: "覆っても覆っても", zh: "盖了又盖" } },
    { id: "dream-3", scale: "XL", image: "dream-3.jpg", ratio: 0.686, size: "72.7x50cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "꿈을 꾸세요_3", en: "Please, Dream_3", ja: "夢を見てください_3", zh: "请做梦吧_3" } },
    { id: "scrape-2", image: "scrape-2.jpg", ratio: 1.003, size: "35x35cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "긁어낸 만큼_2", en: "As Much as Scraped Away_2", ja: "削り取った分だけ_2", zh: "刮去多少_2" } },
    { id: "cover-1", image: "cover-1.jpg", ratio: 0.583, size: "27.3x16cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "덮어도_1", en: "Even If Covered_1", ja: "覆っても_1", zh: "即使覆盖_1" } },
    { id: "cover-2", image: "cover-2.jpg", ratio: 0.587, size: "27.3x16cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "덮어도_2", en: "Even If Covered_2", ja: "覆っても_2", zh: "即使覆盖_2" } },
    { id: "cover-3", image: "cover-3.jpg", ratio: 0.608, size: "27.3x16cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "덮어도_3", en: "Even If Covered_3", ja: "覆っても_3", zh: "即使覆盖_3" } },
    { id: "scrape-3", image: "scrape-3.jpg", ratio: 1.005, size: "30x30cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "긁어낸 만큼_3", en: "As Much as Scraped Away_3", ja: "削り取った分だけ_3", zh: "刮去多少_3" } },
    { id: "scrape-4", image: "scrape-4.jpg", ratio: 1.002, size: "30x30cm", year: "2026", medium: MEDIUM.mixed,
      title: { ko: "긁어낸 만큼_4", en: "As Much as Scraped Away_4", ja: "削り取った分だけ_4", zh: "刮去多少_4" } }
  ],

  /* ---------- 시리즈 페이지 (상단 메뉴의 '시리즈'를 눌러야만 보이는 페이지) ----------
     works: 위 작품 목록의 id를 보여 줄 순서대로 적습니다.
     시리즈를 합치거나 나누려면 { ... } 덩어리를 고치면 됩니다. */
  series: [
    { title: { ko: "꿈을 꾸세요", en: "Please, Dream", ja: "夢を見てください", zh: "请做梦吧" },
      works: ["dream-1", "dream-2", "dream-3"] },
    { title: { ko: "덮어도", en: "Even If Covered", ja: "覆っても", zh: "即使覆盖" },
      works: ["cover-cover", "cover-1", "cover-2", "cover-3"] },
    { title: { ko: "긁어낸 만큼", en: "As Much as Scraped Away", ja: "削り取った分だけ", zh: "刮去多少" },
      works: ["scrape-1", "scrape-2", "scrape-3", "scrape-4"] },
    { title: { ko: "딱지", en: "Stickers", ja: "シール", zh: "贴纸" },
      works: ["ttakji"] },
    { title: { ko: "흐리고 가끔 사탕", en: "Cloudy with Occasional Candy", ja: "曇り時々飴", zh: "多云偶阵糖" },
      works: ["cloudy-candy"] }
  ],

  /* ---------- ABOUT: 작가 소개 (문단마다 따옴표 한 쌍) ---------- */
  bio: {
    ko: [
      "채그림은 화면을 빽빽하게 채운 선과 점, 읽힐 듯 읽히지 않는 글자를 통해 믿음이 망상으로 뒤집히는 찰나를 포착한다.",
      "작가가 그리는 망상은 막연한 공상이 아니라, 확인되기 전까지 분명한 현실이었던 믿음이다. 석고가 떨어져 나가며 감춰진 색이 드러나는 화면은 관람객에게 그 믿음에 금이 가는 순간의 씁쓸함과 달콤함을 동시에 전한다.",
      "나아가 개인의 망상을 들여다보는 작업은 우리가 당연하게 여겨 온 믿음이 어디에서 비롯되었는지 되묻는 질문으로 확장된다."
    ],
    en: [
      "Chae Grimm captures the instant a belief turns into delusion, through lines and dots that crowd the surface and letters that seem legible but never quite are.",
      "The delusion the artist paints is not vague fantasy but a belief that was plainly real until it was checked. In surfaces where plaster breaks away to reveal hidden color, viewers meet both the bitterness and the sweetness of the moment that belief begins to crack.",
      "Looking closely at one person's delusions, the work widens into a question: where do the beliefs we take for granted come from?"
    ],
    ja: [
      "チェ・グリムは、画面をびっしりと埋める線と点、読めそうで読めない文字を通して、信念が妄想へと裏返る刹那をとらえる。",
      "作家が描く妄想は漠然とした空想ではなく、確かめられるまでは明らかな現実だった信念である。石膏が剥がれ落ち、隠れていた色が現れる画面は、その信念にひびが入る瞬間のほろ苦さと甘さを、同時に観る者へと伝える。",
      "さらに、個人の妄想をのぞき込む作業は、私たちが当然のものとしてきた信念がどこから来たのかを問い直す問いへと広がっていく。"
    ],
    zh: [
      "Chae Grimm 通过布满画面的线条与圆点、似乎可读却无法读懂的文字，捕捉信念翻转为妄想的刹那。",
      "艺术家所描绘的妄想并非虚无缥缈的空想，而是在被证实之前一直是确凿现实的信念。石膏剥落、隐藏的色彩随之显露的画面，同时向观众传达出信念出现裂痕那一刻的苦涩与甜蜜。",
      "进而，凝视个人妄想的创作延伸为一个追问：我们视为理所当然的信念，究竟从何而来？"
    ]
  },

  /* ---------- ABOUT: 작가노트 ---------- */
  statement: {
    ko: [
      "근거보다 믿음이 먼저 도착하는 순간들이 있다. 그 믿음은 확인되기 전까지 현실이었고, 깨지는 순간에야 망상이라는 이름을 얻었다. 작업은 현실이 망상으로 뒤집히는 그 짧은 찰나를 붙잡는 데서 출발한다. 무엇이든 검증할 수 있는 시대에도 근거 없는 확신에 기대기도 하는 삶의 모순처럼, 작업 역시 믿음과 의심 사이를 오간다. 덮고 긁어내고 접었다 펼치는 사이, 확신은 씁쓸하게 흐릿해지다가도 이따금 선명하게 달콤해진다. 현실이 미처 다 깨지지 않은, 망상이 가장 맛있게 남아 있는 그 순간을 담는다.",
      "망상은 정돈된 이미지로 존재하지 않는다. 하나의 생각이 다른 생각을 불러오듯 선들은 사방으로 뻗어 나가다 끊기고, 가늘게 이어지며 서로 얽힌다. 그 사이에 크고 작은 점과 장식적인 형상들이 더해져 화면을 빽빽하게 채운다. 눈이 아득해질 만큼 정신없고 화려한 화면은 생각이 꼬리를 물며 이어지는 망상의 흐름을 닮았다. 재료와 표현 방식도 제각각이다. 붉게 칠한 화판을 석고로 덮고 글인 척하는 끄적임을 긁어 넣으면 아래에 숨어 있던 색이 다시 드러난다. 의미 없는 글자를 빼곡히 쓰고 은색 딱지를 붙여 일부를 강조하거나 가리기도 한다. 읽힐 듯 끝내 읽히지 않는 글들은 그럴듯하지만 근거 없는 확신을 닮았고 단단하게 붙어 있던 석고가 작은 충격에 툭 떨어져 나가는 순간, 감춰져 있던 것이 드러나고 믿음은 의심의 대상이 되기도 한다. 덮고 긁고 가리는 행위는 확신이 만들어지고 흔들리는 과정을 드러낸다.",
      "화면 밖의 삶도 다르지 않다. 나 역시 아직 증명되지 않은 가능성을 믿으며 그림을 계속 그린다. 반짝이면 일단 물어 오는 까마귀처럼 보석인지 사탕 껍질인지 따지기보다 일단 주워 모으고, 그것들이 서로 얽히고 쌓이는 과정을 기록한다. 이 수집은 나를 이루는 여러 생각과 모습을 들여다보는 일이자, 내가 믿어온 것들이 어디에서 비롯되었는지 되묻는 과정이다. 나의 망상을 따라가다 보면 결국 타인의 믿음과 우리가 함께 만들어 온 현실에 닿는다. 망상을 그리는 일은 나 자신을 이해하는 데서 시작해, 우리가 믿고 있는 세계를 다시 바라보는 일로 이어진다. 무엇을 근거로 믿고 있는가, 그리고 우리가 당연하다고 여기는 현실은 정말 의심할 여지가 없는가. 이 글 역시 그 질문에서 벗어나 있지 않은 또 하나의 망상일 수 있다."
    ],
    en: [
      "There are moments when belief arrives before any evidence. Until it was checked, that belief was reality; only when it broke did it earn the name delusion. The work begins by catching that brief instant when reality flips over into delusion. Just as life holds the contradiction of leaning on groundless certainty even in an age when anything can be verified, the work moves back and forth between belief and doubt. In the course of covering, scraping away, folding and unfolding, certainty grows bitterly blurred and then, now and then, turns vivid and sweet. The work holds the moment when reality has not yet fully broken, when delusion is still at its most delicious.",
      "Delusion does not exist as a tidy image. As one thought summons another, lines shoot out in every direction, break off, continue thinly and tangle with one another. Dots large and small and decorative forms gather between them until the surface is densely packed. A surface busy and dazzling enough to make the eyes swim resembles the flow of delusion, one thought chasing the tail of the next. The materials and methods vary too. When a board painted red is covered with plaster and scribbles that pretend to be writing are scratched into it, the color hidden underneath shows through again. Meaningless letters are written densely, and silver stickers are attached to emphasize or conceal parts of them. Writing that seems readable yet never quite is resembles a plausible but groundless certainty; and when plaster that clung firmly breaks away at a small knock, what was hidden comes to light and belief can become an object of doubt. Covering, scraping and concealing lay bare how certainty is formed and shaken.",
      "Life outside the canvas is no different. I, too, keep painting because I believe in possibilities that have not yet been proven. Like a crow that carries off anything that glitters, I gather things up first rather than asking whether they are jewels or candy wrappers, and I record how they tangle and pile up together. This collecting is a way of looking into the many thoughts and selves that make me up, and of asking again where the things I have believed came from. Following my delusions, I eventually arrive at other people's beliefs and at the reality we have built together. Painting delusion begins with understanding myself and leads to looking again at the world we believe in. On what grounds do we believe? And is the reality we take for granted truly beyond doubt? This text, too, may be one more delusion that does not escape that question."
    ],
    ja: [
      "根拠よりも先に信念がたどり着く瞬間がある。その信念は確かめられるまでは現実であり、壊れた瞬間にようやく妄想という名を得た。作品は、現実が妄想へと裏返るその短い刹那をつかまえるところから始まる。何でも検証できる時代にあっても根拠のない確信に寄りかかってしまう生の矛盾のように、作品もまた信念と疑いのあいだを行き来する。覆い、削り取り、折っては広げるうちに、確信はほろ苦くぼやけては、ときおり鮮やかに甘くなる。現実がまだ壊れきっていない、妄想がいちばんおいしく残っているその瞬間をとどめる。",
      "妄想は、整った像として存在しない。ひとつの考えが別の考えを呼び寄せるように、線は四方へ伸びては途切れ、細く続きながら互いに絡み合う。そのあいだに大小の点や装飾的な形が加わり、画面をびっしりと埋めていく。目がくらむほど慌ただしく華やかな画面は、考えが次々と連なっていく妄想の流れに似ている。素材や表現方法もさまざまだ。赤く塗ったパネルを石膏で覆い、文字のふりをした走り書きを削り込むと、下に隠れていた色がふたたび現れる。意味のない文字をびっしりと書き、銀色のシールを貼って一部を強調したり隠したりもする。読めそうで最後まで読めない文字は、もっともらしくも根拠のない確信に似ている。しっかり貼りついていた石膏が小さな衝撃でぽろりと剥がれ落ちる瞬間、隠されていたものが現れ、信念は疑いの対象にもなる。覆い、削り、隠す行為は、確信がつくられ、揺らいでいく過程をあらわにする。",
      "画面の外の生も変わらない。私もまた、まだ証明されていない可能性を信じながら絵を描き続けている。きらきらしたものなら何でもくわえて帰るカラスのように、宝石なのか飴の包み紙なのかを確かめるより先に、まず拾い集め、それらが絡み合い積み重なっていく過程を記録する。この収集は、私を形づくるさまざまな考えや姿をのぞき込むことであり、私が信じてきたものがどこから来たのかを問い直す過程でもある。自分の妄想をたどっていくと、やがて他者の信念と、私たちがともにつくってきた現実にたどり着く。妄想を描くことは、自分自身を理解することから始まり、私たちが信じている世界をもう一度見つめ直すことへとつながっていく。私たちは何を根拠に信じているのか。そして、当然だと思っている現実は、本当に疑う余地のないものなのか。この文章もまた、その問いから逃れられない、もうひとつの妄想なのかもしれない。"
    ],
    zh: [
      "总有一些时刻，信念比根据更早抵达。那份信念在被证实之前一直是现实，直到破碎的瞬间才获得了“妄想”之名。创作始于抓住现实翻转为妄想的那一短暂刹那。就像即便身处一切皆可验证的时代，人们仍会依赖毫无根据的确信，生活本就充满这样的矛盾；作品同样在信念与怀疑之间往返。在覆盖、刮除、折叠又展开之间，确信时而苦涩地变得模糊，时而又鲜明地变得甜蜜。作品留住的，是现实尚未完全破碎、妄想仍保有最美味滋味的那一刻。",
      "妄想并不以整齐有序的图像存在。就像一个念头引出另一个念头，线条向四面八方延伸又中断，细细地延续并彼此缠绕。其间加入大大小小的圆点与装饰性形象，将画面填得密密麻麻。令人眼花缭乱、喧闹而华丽的画面，正如念头接连不断、首尾相衔的妄想之流。材料与表现方式也各不相同。在涂成红色的画板上覆盖石膏，再刻刮出假装是文字的涂写，底下隐藏的颜色便重新显露。有时密密地写满毫无意义的文字，再贴上银色贴纸，强调或遮住其中一部分。看似可读却终究无法读懂的文字，如同貌似合理却毫无根据的确信；而牢牢附着的石膏在轻微的冲击下啪地剥落的瞬间，被隐藏的东西显露出来，信念也随之成为怀疑的对象。覆盖、刮除与遮蔽的行为，揭示了确信如何形成、又如何动摇。",
      "画面之外的生活也并无不同。我同样相信着尚未被证明的可能性，继续画下去。就像见到闪闪发光的东西就先叼回来的乌鸦，我不去分辨那是宝石还是糖纸，而是先拾起收集，并记录它们彼此缠绕、层层堆积的过程。这种收集，是审视构成我的种种念头与模样，也是追问我所相信的事物从何而来的过程。顺着我的妄想走下去，最终会抵达他人的信念，以及我们共同构建的现实。描绘妄想，始于理解我自己，并延伸为重新审视我们所相信的世界。我们凭什么而相信？我们视为理所当然的现实，真的毫无怀疑的余地吗？这篇文字，或许也是未能逃离这一追问的又一个妄想。"
    ]
  },

  /* ---------- 이력: 전시와 학력 ----------
     year: 연도 / title: 제목 / place: 장소 (장소가 없으면 place 줄을 지워도 됩니다) */
  cv: [
    {
      heading: { ko: "개인전", en: "Solo exhibition", ja: "個展", zh: "个展" },
      items: [
        { year: "2026",
          title: { ko: "망상관찰일지", en: "Delusion Observation Journal", ja: "妄想観察日誌", zh: "妄想观察日志" },
          place: { ko: "상명대학교, 서울", en: "Sangmyung University, Seoul", ja: "祥明大学校、ソウル", zh: "祥明大学，首尔" } }
      ]
    },
    {
      heading: { ko: "단체전", en: "Group exhibitions", ja: "グループ展", zh: "群展" },
      items: [
        { year: "2026",
          title: { ko: "Can We Go Crazy? - 이상한 거 해도 돼요?", en: "Can We Go Crazy?", ja: "Can We Go Crazy? - 変なことしてもいいですか？", zh: "Can We Go Crazy? - 可以做奇怪的事吗？" },
          place: { ko: "스페이스 제로, 서울", en: "Space Zero, Seoul", ja: "スペース・ゼロ、ソウル", zh: "Space Zero，首尔" } },
        { year: "2026",
          title: { ko: "비정형 프로토콜", en: "Atypical Protocol", ja: "非定型プロトコル", zh: "非定型协议" },
          place: { ko: "의왕스마트시티 퀀텀, 의왕", en: "Uiwang Smart City Quantum, Uiwang", ja: "義王スマートシティ・クオンタム、義王", zh: "义王智慧城市 Quantum，义王" } },
        { year: "2025",
          title: { ko: "판화 단체전", en: "Printmaking Group Exhibition", ja: "版画グループ展", zh: "版画联展" },
          place: { ko: "상명대학교, 서울", en: "Sangmyung University, Seoul", ja: "祥明大学校、ソウル", zh: "祥明大学，首尔" } },
        { year: "2025",
          title: { ko: "OUR colOUR", en: "OUR colOUR", ja: "OUR colOUR", zh: "OUR colOUR" },
          place: { ko: "스페이스 제로, 서울", en: "Space Zero, Seoul", ja: "スペース・ゼロ、ソウル", zh: "Space Zero，首尔" } },
        { year: "2025",
          title: { ko: "Tradition? Transition!", en: "Tradition? Transition!", ja: "Tradition? Transition!", zh: "Tradition? Transition!" },
          place: { ko: "스페이스 제로, 서울", en: "Space Zero, Seoul", ja: "スペース・ゼロ、ソウル", zh: "Space Zero，首尔" } },
        { year: "2024",
          title: { ko: "맹아 - 풀이나 나무에 새로 돋아 나는 싹, 사물의 시초", en: "Sprout: New Shoots on Grass and Trees, the Beginning of Things", ja: "萌芽 - 草や木に新しく芽生える芽、物事のはじまり", zh: "萌芽 - 草木新生的嫩芽，事物的开端" },
          place: { ko: "상명대학교, 서울", en: "Sangmyung University, Seoul", ja: "祥明大学校、ソウル", zh: "祥明大学，首尔" } },
        { year: "2024",
          title: { ko: "실재와 환상 사이", en: "Between Reality and Fantasy", ja: "実在と幻想のあいだ", zh: "在实在与幻想之间" },
          place: { ko: "상명대학교, 서울", en: "Sangmyung University, Seoul", ja: "祥明大学校、ソウル", zh: "祥明大学，首尔" } }
      ]
    },
    {
      heading: { ko: "학력", en: "Education", ja: "学歴", zh: "教育背景" },
      items: [
        { year: "2024",
          title: { ko: "상명대학교 조형예술학전공 학사 (2027 졸업예정)",
                   en: "BFA in Formative Arts, Sangmyung University (expected 2027)",
                   ja: "祥明大学校 造形芸術学専攻 学士（2027年卒業予定）",
                   zh: "祥明大学 造型艺术学专业 学士（预计2027年毕业）" } }
      ]
    }
  ],

  /* ---------- 기사 ----------
     새 기사를 넣으려면 { ... } 한 덩어리를 복사해 맨 위에 붙이고 고칩니다.
     title은 기사 원래 제목 그대로 둡니다. */
  press: [
    { date: "2026.11.26",
      outlet: { ko: "월간중앙", en: "Monthly JoongAng", ja: "月刊中央", zh: "月刊中央" },
      title: "의왕스마트시티 퀀텀, '비정형 프로토콜' 전시 개최",
      url: "https://www.m-joongang.com/news/articleView.html?idxno=403385" },
    { date: "2026.11.26",
      outlet: { ko: "시선뉴스", en: "Sisun News", ja: "Sisun News", zh: "Sisun News" },
      title: "의왕스마트시티 퀀텀서 '비정형 프로토콜' 전시…일터와 예술의 경계 허문다",
      url: "https://www.sisunnews.co.kr/news/articleView.html?idxno=250515" }
  ],

  /* ---------- 화면에 쓰이는 짧은 말들 ---------- */
  ui: {
    nav: {
      works:   { ko: "작품", en: "Works", ja: "作品", zh: "作品" },
      series:  { ko: "시리즈", en: "Series", ja: "シリーズ", zh: "系列" },
      about:   { ko: "소개", en: "About", ja: "紹介", zh: "简介" },
      cv:      { ko: "이력", en: "CV", ja: "経歴", zh: "履历" },
      press:   { ko: "기사", en: "Press", ja: "記事", zh: "报道" },
      contact: { ko: "연락처", en: "Contact", ja: "連絡先", zh: "联系方式" }
    },
    seeWorks:   { ko: "작품 보기", en: "View works", ja: "作品を見る", zh: "查看作品" },
    form: {
      lead:     { ko: "작업, 전시, 협업에 관한 문의를 남겨 주세요.", en: "For works, exhibitions or collaborations, leave a message here.", ja: "作品・展示・コラボレーションに関するお問い合わせはこちらから。", zh: "关于作品、展览或合作的咨询，请在此留言。" },
      name:     { ko: "이름", en: "Name", ja: "お名前", zh: "姓名" },
      email:    { ko: "이메일", en: "Email", ja: "メールアドレス", zh: "邮箱" },
      message:  { ko: "내용", en: "Message", ja: "お問い合わせ内容", zh: "留言内容" },
      send:     { ko: "보내기", en: "Send", ja: "送信", zh: "发送" },
      sending:  { ko: "보내는 중…", en: "Sending…", ja: "送信中…", zh: "发送中…" },
      sent:     { ko: "보냈어요. 확인하고 답장드릴게요.", en: "Sent. I'll get back to you soon.", ja: "送信しました。確認してご返信します。", zh: "已发送，我会尽快回复。" },
      failed:   { ko: "지금은 여기서 보내지지 않았어요. 아래 버튼을 누르면 메일 앱에서 같은 내용으로 보낼 수 있어요.", en: "The message couldn't be sent from here. Use the button below to send the same message from your mail app.", ja: "ここからは送信できませんでした。下のボタンからメールアプリで同じ内容を送れます。", zh: "暂时无法从这里发送。点击下方按钮，可用邮件应用发送相同内容。" },
      openMail: { ko: "메일 앱으로 보내기", en: "Send from mail app", ja: "メールアプリで送る", zh: "用邮件应用发送" },
      required: { ko: "이름, 이메일, 내용을 모두 적어 주세요.", en: "Please fill in your name, email and message.", ja: "お名前・メールアドレス・内容をすべて入力してください。", zh: "请填写姓名、邮箱和留言内容。" },
      badEmail: { ko: "이메일 주소를 다시 확인해 주세요.", en: "Please check the email address.", ja: "メールアドレスをご確認ください。", zh: "请检查邮箱地址。" }
    },
    readArticle: { ko: "기사 읽기", en: "Read article", ja: "記事を読む", zh: "阅读报道" },
    scroll:     { ko: "내려서 보기", en: "Scroll to enter", ja: "スクロールして見る", zh: "向下滚动查看" },
    skip:       { ko: "본문 바로가기", en: "Skip to content", ja: "本文へ移動", zh: "跳到正文" },
    menu:       { ko: "메뉴", en: "Menu", ja: "メニュー", zh: "菜单" },
    close:      { ko: "닫기", en: "Close", ja: "閉じる", zh: "关闭" },
    prev:       { ko: "이전 작품", en: "Previous", ja: "前の作品", zh: "上一件" },
    next:       { ko: "다음 작품", en: "Next", ja: "次の作品", zh: "下一件" },
    full:       { ko: "원본 크게 보기", en: "Open full image", ja: "原寸で見る", zh: "查看原图" },
    medium:     { ko: "재료", en: "Medium", ja: "素材", zh: "材料" },
    size:       { ko: "크기", en: "Size", ja: "サイズ", zh: "尺寸" },
    year:       { ko: "연도", en: "Year", ja: "制作年", zh: "年份" },
    count:      { ko: "{n}점", en: "{n} works", ja: "{n}点", zh: "{n}件" },
    countOne:   { ko: "{n}점", en: "{n} work", ja: "{n}点", zh: "{n}件" },
    bio:        { ko: "작가 소개", en: "Artist bio", ja: "作家紹介", zh: "艺术家简介" },
    statement:  { ko: "작가노트", en: "Artist statement", ja: "作家ノート", zh: "创作自述" },
    email:      { ko: "이메일", en: "Email", ja: "メール", zh: "邮箱" },
    instagram:  { ko: "인스타그램", en: "Instagram", ja: "Instagram", zh: "Instagram" },
    viewWork:   { ko: "작품 자세히 보기", en: "View work", ja: "作品を見る", zh: "查看作品" },
    language:   { ko: "언어", en: "Language", ja: "言語", zh: "语言" },
    rights:     { ko: "모든 작품 이미지의 저작권은 작가에게 있습니다.", en: "All artwork images are copyright of the artist.", ja: "すべての作品画像の著作権は作家に帰属します。", zh: "所有作品图片的版权归艺术家所有。" }
  }
};
