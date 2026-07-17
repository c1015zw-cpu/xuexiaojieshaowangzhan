const guideCards = [
  {
    id: "arrival",
    href: "/pages/arrival.html",
    kicker: "01",
    title: "报到入校",
    summary: "证件、路线、当天节奏一次理清。",
    items: ["录取通知书、身份证、档案、团组织关系材料分袋放好", "提前保存学校地址：晋中市榆次区创业街839号", "到校先看报到点、宿舍楼、餐厅和快递点四个位置"],
  },
  {
    id: "location",
    href: "/pages/location.html",
    kicker: "02",
    title: "地址地图",
    summary: "学校位置、坐标、导航和到校路线。",
    items: ["官方地址：山西省晋中市榆次区创业街839号", "高德公开坐标：112.639631, 37.676901", "页面内提供高德和百度地图入口"],
  },
  {
    id: "dorm",
    href: "/pages/dorm.html",
    kicker: "03",
    title: "宿舍收纳",
    summary: "少买、好拿、能退换。",
    items: ["先带基础床品和洗漱用品，大件到校后按床位尺寸再买", "插线板、台灯、衣架、收纳盒优先选有质检标识的产品", "宿舍电器功率、门禁、作息以辅导员和公寓通知为准"],
  },
  {
    id: "canteen",
    href: "/pages/food.html",
    kicker: "04",
    title: "吃饭补给",
    summary: "餐厅、外卖、超市的日常打法。",
    items: ["第一周先固定两三个顺路窗口，减少排队和选择成本", "常备水杯、纸巾、肠胃药，军训和早八都用得上", "外卖地址写清宿舍区、楼号和可取餐位置"],
  },
  {
    id: "study",
    href: "/pages/study.html",
    kicker: "05",
    title: "学习节奏",
    summary: "从课表到绩点，把主动权拿回来。",
    items: ["开学两周内熟悉教务系统、培养方案和选课规则", "每门课建一个资料夹：课件、作业、实验报告、复习题分开", "理工类课程别攒问题，实验课和高数类课程尤其要周清"],
  },
  {
    id: "campus",
    href: "/pages/campus.html",
    kicker: "06",
    title: "校园动线",
    summary: "把高频地点和路线走熟。",
    items: ["报到当天标记主楼、教学楼、图书馆、医务室、快递点", "从宿舍到第一节课教室实走一遍，预留早高峰时间", "雨雪天提前看绕行路线，晋中冬季通勤体感会更冷"],
  },
  {
    id: "clubs",
    href: "/pages/clubs.html",
    kicker: "07",
    title: "社团关系",
    summary: "多试，但别把日程排满。",
    items: ["社团、学生组织、竞赛队先试听或试岗，再决定长期投入", "同寝关系优先建立边界：作息、卫生、访客、费用提前说清", "遇到事务性问题先找班委或辅导员，保留通知截图"],
  },
  {
    id: "money",
    href: "/pages/money.html",
    kicker: "08",
    title: "预算奖助",
    summary: "花钱、奖助、兼职和防坑。",
    items: ["第一个月记账：餐饮、交通、网购、社交四类即可", "奖学金、助学金、勤工助学按学院通知准备证明材料", "别急着办校园贷、分期和高价培训，先问辅导员或家长"],
  },
  {
    id: "health-city",
    href: "/pages/health-city.html",
    kicker: "09",
    title: "安全与晋中",
    summary: "健康、防骗、天气和周边生活。",
    items: ["军训备防晒、鞋垫、创可贴和水杯，身体不适及时报告", "保存辅导员、学院办公室、学校保卫或公寓值班电话", "陌生群收费、兼职押金、快递理赔链接都先核验再操作"],
  },
];

const checkpoints = ["证件材料", "手机充电器", "床品尺寸", "校园卡/银行卡", "常用药", "防晒与水杯", "资料备份", "家长联系群边界"];

export default function Home() {
  return (
    <main>
      <nav className="topbar" aria-label="页面导航">
        <a className="brand" href="#top">山西晋中理工学院新生攻略</a>
        <div>
          <a href="#guide">板块</a>
          <a href="#checklist">清单</a>
          <a href="#official">官方信息</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <img src="/campus-hero.png" alt="现代校园步道与教学楼氛围图" />
        <div className="heroOverlay" />
        <div className="heroContent">
          <div className="heroCreator" aria-label="抖音主页身份信息">
            <img src="/douyin-avatar.jpg" alt="有饭吃（工科大）抖音头像" />
            <span>
              <strong>有饭吃（工科大）</strong>
              <small>抖音号 1556734279 · 同城学长视角</small>
            </span>
          </div>
          <p className="eyebrow">2026 Freshman Field Guide</p>
          <h1>把开学第一周，过得清楚一点。</h1>
          <p>
            面向山西晋中理工学院新生的生活导航：报到、宿舍、吃饭、学习、社交、安全和城市出行，拆成可点击板块，按需要展开。
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="#guide">开始查看</a>
            <a className="secondaryButton" href="#checklist">行李清单</a>
          </div>
        </div>
      </section>

      <section className="intro">
        <div>
          <span>学校地址</span>
          <strong>山西省晋中市榆次区创业街839号</strong>
        </div>
        <div>
          <span>办学层次</span>
          <strong>全日制普通本科高校</strong>
        </div>
        <div>
          <span>使用方式</span>
          <strong>点击任一板块展开细节</strong>
        </div>
      </section>

      <section className="sectionHead" id="guide">
        <p>Campus Life Blocks</p>
        <h2>大学生活九个方面</h2>
      </section>

      <section className="cardGrid" aria-label="新生攻略板块">
        {guideCards.map((card) => (
          <a className="guideCard guideLink" href={card.href} key={card.id}>
              <span>{card.kicker}</span>
              <h3>{card.title}</h3>
              <p>{card.summary}</p>
              <small>查看详情</small>
          </a>
        ))}
      </section>

      <section className="split" id="checklist">
        <div>
          <p className="eyebrow dark">Before Departure</p>
          <h2>出发前最后一遍检查</h2>
          <p>不要追求一次性买齐。新生最容易踩坑的是带太多低频物品，真正高频的是证件、床品、充电、药品和通知截图。</p>
        </div>
        <div className="chips">
          {checkpoints.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section className="creatorSpotlight" id="douyin">
        <div>
          <p className="eyebrow">Douyin Creator</p>
          <h2>关注同城学长视角，刷到更真实的大学日常。</h2>
          <p>
            抖音主页：有饭吃（工科大）。内容适合承接新生、家长和同城大学生活流量，可作为本攻略的短视频入口。此模块为个人账号推荐，不代表学校官方发布。
          </p>
          <div className="creatorStats">
            <div><strong>4309</strong><span>获赞</span></div>
            <div><strong>98</strong><span>互关</span></div>
            <div><strong>318</strong><span>关注</span></div>
            <div><strong>325</strong><span>粉丝</span></div>
          </div>
        </div>
        <div className="creatorCard">
          <img src="/douyin-profile.jpg" alt="抖音主页截图：有饭吃（工科大）" />
          <div className="creatorTags">
            <span>抖音号 1556734279</span>
            <span>山西·晋中</span>
            <span>ENFP</span>
            <span>大学生活</span>
          </div>
        </div>
      </section>

      <section className="official" id="official">
        <div>
          <p className="eyebrow dark">Official First</p>
          <h2>重要事项以官方通知为准</h2>
          <p>
            本页是生活攻略，不替代学校迎新通知、辅导员通知、招生章程和学院公告。涉及报到时间、缴费、宿舍分配、军训安排、校规校纪时，以学校最新发布为准。
          </p>
        </div>
        <div className="officialLinks">
          <a href="https://www.sxjzit.edu.cn/" target="_blank" rel="noreferrer">学校官网</a>
          <a href="https://jygl.sxjzit.edu.cn/" target="_blank" rel="noreferrer">就业服务系统</a>
          <a href="tel:03513624910">招生咨询 0351-3624910</a>
        </div>
      </section>
    </main>
  );
}
