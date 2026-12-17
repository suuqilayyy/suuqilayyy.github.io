"use strict";

const emailAddress = "mail.mengxuange@gmail.com";
const chapterPages = {
  zh: [
    {
      slug: "learn",
      category: "LEARN",
      eyebrow: "01 / LEARNING PATH",
      title: "我的大学书架",
      intro: "在西浦，我从计算机的底层原理学起，后来开始研究深度学习，动手做 AI 应用。",
      note: "先理解问题，再决定怎样解。",
      entries: [
        {type: "awards", title: "竞赛与荣誉"},
        {type: "coursework", title: "课程作业"},
        {
          type: "education",
          period: "2024 — 2028",
          title: "西交利物浦大学",
          subtitle: "信息与计算科学 · 本科",
          gpa: "3.97 / 4.00",
          average: "81.7%",
          gradeNote: "校级学业成就奖 · 专业前 10%。均分按大二全部计分课程计算，GPA 为美制换算估值。下方展示部分专业课。",
          grades: [
            ["CPT101","计算机系统",94],
            ["CPT103","数据库概论",86],
            ["CPT102","数据结构",86],
            ["CPT111","Java 编程",85],
            ["CPT104","操作系统概念",85],
            ["INT104","人工智能",81],
            ["SAT102","前沿技术创业技能",81],
          ],
        },
        {
          type: "campus",
          period: "校园参与",
          title: "校园参与与服务",
        },
      ],
    },
    {
      slug: "work",
      category: "WORK",
      eyebrow: "02 / PROFESSIONAL EXPERIENCE",
      title: "实习档案",
      intro: "在镇江，我和客户一起梳理业务流程。在苏州，我为医院的消防资料设计检索方案。",
      note: "每个可用的方案，都始于听懂现场。",
      entries: [
        {
          type: "experience",
          period: "2026.06 — 2026.09",
          title: "镇江嘉创网络科技有限公司",
          subtitle: "项目助理 · 项目部",
          items: [
            "与客户梳理业务流程，编写 PRD 与产品开发文档。",
            "拆分页面交互、接口说明与开发任务；使用 AI 编程工具辅助开发，并参与前后端联调、问题复现及回归验收。",
          ],
        },
        {
          type: "experience",
          period: "2026.03 — 2026.06",
          title: "苏州物图科技有限公司",
          subtitle: "AI Agent 开发实习生 · 医院智慧消防",
          items: [
            "围绕消防、安保和维保人员查询预案、核对设备档案与整改隐患的需求，整理资料清单、接口依赖和验收条件，编写建设方案。",
            "从文档解析、来源引用、工作流和私有化运维成本等方面比较 AnythingLLM、Dify、MaxKB 和 RAGFlow，完成开源模型本地部署。",
            "设计检索增强问答流程。法规和预案按章节切分，回答附上检索到的原文出处。设备统计由业务后端计算，模型根据结果生成说明。",
            "院内部署方案采用自研前端、业务后端、RAGFlow 知识库和 Ollama 本地推理服务。计划先用模拟数据核对问答与引用，再接入院内接口，逐项验收权限隔离、日志和资料更新。",
          ],
        },
      ],
    },
    {
      slug: "create",
      category: "CREATE",
      eyebrow: "03 / PRODUCTS & PROTOTYPES",
      title: "我的项目手记",
      intro: "这里有我独立开发的工具，也有和朋友们在黑客松里一起做出的原型。",
      note: "把一条流程跑通，也是一种创造。",
      entries: [
        {
          type: "project",
          period: "重点项目 · B2B 销售工具",
          title: "Gencefe · 海外客户邮件工作台",
          subtitle: "独立全栈开发 · 持续迭代",
          description: "给生命科学行业的海外销售团队做的邮件工作台。销售从客户资料和产品知识库生成英文初稿，逐封审核后排期，在同一页面查看回信和跟进记录。",
          design: "我用 FastAPI 和 SQLite 把审核绑定到具体的草稿版本。正文或附件一改，旧排期就失效。邮件服务超时后，系统暂停等待核对，避免同一封信发两次。",
          caseStudy: [
            ["一封邮件从哪里开始", "以展会后跟进一位研究人员为例。销售导入 CSV 后，系统按邮箱合并重复联系人，保留来源、个性化备注和停止联系状态。客户资料说明为什么联系对方，公司英文知识库提供可引用的产品信息，销售在审核页对照两边资料修改草稿。"],
            ["审核通过后还能改吗？", "能。排期时我保存当时的邮件内容、附件快照和草稿摘要。实际取件前，后端重新检查审核状态、停止联系标记和摘要。只要版本不一致就取消旧队列项，修改后的版本需要重新审核。这样即使编辑和发送同时发生，队列也能识别已过期的稿件。"],
            ["多个邮箱如何共用一个额度", "我用 SQLite 的 BEGIN IMMEDIATE 事务把检查额度和领取任务放在一起。两个后台任务同时申请最后一个名额时，后一个要等前一个提交后再读取计数。系统同时检查全局、活动、机构和邮箱限制。同一机构的联系人分到相同的 A/B 文案版本，减少版本互相干扰。"],
            ["接口超时，为什么要暂停？", "邮件服务可能已经接收了邮件，只是响应没能返回。我把这种记录标成“结果待确认”，保留已占额度并暂停活动，交给销售核对发件箱。接口返回成功只表示服务商已接收，不能据此推断对方收到了邮件。"],
            ["收到回信之后", "后端用 Message-ID 或内容摘要去重，用规则区分询价、延期、转介、退信等意图，保留人工复核记录。明确退订或退信的地址会停止后续联系。关系图按机构和转介邮箱串起联系人，AI 日报只接收结构化分析结果。"],
            ["验证与企业接入方案", "本地版本通过 28 项后端测试，覆盖重复导入、审核失效、并发限额、超时和退订等情况。V3.0 方案还包括 Zoho 企业邮箱授权、管理员和操作员权限划分、跨人员脱敏查重、资料 OCR 与企业服务器部署验收。"]
          ],
          images: [["assets/projects/gencefe-dashboard.webp","Gencefe 邮件工作台界面"]],
        },
        {
          type: "project",
          period: "AI 应用",
          title: "EternalBond · AI 情感胶囊",
          subtitle: "技术负责人 · 西浦全球创业梦想家大赛二等奖",
          description: "选定收件人、语气和纪念日，把留给亲友的话制作成可播放的纪念视频。",
          design: "我用 React 和 TypeScript 开发制作页。每次生成都绑定作品编号，切换作品后，旧任务即使晚一步返回，也不会覆盖当前视频。",
          images: [
            ["assets/projects/eternabond-editor.webp","EternalBond 情感胶囊制作界面"],
            ["assets/awards/eternalbond.webp","EternalBond · 数字情感遗产项目参赛证书"],
            ["assets/projects/eternalbond-prize.webp","健康生活与文化科技赛道 · 二等奖，团队奖金 15,000 元"],
            ["assets/projects/eternalbond-award.webp","创业梦想家大赛 · 赛道 2 获奖名单节选（第 23 项，二等奖）"],
          ],
          links: [
            { label: "GitHub 仓库", href: "https://github.com/suuqilayyy/EternalBond---AI-Legacy" },
          ],
        },
        {
          type: "project",
          period: "机器人 · 黑客松",
          title: "AI 居家照护 · AdventureX",
          subtitle: "软硬件适配与开发 · 赛道第二名",
          description: "在居家照护原型中，使用者通过戒指发出指令，让机器狗执行相应动作。",
          design: "我参与接入智能戒指 SDK，把输入事件映射到动作指令，再通过 DimOS 联调应用和机器狗。团队完成了内部场景演示。",
          images: [
            ["assets/projects/adventurex-poster.webp","AdventureX PAWN BedPilot 项目展示"],
            ["assets/projects/adventurex-ring.webp","AdventureX · 可穿戴设备显示实拍"],
            ["assets/projects/adventurex-demo.webp","AdventureX · 机器狗与点云可视化联调"],
          ],
          links: [
            { label: "AdventureX 作品页", href: "https://gallery.adventure-x.cn/projects/cmrz9xy24000c02jr69qz2vsn" },
          ],
        },
        {
          type: "project",
          period: "AI 原型",
          title: "StoryBox AI · 线下社交挑战",
          subtitle: "技术负责人 · 西浦 AI 数智融合竞赛优胜奖",
          description: "朋友聚会时，StoryBox AI 会给出一个当场能玩的挑战，比如默契考验或创意拍摄。",
          design: "我负责决赛演示原型。参与者点击「快速开始」，系统即时生成一项挑战，并把玩法显示在同一块屏幕上，方便大家一起读题。",
        },
      ],
    },
    {
      slug: "research",
      category: "RESEARCH",
      eyebrow: "04 / RESEARCH",
      title: "研究笔记",
      intro: "智能体怎么决定下一步去哪儿？它能记住哪些经验，又能从错误中学到什么？",
      note: "好的结果，也要有好的证据。",
      entries: [
        {
          type: "research",
          period: "AAAI 2027 · 在审",
          title: "DIG · 没有任务奖励，智能体该探索哪里？",
          subtitle: "论文第二作者 · JAX / Flax",
          description: "智能体尝试一个动作后，对环境规律多了解了多少？DIG 用深度共轭先验直接算出这一步的信息增益，鼓励智能体收集更有用的经验。我参与了算法实现、训练调优和策略可视化。",
          result: ["10 / 14", "在 14 个 Gymnax 环境中，用 DIG 数据训练的下游策略有 10 项平均回报最高或并列最高。"],
          paper: "Unsupervised Exploration with Deep Information Gain from Conjugate Priors",
          sections: [
            ["什么样的经验值得收集？", "以摆杆任务为例，探索时智能体看不到把杆立起来能得多少分。它可以先试不同的力矩，观察杆怎么摆。等拿到任务奖励后，再用收集到的数据离线学习控制策略。我们想知道，哪种探索方式能让后续学习更有效？"],
            ["用信息增益引导探索", "深度信息增益（DIG）用神经网络把当前状态和动作映射为深度共轭先验（DCP）的参数，描述模型对环境变化规律的初始判断。观察下一状态后，模型可以直接算出更新后的分布。新旧分布之间的 KL 散度越大，探索策略 SAC 得到的内在奖励就越高。"],
            ["论文贡献", "我们给出了指定先验的网络初始化方法。在批次特征矩阵满足满秩条件时，调整网络末层就能在观测点精确实现共轭更新。单次信息增益及其期望（互信息）都有闭式表达式，计算奖励时无需再运行一次更新后的网络。收敛性分析限定在广义线性模型假设下。"],
            ["我的工作", "从 2025 年 SURF 暑研开始，我参与了 JAX / Flax 版算法的实现与优化，调整训练参数和经验回放采样，并把策略在环境中的行为可视化。"],
            ["如何比较探索质量", "在离散与连续、随机与确定的 14 个 Gymnax 环境中，我们比较了 DIG、分歧法（DIS）、赋能法（EMP）和使用任务奖励的 SAC。每种方法收集 10 万条状态转移，Catch 为 1 万条。随后统一用隐式 Q 学习（IQL）离线训练 100 万步。下表取 8 次训练各自的最佳评估回报，列出均值和标准差。"],
          ],
          comparison: [["环境","最佳对照（EMP）","DIG"],["Breakout","9.00 ± 1.22","11.47 ± 0.86"],["Pendulum","−300 ± 285","−167 ± 14"]],
          interpretation: "DIG 在 14 个环境中有 9 项平均回报最高，另有 1 项并列最高。上表两项任务的回报都越高越好。Pendulum 以负值记录惩罚，所以 −167 优于 −300。",
          finding: ["先验和编码器有多重要？", "在单独进行的消融实验中，每种配置重复 4 次。把 Jeffreys 先验换成随机初始化后，Pendulum 的平均回报从 −167 降到 −878。冻结编码器后，Breakout 的平均回报从 11.47 降到 5.61。"],
        },
        {
          type: "research",
          period: "CCL 2026 Workshop Eval · 已接收",
          title: "SAGE-HARA · 自动驾驶危害分析与风险评估",
          subtitle: "论文第一作者",
          description: "车辆意外加速时，怎样评估风险并说明理由？我把风险判定和解释生成分成两步。系统先根据历史案例和字段约束定级，再让大模型引用相似案例解释已确定的结论。",
          result: ["82.98", "官方评测总分。另在本地分组五折验证中，五个字段的平均准确率为 93.54%，比加权 kNN 高 16.60 个百分点。"],
          paper: "SAGE-HARA: Structured Assessment with Grounded Explanations for HARA",
          sections: [
            ["从一个停车场场景说起", "一辆静止的车突然输出驱动力，前方 5 米有一名弱势道路使用者。系统要描述可能发生的碰撞，还要评估场景出现的频率、潜在伤害和避险难度。论文示例给出的预测为 E4、S3、C1，对应 ASIL B。该测试样例的标准答案未公开。"],
            ["按字段选取案例证据", "我把道路、车辆动作、相对位置、速度和距离等特征按不同粒度组合，既匹配完整场景，也参考局部相似的训练案例。系统把案例频次和统计先验结合起来。评估暴露度（E）时更看重道路与运动模式，判断可控性（C）时更看重相对位置与速度。"],
            ["先定级，再生成解释", "校准 E、严重度（S）和 C 后，系统根据三者的组合确定汽车安全完整性等级（ASIL A–D）或质量管理类别（QM）。按评测约定，QM 的安全目标与故障容错时间间隔（FTTI）均填“/”，其他等级则给出目标和时间阈值。Qwen3.6-27B 根据检索到的训练案例和规则生成中文理由，不能改写风险标签。"],
            ["怎样检验新场景上的表现", "3,000 条脱敏工业案例中，1,600 条有训练标签。我们把 11 个输入字段完全相同的案例放在同一折，避免同一组合同时出现在训练和验证中。准确率取 E、S、C、ASIL、FTTI 五项的平均值，Macro-F1 取前四项的平均值。"],
          ],
          comparison: [["本地五折验证","平均准确率","Macro-F1"],["随机划分","94.66%","75.25%"],["分组 · 加权 kNN","76.94%","43.80%"],["分组 · SAGE-HARA","93.54%","73.82%"]],
          interpretation: "分组后，SAGE-HARA 的平均准确率比加权 kNN 高 16.60 个百分点。让所有字段共用一套权重，平均准确率比完整系统低 2.83 个百分点。单独移除校准规则，低 1.43 个百分点。",
          finding: ["官方测试与误差分析", "危险事件识别与场景描述得 85.60 分（40%），结构化风险评估得 81.24 分（60%），加权总分为 82.98。可控性最难判断，官方 Macro-F1 为 63.96%，误差还可能传递给 ASIL 和 FTTI。我们核对了解释末句的标签一致性，解释中间的事实依据仍需进一步验证。"],
          links: [
            { label: "GitHub 仓库", href: "https://github.com/suuqilayyy/AutoHARA-CCL2026" },
          ],
        },
        {
          type: "research",
          period: "研究中 · Qwen3-4B",
          title: "Harness · 推理可靠性",
          description: "我参与答案解析和分层评估。在 8 道 MedQA 开发题、每题 3 个随机种子的对照中，格式失败次数从 23/24 降到 0/24。这组小样本只验证了输出格式，不能据此推断准确率提升。",
        },
      ],
    },
    {
      slug: "contact",
      category: "NEXT CHAPTER",
      eyebrow: "05 / WHAT'S NEXT",
      title: "下一章，一起写吗？",
      intro: "我在寻找 AI 产品与软件开发实习。也欢迎来聊聊强化学习、智能体或下一个黑客松点子。",
    },
  ],
  en: [
    {
      slug: "learn",
      category: "LEARN",
      eyebrow: "01 / LEARNING PATH",
      title: "My university bookshelf",
      intro: "At XJTLU, learning how computers work led me to study deep learning and build AI applications.",
      note: "Understand the problem before choosing the solution.",
      entries: [
        {type: "awards", title: "Competitions and honors"},
        {type: "coursework", title: "Coursework"},
        {
          type: "education",
          period: "2024 — 2028",
          title: "Xi’an Jiaotong-Liverpool University",
          subtitle: "BSc Information and Computing Science",
          gpa: "3.97 / 4.00",
          average: "81.7%",
          gradeNote: "University Academic Achievement Award · Top 10% of my programme. The average covers all graded Year 2 modules. The US GPA is an estimate. Selected marks are shown below.",
          grades: [
            ["CPT101","Computer Systems",94],
            ["CPT103","Introduction to Databases",86],
            ["CPT102","Data Structures",86],
            ["CPT111","Java Programming",85],
            ["CPT104","Operating Systems Concepts",85],
            ["INT104","Artificial Intelligence",81],
            ["SAT102","Entrepreneurial Skills for Advanced Technologies",81],
          ],
        },
        {
          type: "campus",
          period: "Campus",
          title: "Campus participation and service",
        },
      ],
    },
    {
      slug: "work",
      category: "WORK",
      eyebrow: "02 / PROFESSIONAL EXPERIENCE",
      title: "Internship files",
      intro: "In Zhenjiang, I mapped workflows with clients. In Suzhou, I designed a search system for hospital fire safety records.",
      note: "Useful solutions begin by listening closely.",
      entries: [
        {
          type: "experience",
          period: "Jun 2026 — Sep 2026",
          title: "Zhenjiang Jiachuang Network Technology",
          subtitle: "Project Assistant · Project Department",
          items: [
            "Mapped customer workflows and wrote PRDs and product-development documentation.",
            "Broke work into page interactions, API specifications and tasks; assisted development with AI coding tools and joined integration, issue reproduction and regression checks.",
          ],
        },
        {
          type: "experience",
          period: "Mar 2026 — Jun 2026",
          title: "Suzhou Wutu Technology",
          subtitle: "AI Agent Development Intern · Hospital fire safety",
          items: [
            "Mapped fire-safety, security and maintenance staff needs for regulatory and emergency-plan lookup, equipment records and hazard remediation; documented scope, source materials, API dependencies, phases and acceptance criteria.",
            "Compared AnythingLLM, Dify, MaxKB and RAGFlow across private deployment, document parsing, retrieval, workflows and maintenance, and validated a locally deployed open-source model.",
            "Designed a retrieval workflow that indexes regulations and emergency plans by section and cites the supporting passages. The backend calculates equipment statistics for the model to explain.",
            "Proposed running a custom frontend, backend, RAGFlow and Ollama on the hospital network. The plan starts with mock data and citation checks, followed by API integration and checks for access control, logs and document updates.",
          ],
        },
      ],
    },
    {
      slug: "create",
      category: "CREATE",
      eyebrow: "03 / PRODUCTS & PROTOTYPES",
      title: "Project journal",
      intro: "A few tools I built on my own and prototypes I made with friends at hackathons.",
      note: "Getting a real workflow to run is a kind of creation.",
      entries: [
        {
          type: "project",
          period: "Featured project · B2B sales",
          title: "Gencefe · Overseas email workspace",
          subtitle: "Independent full-stack developer · Ongoing",
          description: "An email workspace for life science sales teams. Reps draft English messages from contact notes and product documents, review each email, schedule it and track replies in one place.",
          design: "I tied approvals to draft versions in FastAPI and SQLite. Editing the body or attachments invalidates the old schedule. If the provider times out, the campaign pauses for review to prevent duplicate sends.",
          caseStudy: [
            ["From a lead to a draft", "A rep follows up with a researcher after a trade show. A CSV import merges matching email addresses while preserving source information, personal notes and contact restrictions. The contact record explains the reason for writing. The company knowledge base supplies product facts for the rep to check."],
            ["What if an approved draft changes?", "Scheduling saves a snapshot of the message, attachments and a draft hash. Before claiming a message, the backend checks the approval, suppression flag and current hash. Stale items are cancelled and the revised draft goes back for review."],
            ["Sharing a limit across mailboxes", "A SQLite BEGIN IMMEDIATE transaction covers both checking limits and reserving the message. Two workers competing for the last slot must read the counters in sequence. Global, campaign, organization and mailbox limits apply. Each organization gets a consistent A/B variant."],
            ["When a timeout is ambiguous", "A provider may have accepted an email before the response was lost. An ambiguous result counts against the limit and pauses the campaign until a rep checks the sent folder. Provider acceptance alone cannot establish inbox delivery."],
            ["Handling replies", "Message IDs or content hashes deduplicate replies. Rules classify inquiries, deferrals, referrals and bounces. Explicit opt-outs and bounces suppress further contact. Reps can review decisions and explore links between contacts, institutions and referrals. The AI recap uses structured analysis only."],
            ["Testing and rollout", "The local build passed 28 backend tests covering repeated imports, invalidated approvals, concurrent limits, timeouts and opt-outs. The V3.0 proposal covers Zoho authorization, role-based isolation, masked duplicate detection across users, OCR and deployment checks."]
          ],
          images: [["assets/projects/gencefe-dashboard.webp","Gencefe email-workspace dashboard"]],
        },
        {
          type: "project",
          period: "AI application",
          title: "EternalBond · AI time capsule",
          subtitle: "Technical lead · Entrepreneurship competition, second prize",
          description: "Choose a recipient, tone and milestone, then turn a message to a loved one into a keepsake video.",
          design: "I built the editor in React and TypeScript. Each generation request carries a project ID so a late response can’t replace a different video after the user switches projects.",
          images: [
            ["assets/projects/eternabond-editor.webp","EternalBond keepsake-message editor"],
            ["assets/awards/eternalbond.webp","EternalBond · Digital emotional heritage project certificate"],
            ["assets/projects/eternalbond-prize.webp","Healthy Living and Cultural Technology · Second prize, RMB 15,000 for the team"],
            ["assets/projects/eternalbond-award.webp","Entrepreneurship competition · Track 2 results, entry 23, second prize"],
          ],
          links: [
            { label: "GitHub repository", href: "https://github.com/suuqilayyy/EternalBond---AI-Legacy" },
          ],
        },
        {
          type: "project",
          period: "Robotics · Hackathon",
          title: "AI Home Care · AdventureX",
          subtitle: "Hardware / software integration · Track second prize",
          description: "Our home-care prototype lets someone use a smart ring to signal a robot dog.",
          design: "I helped connect the ring SDK, map input events to actions and test the app with the robot through DimOS for an internal demonstration.",
          images: [
            ["assets/projects/adventurex-poster.webp","AdventureX PAWN BedPilot project overview"],
            ["assets/projects/adventurex-ring.webp","AdventureX · Wearable display at the hackathon"],
            ["assets/projects/adventurex-demo.webp","AdventureX · Robot and point-cloud visualization"],
          ],
          links: [
            { label: "AdventureX project page", href: "https://gallery.adventure-x.cn/projects/cmrz9xy24000c02jr69qz2vsn" },
          ],
        },
        {
          type: "project",
          period: "AI prototype",
          title: "StoryBox AI · Offline social challenges",
          subtitle: "Technical lead · XJTLU AI Digital-Intelligence competition award",
          description: "StoryBox AI gives friends a challenge to try together, such as a photo prompt or a game of guessing each other’s answers.",
          design: "I built the prototype for the final pitch. One tap generates a challenge and puts the instructions on a shared screen so the group can start playing together.",
        },
      ],
    },
    {
      slug: "research",
      category: "RESEARCH",
      eyebrow: "04 / RESEARCH",
      title: "Research notes",
      intro: "How do agents decide where to explore, what to remember and how to learn from mistakes?",
      note: "Good results deserve good evidence.",
      entries: [
        {
          type: "research",
          period: "AAAI 2027 · Under review",
          title: "DIG · Where should an agent explore without rewards?",
          subtitle: "Second author · JAX / Flax",
          description: "DIG uses a deep conjugate prior to calculate how much each observation changes an agent’s understanding of its environment. That information gain rewards exploration. I worked on implementation, training and policy visualization.",
          result: ["10 / 14", "Policies trained on DIG data had the highest or joint-highest mean return in 10 of 14 Gymnax environments."],
          paper: "Unsupervised Exploration with Deep Information Gain from Conjugate Priors",
          sections: [
            ["Which experiences are worth collecting?", "Imagine exploring Pendulum without a reward for keeping the pole upright. An agent can try different torques and observe how the pole swings. Once rewards become available, it learns a control policy offline. Which exploration strategy collected the most useful data?"],
            ["Rewarding information gain", "A neural network maps the state and action to parameters of a Deep Conjugate Prior (DCP) over the transition dynamics. Observing the next state yields a posterior analytically. The KL divergence from the posterior to the prior measures how much the agent learned and supplies the intrinsic reward for Soft Actor-Critic (SAC)."],
            ["What the paper contributes", "We initialize the network to express a chosen prior. When the batch feature matrix has full rank, a final-layer update matches the conjugate posterior at observed inputs. Both information gain and its expectation (mutual information) have closed forms, avoiding a second network pass for the reward. The convergence analysis assumes a generalized linear model."],
            ["My role", "Starting with my 2025 SURF project, I helped implement and optimize the algorithm in JAX and Flax, tuned training and replay sampling, and visualized the resulting policies."],
            ["Comparing the data", "We compared DIG, Disagreement (DIS), Empowerment (EMP) and reward-guided SAC in discrete, continuous, deterministic and stochastic Gymnax settings. Each explorer collected 100,000 transitions (10,000 for Catch). We trained the same Implicit Q-Learning (IQL) agent offline for one million steps. The table shows the mean and standard deviation of the best evaluation return from each of eight runs."],
          ],
          comparison: [["Environment","Best baseline (EMP)","DIG"],["Breakout","9.00 ± 1.22","11.47 ± 0.86"],["Pendulum","−300 ± 285","−167 ± 14"]],
          interpretation: "DIG had the highest mean return in nine environments and tied for the highest in one more. Higher returns are better in both examples. Pendulum reports penalties as negative rewards, so −167 beats −300.",
          finding: ["How much did the prior and encoder matter?", "In separate four-run ablations, replacing the Jeffreys prior with random initialization reduced mean Pendulum return from −167 to −878. Freezing the encoder reduced Breakout from 11.47 to 5.61."],
        },
        {
          type: "research",
          period: "CCL 2026 Workshop Eval · Accepted",
          title: "SAGE-HARA · Assessing risk in autonomous driving",
          subtitle: "First author",
          description: "How risky is unintended acceleration, and why? I separated risk assessment from explanation. The system assigns risk labels using historical cases and consistency rules, then a language model explains those fixed decisions using retrieved evidence.",
          result: ["82.98", "Official overall score. In local grouped five-fold validation, mean accuracy across five fields reached 93.54%, up 16.60 percentage points over weighted kNN."],
          paper: "SAGE-HARA: Structured Assessment with Grounded Explanations for HARA",
          sections: [
            ["A parking-area example", "A stationary car suddenly delivers drive torque with a vulnerable road user five metres ahead. Hazard Analysis and Risk Assessment (HARA) describes the potential collision and assesses exposure, severity and controllability. Our example predicts E4, S3 and C1, leading to ASIL B. The test label is unavailable."],
            ["Choosing evidence for each field", "I matched training records at several levels of detail, from entire scenarios to combinations of road layout, manoeuvre, relative position, speed and distance. The predictor combines label frequencies with statistical priors. Road and motion patterns carry more weight for exposure (E), while relative position and speed matter more for controllability (C)."],
            ["Fixing labels before generating explanations", "Once E, severity (S) and C are calibrated, their combination determines the Automotive Safety Integrity Level (ASIL A–D) or Quality Management (QM) class. QM records use a slash for the safety goal and fault-tolerant time interval (FTTI). Other records receive a goal and a numerical threshold. Qwen3.6-27B uses retrieved training cases and rules to explain the fixed labels in Chinese."],
            ["Testing unseen combinations", "Of 3,000 de-identified industrial cases, 1,600 had training labels. We kept identical combinations of all 11 input fields in the same fold to prevent duplicates crossing the training and validation boundary. Mean accuracy covers E, S, C, ASIL and FTTI. Mean Macro-F1 covers the first four fields."],
          ],
          comparison: [["Local split","Mean accuracy","Macro-F1"],["Random rows","94.66%","75.25%"],["Grouped · kNN","76.94%","43.80%"],["Grouped · SAGE-HARA","93.54%","73.82%"]],
          interpretation: "Grouped mean accuracy exceeded weighted kNN by 16.60 percentage points. Sharing weights across fields reduced accuracy by 2.83 points relative to the full system. Removing calibration rules alone reduced it by 1.43 points.",
          finding: ["Official test and error analysis", "Event identification and description scored 85.60 (40%) and structured risk assessment scored 81.24 (60%), yielding 82.98 overall. Controllability had the lowest official Macro-F1 at 63.96%. Errors there can affect ASIL and FTTI. We checked the labels in the last sentence of each explanation. Intermediate factual claims still need verification."],
          links: [
            { label: "GitHub repository", href: "https://github.com/suuqilayyy/AutoHARA-CCL2026" },
          ],
        },
        {
          type: "research",
          period: "Ongoing · Qwen3-4B",
          title: "Harness · Reasoning reliability",
          description: "I worked on answer parsing and stratified evaluation. Across eight MedQA development questions with three seeds each, formatting failures fell from 23/24 to 0/24. This small experiment only tested formatting. It does not establish an accuracy gain.",
        },
      ],
    },
    {
      slug: "contact",
      category: "NEXT CHAPTER",
      eyebrow: "05 / WHAT'S NEXT",
      title: "What shall we build next?",
      intro: "I’m looking for internships in AI product management and software engineering. I’d love to talk about reinforcement learning, agents or your next hackathon idea.",
    },
  ],
};

const select = selector => document.querySelector(selector);
const spread = select('#spread');
const reader = select('#reader');
const resumeDialog = select('dialog[aria-labelledby="cv-title"]');
const certificate = select('#certificate');
const gallery = select('#award-gallery');
const study = select('#study');
const evidence = select('#evidence');
const report = select('#report');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const chapters = chapterPages.zh.map(chapter => chapter.slug);
const labels = {
  zh: ['学习', '经历', '作品', '研究', '联系'],
  en: ['Learn', 'Work', 'Projects', 'Research', 'Contact']
};
const extraProjects = [
  ['Are U Human', 'CPX 2026 Track 2 · 二等奖', 'CPX 2026 Track 2 · Second prize',
    '在一个只允许真人进入的虚构论坛里，玩家要通过一系列互动，证明屏幕前是自己。','Players face a series of checks to prove they are human before entering a fictional forum.',
    '我用 Web Audio 把录音实时绘成波形，让玩家知道麦克风是否接收到声音。拒绝授权时，页面会说明录音为何无法开始。','I used Web Audio to draw a live waveform so players could see the microphone picking up sound. If access is denied, the interface explains why recording cannot start.', 'yaobii-lab/are-u-human'],
  ['Voyager', '开源贡献 · PR #1111 已合并', 'Open source · PR #1111 merged',
    '这款浏览器扩展帮助用户整理和阅读 AI 对话。调整阅读宽度后，新会话的输入框曾经会偏离正文。','This browser extension helps people organize AI chats. Changing the reading width could leave the new-chat composer out of alignment.',
    '我统一了两套表单布局的对齐方式，并用 TypeScript 补上不同阅读宽度下的回归测试。','I fixed the alignment in both form layouts and added TypeScript regression tests for different reading widths.', 'voyager-crew/voyager/pull/1111'],
  ['FinClear', '合同解读 · 前端开发', 'Contract reader · Frontend',
    '签约前，用户可以上传合同，让 AI 用日常语言解释费用和容易忽略的条款。','Before signing, readers can upload a contract for plain-language explanations of fees and terms they may have missed.',
    '我用 React 和 TypeScript 实现上传页。用户能先在浏览器里用 Canvas 遮盖敏感信息，页面也会检查文件类型和大小。','I built the React and TypeScript upload page with file type and size checks. A Canvas tool lets readers mask sensitive areas in the browser before uploading.', 'suuqilayyy/2026-DKUHackSon-FinClear'],
  ['东方云链', '跨境电商 · 多智能体协作与客服后端', 'E-commerce · Multi-agent workflow and support backend',
    '卖家输入一款商品的材质、风格和目标市场，五个智能体协作完成市场分析、英文商品文案、品牌审核、配图和上市报告。','Five agents turn a seller’s brief into market research, English listing copy, a brand review, product imagery and a launch report.',
    '团队用千帆 AppBuilder 编排工作流。质检发现禁用词后，把具体修改意见退回文案节点，审核通过才生成配图。我还用 Spring Boot 和 WebSocket 开发了客服端的资料检索与草稿推送。','Our AppBuilder workflow sends flagged wording back for revision before generating images. I also built product lookup and draft delivery for the support tool with Spring Boot and WebSocket.', 'suuqilayyy/DongFangYunLian']
];
for (const edition of ['zh', 'en']) {
  const english = edition === 'en';
  const projects = chapterPages[edition][2].entries;
  const extra = extraProjects.map(([title, role, roleEn, description, descriptionEn, design, designEn, path]) => ({
    title, subtitle: english ? roleEn : role, description: english ? descriptionEn : description,
    design: english ? designEn : design,
    links: [{ label: path.includes('/pull/') ? 'PR #1111' : 'GitHub', href: `https://github.com/${path}` }]
  }));
  extra[0].links.push({ label: english ? 'Live demo' : '在线体验', href: 'https://ariari.art/' });
  extra[1].links.unshift({label:english ? 'Voyager product guide' : 'Voyager 插件介绍',href:'https://voyager.nagi.fun/'});
  extra[2].images = [['assets/projects/finclear-landing.webp',english ? 'FinClear contract-analysis landing page' : 'FinClear 合同解读首页']];
  extra[3].title = english ? 'EastCloud Chain' : '东方云链 · EastCloud Chain';
  extra[3].images = [['assets/projects/eastcloud.webp',english ? 'EastCloud Chain · Silk cheongsam brief and market insights' : '东方云链 · 桑蚕丝旗袍的商品需求和市场分析结果']];
  extra[3].caseStudy = english ? [
    ['A silk cheongsam for a new market', 'In our demo, a seller describes a green silk cheongsam with traditional Chinese details. The research agent returns audience, pricing and buyer concerns in structured JSON. The writing agent combines those fields with brand guidelines to produce an English listing and a Chinese translation.'],
    ['A review step that can send work back', 'The reviewer checks brand voice, prohibited claims and cultural context. A rejection sends specific feedback back to the writer. After approval, the visual agent uses the brief, research and copy to generate an image. The final agent assembles the launch report.'],
    ['Customer support extension', 'The repository also contains a separate smart-cs prototype. I implemented Spring Boot endpoints to retrieve relevant passages from product PDFs. WebSocket pushes the suggested English reply to the support interface for a person to edit.']
  ] : [
    ['一件旗袍的上架准备', '演示中，卖家想把一件绿色桑蚕丝旗袍推向美国市场。市场分析智能体将目标人群、价格区间和顾客顾虑整理成 JSON。文案智能体结合这些字段与品牌知识库，撰写英文商品标题、卖点和中文对照。'],
    ['质检不通过时怎么办？', '审核智能体逐项检查品牌语气、禁用词和文化语境。例如文案出现品牌禁用的 “Best”，审核节点会把原因和修改意见发回文案节点。通过后，配图智能体结合原始需求、市场情报和定稿生成图片，最后一个智能体将图文和分析汇总成上市报告。'],
    ['客服后端的独立原型', '仓库中的 smart-cs 用于售后咨询。我用 Spring Boot 实现产品资料检索接口，从 PDF 中找出和问题相关的段落，再用 WebSocket 把英文回复草稿推送到客服页面，方便客服核对并修改。']
  ];
  chapterPages[edition][2].entries = [projects[0], projects[1], extra[0], projects[3], extra[1], projects[2], extra[3], extra[2]];
}

function preference(key, value) {
  try {
    if (value !== undefined) localStorage.setItem(`mg-${key}`, value);
    return localStorage.getItem(`mg-${key}`);
  } catch { return null; }
}

let language = preference('language') === 'en' ? 'en' : 'zh';
let night = preference('night') === 'true';
let sound = preference('sound') === 'true';
let current = 0;
let audio;
const selections = [0, 0, 0, 0, 0];
const local = (chinese, english) => language === 'en' ? english : chinese;
const pad = number => String(number).padStart(2, '0');
const awards = [
  ['mcm','MCM 2026','美国大学生数学建模竞赛 · 荣誉提名奖（H 奖）','Mathematical Contest in Modeling · Honorable Mention','26MCM'],
  ['upc','UPC 2025','美国大学生物理竞赛 · 银奖','University Physics Competition · Silver Medal','25UPC-silver%20medal'],
  ['adventure','AdventureX 2026','PAWN 赛道 · 第二名','PAWN Track · Second Place'],
  ['eternalbond','EternalBond 2026','西浦全球创业梦想家大赛 · 二等奖','XJTLU Global Entrepreneurial Dream-chasers Competition · Second Prize'],
  ['academic','XJTLU 2026–27','校级学业成就奖 · 专业前 10%','University Academic Achievement Award · Top 10%'],
  ['apmcm-nov','APMCM 2025 · 11','亚太地区大学生数学建模竞赛 · 英文赛三等奖','Asia and Pacific Mathematical Contest in Modeling · Third Prize (English)','25APMCMen-third%20prize'],
  ['apmcm-jul','APMCM 2025 · 07','亚太地区大学生数学建模竞赛 · 中文赛三等奖','Asia and Pacific Mathematical Contest in Modeling · Third Prize (Chinese)','25APMCMch-third%20prize'],
  ['rlls','RLLS 2026','西浦研究导向型学习研讨会 · 学习创新潜力奖','XJTLU Research-led Learning Symposium · Promising Learning Innovation Award'],
  ['student','XJTLU 2025','校级全面发展优秀学生','University Model Student for All-Round Excellence'],
  ['enterprise','i-Star 2026','西浦五星评优 · 创业之星','XJTLU i-Star · Entrepreneurship Star'],
  ['storybox','StoryBox AI 2025','西浦 AI 数智融合大学生创新创业大赛 · 优胜奖','XJTLU AI Innovation and Entrepreneurship Competition · Merit Award'],
  ['design','A-Design 2026','首届设计创新大赛 · 三等奖','Design Innovation Competition · Third Prize'],
  ['bsa','BSA 2024','商业模拟大赛 · 团体季军','Business Simulation Competition · Team Third Place']
];
const awardNotes = {
  eternalbond:['数字情感遗产项目获健康生活与文化科技赛道二等奖，团队奖金 15,000 元。','Our digital heritage project won second prize in Healthy Living and Cultural Technology. The team award was RMB 15,000.'],
  mcm:['我们用最大熵模型反推观众票数，再模拟不同计分规则，看看哪些选手会因此改变去留。','We used maximum entropy to infer audience votes, then replayed eliminations under different scoring rules.'],
  upc:['我们用三维运动模型做数值模拟，对比无风和横风条件下的运动轨迹。','We simulated motion in three dimensions and compared trajectories in still air and a crosswind.'],
  'apmcm-nov':['我们用贝塞尔曲线规划人形机器人的步伐，再用图神经网络模拟各关节如何协同。','We planned a humanoid robot’s steps with Bézier curves and modeled joint coordination with a graph neural network.'],
  'apmcm-jul':['我们分别建立三种疾病的风险模型，用 SHAP 比较各项指标对预测的影响。','We modeled three diseases separately and used SHAP to compare how features influenced each prediction.'],
  adventure:['我们把智能戒指的输入接到机器狗的动作控制，在团队内部演示了居家照护场景。','We connected a smart ring to a robot dog and demonstrated a home-care scenario with our team.'],
  rlls:['RentBond 为国际学生设计了一套可追溯的租房押金结算流程。','RentBond makes rental deposit settlements easier for international students to trace.'],
  storybox:['StoryBox AI 把一次线下聚会变成一组随时可玩的创意挑战。','StoryBox AI turns a get-together into a series of creative group challenges.']
};
let awardIndex = 0;
let courseIndex = 0;

function awardMarkup() {
  const options = awards.map(([,name,zh,en],index) => `<option value="${index}" ${index===awardIndex?'selected':''}>${pad(index+1)}　${name} · ${local(zh,en)}</option>`).join('');
  return `<article class="album">
    <div class="award-controls">
      <label class="award-position"><span></span><select aria-label="${local('选择奖状','Choose certificate')}">${options}</select></label>
      <button class="all-awards" aria-haspopup="dialog"><svg aria-hidden="true"><use href="#grid"/></svg>${local('全部奖状','View all')}</button>
    </div>
    <div class="award-fan">
      <button class="fan-side" data-offset="-2"><img alt=""></button>
      <button class="fan-side" data-offset="-1"><img alt=""></button>
      <button class="award-photo" aria-haspopup="dialog" aria-label="${local('放大奖状','Enlarge certificate')}"><img alt=""><span aria-hidden="true">↗</span></button>
      <button class="fan-side" data-offset="1"><img alt=""></button>
      <button class="fan-side" data-offset="2"><img alt=""></button>
    </div>
    <div class="award-title">
      <button data-step="-1" aria-label="${local('上一张奖状','Previous certificate')}"><svg><use href="#arrow"/></svg></button>
      <div class="award-text" aria-live="polite" aria-atomic="true"></div>
      <button data-step="1" aria-label="${local('下一张奖状','Next certificate')}"><svg><use href="#arrow"/></svg></button>
    </div>
    <div class="award-method"></div>
  </article>`;
}

function openGallery() {
  gallery.querySelector('.gallery-grid').innerHTML = awards.map(([key,name,zh,en],index)=>`
    <button data-award="${index}" aria-current="${index===awardIndex}" aria-haspopup="dialog">
      <img src="assets/awards/${key}.webp" alt="">
      <small>${pad(index+1)}　${name}</small><strong>${local(zh,en)}</strong>
    </button>`).join('');
  gallery.showModal();
  gallery.scrollTop = 0;
}

function showAward(index) {
  const previous = awardIndex;
  awardIndex = (index + awards.length) % awards.length;
  const [key,name,chinese,english,folder] = awards[awardIndex];
  const detail = local(chinese, english);
  const album = spread.querySelector('.album');
  if (!album) return;
  album.querySelector('select').value = awardIndex;
  album.querySelector('.award-position span').textContent = `${pad(awardIndex+1)} / ${awards.length}`;
  const picture = album.querySelector('.award-photo img');
  picture.src = `assets/awards/${key}.webp`;
  picture.alt = `${name} · ${detail}`;
  album.querySelectorAll('.fan-side').forEach(button=>{
    const next = (awardIndex + Number(button.dataset.offset) + awards.length) % awards.length;
    const [file,caption,zh,en] = awards[next];
    button.title = `${caption} · ${local(zh,en)}`;
    button.setAttribute('aria-label',button.title);
    button.querySelector('img').src = `assets/awards/${file}.webp`;
  });
  if (previous !== awardIndex && !reducedMotion.matches && !certificate.open) {
    const direction = index < previous ? -1 : 1;
    picture.getAnimations().forEach(animation=>animation.cancel());
    picture.animate([{transform:`translate(${direction*26}%,8%) rotate(${direction*9}deg) scale(.87)`,opacity:.35},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.8,.25,1)'});
  }
  const link = folder ? `<a href="https://github.com/suuqilayyy/Mathematical-Contest-in-Modeling/tree/main/${folder}" target="_blank" rel="noreferrer">${local('竞赛资料','Contest files')} ↗</a>` : '';
  album.querySelector('.award-text').innerHTML = `<h3>${name}</h3><strong><svg aria-hidden="true"><use href="#medal"/></svg>${detail}</strong>`;
  const note = awardNotes[key];
  const prize = key==='eternalbond' ? `<button class="prize-link">${local('查看奖金牌','View prize board')} ↗</button>` : '';
  album.querySelector('.award-method').innerHTML = note ? `<p>${local(...note)} ${link}${prize}</p>` : '';
  if (certificate.open) {
    const full = certificate.querySelector('img');
    full.src = picture.src;
    full.alt = picture.alt;
    certificate.querySelector('h3').textContent = `${pad(awardIndex+1)} / ${awards.length}　${name}`;
    certificate.querySelector('p').textContent = detail;
    if (gallery.open) {
      gallery.querySelector('[aria-current="true"]').setAttribute('aria-current','false');
      gallery.querySelector(`[data-award="${awardIndex}"]`).setAttribute('aria-current','true');
    }
  }
}

const reportPages = {
  'cpt111-3':[4,6,9,10,15],
  'csi201-1':[4,8,9,17,19],
  'csi201-2':[2,3,5,6],
  'soe203-1':[5,8,14,15,16,21],
  'soe203-2':[4,7,8,9,12,13],
  'soe205-1':[1,2,3,4,5],
  'soe205-2':[1,2,3,4,5]
};

function showReportPage(index) {
  const key = report.dataset.report;
  const pages = reportPages[key];
  if (index<0 || index>=pages.length) return;
  report.dataset.index = index;
  const image = report.querySelector('img');
  const caption = local(`原文第 ${pages[index]} 页`,`Source page ${pages[index]}`);
  image.alt = `${select('#report-title').textContent} · ${caption}`;
  image.src = `assets/reports/${key}-${pages[index]}.webp`;
  report.querySelector('output').textContent = `${index+1} / ${pages.length} · ${caption}`;
  report.querySelector('[data-page="-1"]').disabled = index===0;
  report.querySelector('[data-page="1"]').disabled = index===pages.length-1;
  report.querySelector('.report-sheet').scrollTo(0,0);
}

function courseworkMarkup() {
  const courses = [
    ['CPT111','Java Programming · CW3',local('电影推荐与观影手账','Movie Recommendation & Tracker'),
      local('一款 JavaFX 桌面应用。把想看的电影放进片单，看完后记录下来，再从推荐页挑下一部。','A JavaFX desktop app for saving films, logging what you watch and picking what to see next.'),
      local('混合推荐按 5∶2∶3 综合类型偏好、上映年份和评分。电影一旦进入想看或已看列表，就不再出现在推荐里。','The hybrid ranking weighs genre, release year and rating in a 5:2:3 ratio. It filters out films already saved or watched.'),
      'cpt111-3','https://github.com/suuqilayyy/CPT111-Movie-system'],
    ['CSI201','Introduction to Networking · CW1',local('Quiz Tournament · 多人答题赛','Quiz Tournament'),
      local('玩家在终端里开房、加入比赛、限时答题，结束后查看房间排名。','Players create rooms, answer timed questions and see their room’s leaderboard in a terminal.'),
      local('Python 客户端通过 TCP 连接服务器。每个房间独立比赛，由服务器统一计时和判分。我用独立的 TCP 测试客户端检查并发答题和重复提交。','Python clients connect over TCP. The server manages timers and scoring per room. I used independent TCP clients to test concurrent answers and replayed requests.'),'csi201-1'],
    ['CSI201','Introduction to Networking · CW2',local('NetGuardian · 企业网络模拟','NetGuardian · Enterprise network simulation'),
      local('在虚拟企业网络里，检查不同部门能访问哪些服务，以及流量集中在哪些交换机上。','A virtual office network for checking which services each department can reach and where traffic concentrates.'),
      local('用 Mininet 搭建网络拓扑，通过 OpenFlow 统一下发访问规则。定期采集端口计数，比较相邻读数得到每段时间的流量。','We modeled the network in Mininet and applied access rules through OpenFlow. Differences between consecutive port readings show traffic over each interval.'),'csi201-2'],
    ['SOE203','Software Engineering I · CW1',local('MarketBeat · 行情系统需求分析','MarketBeat · Requirements analysis'),
      local('为 MarketBeat Engine 编写需求规格说明书，定义从接入行情、计算指标到图表更新的完整流程。','We specified how MarketBeat Engine receives market data, calculates indicators and refreshes a multi-pane dashboard.'),
      local('我们用 UML 活动图区分“确认无成交”和“行情缺失”。当某个时间段没有新数据时，先向行情源核实，再决定是否重算指标。','Our UML diagrams distinguish confirmed periods without trades from missing data. The system checks gaps with the broker before recalculating indicators.'),'soe203-1'],
    ['SOE203','Software Engineering I · CW2',local('MarketBeat · 界面设计与软件测试','MarketBeat · Interface design and testing'),
      local('我们设计了联动的 K 线、成交量和 RSI 面板，编写端到端测试，检查切换股票和时间范围后各面板是否同步。','We designed linked price, volume and RSI panes and wrote end-to-end scenarios to check they stay in sync when changing symbols or time ranges.'),
      local('计算 14 周期 RSI 至少需要 15 个收盘价。我们用 14、15、16 个价格设计边界用例，用 JUnit 5 检查异常和恒定价格，再按风险安排迭代和验收。','A 14-period RSI needs 15 closing prices. We designed cases with 14, 15 and 16 prices, checked exceptions and flat prices with JUnit 5, and planned releases around project risks.'),'soe203-2'],
    ['SOE205','Computer Graphics · CW1',local('苏州新年 · 交互式二维贺卡','A New Year’s Wish · 2D greeting card'),
      local('点开红包，透过园林花窗看苏州水巷从白天过渡到夜晚，再放飞孔明灯、点燃烟花。','Open a red envelope to watch a Suzhou canal at sunset through a garden window, then release lanterns and launch fireworks.'),
      local('我用 OpenGL 和 freeglut 绘制街景，插值改变天空与灯光颜色，把鼠标位置转换成场景坐标，让灯笼从点击处升起。','I drew the town in OpenGL and freeglut, interpolated sky and light colors and mapped screen coordinates to the scene so each lantern rises from the click.'),'soe205-1'],
    ['SOE205','Computer Graphics · CW2',local('千年水城 · Suzhou 3026','Suzhou 3026 · A submerged city'),
      local('这是一段可自由探索的三维旅程。乘电梯离开未来车站，泛舟地下洞湖，再潜入苏州旧城寻找石桥和丝绸店。','An interactive trip from a future station to a cavern lake and the streets of a submerged Suzhou. Look for stone bridges and a silk shop below the water.'),
      local('用 C++ 和 OpenGL 搭建三层场景。玩家可以切换第一、第三人称视角，靠近码头或故事牌时，同一个按键会触发不同的互动。','The C++ and OpenGL scene spans three levels. Players switch between first- and third-person views and use one context-sensitive key to board a boat or read a sign.'),'soe205-2']
  ];
  return `<article class="courses">${courses.map(([code,name,title,purpose,design,key,repo],index)=>`
    <details data-course="${index}" ${index===courseIndex?'open':''}>
      <summary><span><small>${code}</small> ${name}</span><strong>${title}</strong></summary>
      <div><p>${purpose}</p><p><b>${local('设计细节','Design')}</b>　${design}</p>
      <button class="report-link" data-report="${key}" aria-haspopup="dialog">${local('预览报告','Preview report')} · ${reportPages[key].length} ${key.startsWith('soe205') ? local('页','pages') : local('页节选','selected pages')} ↗</button>
      ${repo?`<a href="${repo}" target="_blank" rel="noreferrer">${local('查看源码','Source code')} ↗</a>`:''}</div>
    </details>`).join('')}</article>`;
}

function educationMarkup(entry) {
  return `<article class="education">
    <small>${entry.period}</small><h3>${entry.title}</h3><strong>${entry.subtitle}</strong>
    <div class="education-highlight">
      <div><small>${local('大二 GPA · 美制估算','Year 2 · Estimated US GPA')}</small><strong>${entry.gpa}</strong></div>
      <div><small>${local('大二专业课均分','Year-two module average')}</small><strong>${entry.average}</strong></div>
    </div>
    <p>${entry.gradeNote}</p>
    <details class="grades-list" open><summary>${local('大二专业课选摘','Selected Year 2 marks')} <span>${entry.grades.length}</span></summary>
      <div><dl>${entry.grades.map(([code,name,mark])=>`<div><dt>${code}</dt><dd>${name}</dd><dd>${mark}</dd></div>`).join('')}</dl></div>
    </details>
  </article>`;
}

function campusMarkup() {
  const groups = [
    [local('暑期科研与学生代表','Research and representation'), [
      ['surf26','SURF 2026 · 暑期本科生科研项目结项','SURF 2026 · Research fellowship completed'],
      ['surf25','SURF 2025 · 参加暑研及海报赛','SURF 2025 · Research and poster competition'],
      ['representative','智能工程学院 · 学生代表（2025–26）','School of Advanced Technology · Student representative (2025–26)'],
      ['review','大一课程内部定期评审 · 学生代表','Year 1 Internal Periodic Review · Student representative']
    ]],
    [local('学友、社团与项目实践','Mentoring, societies and projects'), [
      ['buddy','西浦学友计划 · 优秀学友','Buddy Programme · Outstanding Buddy'],
      ['scda','学生职业发展协会 · 信息技术分会成员','Student Career Development Association · IT Branch'],
      ['gpu','社会实践 · GPU 性能优化及行业应用','Social practice · GPU performance optimization and industry applications'],
      ['clubs','西浦社团活动 · 突出贡献表彰','Student club events · Outstanding contribution']
    ]],
    [local('志愿服务','Volunteering'), [
      ['dushu','独墅湖全球人才招聘会 · 优秀志愿者','Dushu Lake Global Talent Job Fair · Outstanding volunteer'],
      ['autumn','西浦秋季校园招聘会 · 优秀志愿者','XJTLU Autumn Campus Job Fair · Outstanding volunteer'],
      ['admissions','综合评价招生考核 · 志愿服务感谢证书','Admissions assessment · Volunteer appreciation']
    ]]
  ];
  return `<article class="campus-records courses">
    <p>${local('大二、大三担任学院学生代表。两次参加 SURF 暑研，从 2025 年的无监督探索研究开始接触强化学习。','I represented my school in Years 2 and 3 and joined SURF twice. My 2025 project on unsupervised exploration introduced me to reinforcement learning.')}</p>
    ${groups.map(([title,records],index)=>`<details name="campus" ${index===0?'open':''}>
      <summary><strong>${title} · ${records.length}</strong></summary>
      <div>${records.map(([key,zh,en])=>`<button class="evidence-button" aria-haspopup="dialog">
        <img src="assets/campus/${key}.webp" alt="${local(zh,en)}" loading="lazy">
        <span aria-hidden="true">${local(zh,en)}</span></button>`).join('')}</div>
    </details>`).join('')}</article>`;
}

function researchEntries() {
  const [dig,sage,harness] = chapterPages[language][3].entries;
  return [
    {...dig,label:'DIG'},
    {...sage,label:'SAGE-HARA'},
    {label:'WebSci 2027',period:local('WebSci 2027 · 在投','WebSci 2027 · Submitted'),
      title:local('灾害帖子的多模态理解','Understanding disaster posts on X'),
      subtitle:local('第三作者','Third author'),
      description:local('我们对比了三个模型阅读 300 条灾害帖子的表现。加入图片和视频后，模型能提取更多现场细节，也可能把示意画面当成现场证据，发出缺乏依据的警告。','We compared three models on 300 disaster posts. Images and videos helped recover local details, but models sometimes mistook illustrations for on-site evidence and raised unsupported warnings.')},
    {label:'ProFuse',period:local('在研 · 表格事实核验','Ongoing · Table fact verification'),
      title:local('模型和程序意见不同时，该相信谁？','When should a model trust a program?'),
      description:local('让语言模型和程序分别核对同一张表格，再结合两者的判断。在 PubHealthTab 和 TabFact 上，我比较了直接替换答案和学习融合的效果，分别统计纠正的错误和引入的新错误。','A language model and a program check the same table independently. On PubHealthTab and TabFact, I compare direct overrides with learned fusion by counting both corrections and newly introduced errors.')},
    {label:'TaxoMFM × LLM',period:local('在研 · 个体健康问答','Ongoing · Health data and language'),
      title:local('让语言模型读懂微生物组数据','Questions about individual microbiome samples'),
      description:local('围绕 HPP 数据，我参与整理样本、匹配记录，并构建三类问答任务。初版包含 18,471 条问答，按参与者划分数据。首轮试验检查了 Qwen 改写 100 条记录时能否保留原始数值和单位。','I worked on matching HPP records and building three question types. The first dataset has 18,471 question–answer pairs split by participant. A 100-record pilot checked whether Qwen preserved values and units when rephrasing text.')},
    {label:'ARC-EmbodiedAI',period:local('在研 · 具身智能评测','Ongoing · Embodied AI evaluation'),
      title:local('线索分散时，智能体如何协作？','How can agents cooperate with partial information?'),
      description:local('我参与设计协作、通信和探索任务，用二维原型测试规则，再用三维场景检查视野与空间线索。10 个任务模板共 240 个变体通过了环境一致性检查。','I built collaboration, communication and exploration tasks, testing rules in 2D and spatial cues in 3D. Environment checks passed across 240 variants of 10 task templates.')},
    {label:'Feedback Acquisition',period:local('对照实验 · 跨实例迁移','Experiments · Feedback acquisition'),
      title:local('有限的反馈应该用在哪道题上？','Which examples are worth asking about?'),
      description:local('在 Banking77 和 MBPP 上，我比较了获取反馈和保留原有历史对后续任务的影响。纠正当前答案有时会误导下一道题，已有实验还没找到稳定获益的策略。','On Banking77 and MBPP, I compared adding feedback with keeping the existing history. A correction can mislead a later task, and the experiments have yet to show a consistent gain.')},
    {label:'Agent Memory',period:local('对照实验 · MemPABench','Experiments · MemPABench'),
      title:local('智能体能记对不同场景的偏好吗？','Does an agent recall the right preference?'),
      description:local('同一个人在工作和生活中可能有不同偏好。我用 4 个模拟人物、112 道查询，比较了三个模型在无记录、自然语言档案和结构化记忆下的偏好检索表现。','Preferences can differ between work and personal settings. I tested three models on 112 lookups across four simulated personas, comparing no records, natural-language profiles and structured memory.')},
    {label:'RSI',period:local('探索性实验 · 受限策略选择','Pilot · Constrained strategy selection'),
      title:local('错误反馈能改善下一次策略选择吗？','Can feedback improve strategy selection?'),
      description:local('在递归自我改进（RSI）的探索中，我让模型从八种预设策略中选择表格核验方式。38 道题的试验里，策略选择没有超过模型直接作答。','In a recursive self-improvement pilot, the model chose among eight predefined table-checking strategies. On 38 questions, this approach did not outperform direct answers.')},
    {...harness,label:'Harness'}
  ];
}

function rustle(turn = false) {
  if (!sound || !window.AudioContext) return;
  try {
    audio ||= new AudioContext();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    const duration = turn ? 0.36 : 0.065;
    const buffer = audio.createBuffer(1, Math.floor(audio.sampleRate * duration), audio.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let index = 0; index < samples.length; index++) {
      const fraction = index / samples.length;
      samples[index] = (Math.random() - .5) * Math.sin(Math.PI * fraction) ** 2 * .18;
    }
    const source = audio.createBufferSource();
    source.buffer = buffer;
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3200, audio.currentTime);
    filter.frequency.exponentialRampToValueAtTime(620, audio.currentTime + duration);
    source.connect(filter).connect(audio.destination);
    source.start();
  } catch { sound = false; updateTools(); }
}

function updateTools() {
  document.body.classList.toggle('night', night);
  for (const [id, enabled, name] of [['sound', sound, local('音效', 'Sound')], ['theme', night, local('夜间阅读', 'Night reading')]]) {
    const button = select(`#${id}`);
    button.setAttribute('aria-pressed', enabled);
    button.title = name + (enabled ? local('已开', ' on') : local('已关', ' off'));
    button.setAttribute('aria-label', button.title);
  }
  select('#language span').textContent = local('EN', '中');
  select('#language').setAttribute('aria-label', local('Switch to English', '切换到中文'));
  select('#menu').setAttribute('aria-label', local('章节菜单', 'Chapter menu'));
  select('#close').setAttribute('aria-label', local('关闭', 'Close'));
  for (const dialog of [study,evidence,report]) dialog.querySelector('.dismiss').setAttribute('aria-label',local('关闭','Close'));
  report.querySelector('[data-page="-1"]').setAttribute('aria-label',local('上一页','Previous page'));
  report.querySelector('[data-page="1"]').setAttribute('aria-label',local('下一页','Next page'));
  gallery.querySelector('.dismiss').setAttribute('aria-label',local('关闭奖状总览','Close gallery'));
  certificate.querySelector('.dismiss').setAttribute('aria-label',local('关闭奖状','Close certificate'));
  certificate.querySelector('[data-step="-1"]').setAttribute('aria-label',local('上一张奖状','Previous certificate'));
  certificate.querySelector('[data-step="1"]').setAttribute('aria-label',local('下一张奖状','Next certificate'));
  select('#nav').setAttribute('aria-label', local('作品集章节', 'Portfolio chapters'));
}

function openStudy(entry) {
  const section = ([title,body]) => `<section><h3>${title}</h3><p>${body}</p></section>`;
  const content = study.querySelector('.paper-content');
  if (entry.caseStudy) {
    content.innerHTML = `<small>${entry.subtitle}</small><h2 id="paper-title">${entry.title}</h2>
      ${imageButton(...entry.images[0])}${entry.caseStudy.map(section).join('')}`;
  } else {
    const [columns, ...rows] = entry.comparison;
    content.innerHTML = `
    <small>${entry.period} · ${entry.subtitle}</small>
    <h2 id="paper-title" lang="en">${entry.paper}</h2>
    ${entry.sections.map(section).join('')}
    <table aria-label="${local('实验结果对比','Experimental results')}">
      <thead><tr>${columns.map(title=>`<th scope="col">${title}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([name,...values])=>`<tr><th scope="row">${name}</th>${values.map(value=>`<td>${value}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
    <p class="interpretation">${entry.interpretation}</p>
    ${section(entry.finding)}`;
  }
  study.showModal();
  study.scrollTop = 0;
}

function imageButton(src,caption) {
  return `<button class="evidence-button" aria-haspopup="dialog" aria-label="${local('放大查看','Enlarge')} ${caption}">
    <img src="${src}" alt="${caption}" decoding="async"><span aria-hidden="true">↗</span></button>`;
}

function entryMarkup(entry) {
  if (entry.type === 'awards') return awardMarkup();
  if (entry.type === 'coursework') return courseworkMarkup();
  if (entry.type === 'education') return educationMarkup(entry);
  if (entry.type === 'campus') return campusMarkup();
  const links = (entry.links || []).map(link => `<a href="${link.href}" target="_blank" rel="noreferrer">${link.label} ↗</a>`).join('');
  return `<article><small>${entry.period || ''}</small><h3>${entry.title}</h3>
    ${entry.subtitle ? `<strong>${entry.subtitle}</strong>` : ''}
    ${entry.description ? `<p>${entry.description}</p>` : ''}
    ${entry.paper ? `<p class="research-result"><strong>${entry.result[0]}</strong>${entry.result[1]}</p>
      <button class="read-study" aria-haspopup="dialog">${local('方法、贡献与实验结果','Methods, contributions and results')} ↗</button>` : ''}
    ${entry.design ? `<p class="design-note"><strong>${local('设计细节','Design')}</strong>　${entry.design}</p>` : ''}
    ${entry.caseStudy ? `<button class="read-case" aria-haspopup="dialog">${local('查看设计与实现','Explore the design')} ↗</button>` : ''}
    ${entry.images ? `<div class="project-evidence">${entry.images.map(image=>imageButton(...image)).join('')}</div>` : ''}
    ${entry.items ? `<ul>${entry.items.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}
    ${entry.footnote ? `<p>${entry.footnote}</p>` : ''}${links}</article>`;
}

function entriesFor(page) {
  return page.slug === 'research' ? researchEntries() : page.entries;
}

function chapterMarkup(page) {
  const index = selections[current];
  if (page.slug === 'contact') {
    return `<div class="closing"><small>05 &nbsp; / &nbsp; NEXT CHAPTER</small><h2>${page.title}</h2>
      <p>${page.intro}</p>
      <div class="actions"><a class="primary" href="mailto:${emailAddress}">${local('给我写信','Email me')} ↗</a><button data-resume>${local('查看简历','Résumé')} ↗</button></div>
      <button id="copy">${emailAddress} &nbsp; · &nbsp; ${local('复制','Copy')}</button></div>`;
  }
  const entries = entriesFor(page);
  const options = {
    learn: local(['竞赛荣誉','课程作业','学业成绩','校园参与'],['Awards','Coursework','Education','Campus']),
    work: local(['镇江嘉创','苏州物图'],['Jiachuang','Wutu']),
    create: ['Gencefe','EternalBond','Are U Human','StoryBox AI','Voyager','AdventureX',local('东方云链','Dongfang'),'FinClear'],
    research: entries.map(entry=>entry.label)
  }[page.slug];
  const controls = {learn:'shelf',work:'tabs',create:'project-list',research:'research-index'};
  const artwork = ['gencefe','eternalbond','2','1','voyager','adventurex','eastcloud','finclear'];
  const choices = options.map((name, position) => `<button data-select="${position}" aria-pressed="${position === index}">
    ${page.slug === 'create' ? `<i class="art-${artwork[position]}" aria-hidden="true"></i>` : ''}<span>${name}</span></button>`);
  const buttons = page.slug === 'research'
    ? `<section><small>${local('论文与投稿','Papers')}</small>${choices.slice(0,3).join('')}</section>
       <section><small>${local('研究与实验','Research & experiments')}</small>${choices.slice(3).join('')}</section>`
    : choices.join('');
  const heading = `<div class="heading"><small>${page.eyebrow}</small><h2>${page.title}</h2><p>${page.intro}</p></div>`;
  const note = ['work','research'].includes(page.slug) ? `<p>${page.note}</p>` : '';
  return `<div class="leaf ${page.slug}-leaf">${heading}<div class="contents"><div class="${controls[page.slug]}">${buttons}</div>
    <div class="panel">${entryMarkup(entries[index])}</div></div></div><div class="illustration">${note}</div>`;
}

function renderChapter(direction = 0) {
  const page = chapterPages[language][current];
  const animate = direction && !reducedMotion.matches;
  const previous = animate ? spread.cloneNode(true) : null;
  spread.className = `spread ${page.slug}`;
  spread.innerHTML = chapterMarkup(page);
  if (page.slug === 'learn' && selections[current] === 0) showAward(awardIndex);
  if (animate) {
    previous.querySelectorAll(':scope > .turn,:scope > .stationary').forEach(layer => layer.remove());
    const leaf = document.createElement('div');
    leaf.className = `turn ${direction < 0 ? 'reverse' : ''}`;
    leaf.inert = true;
    leaf.setAttribute('aria-hidden','true');
    for (const face of [previous, spread.cloneNode(true)]) {
      const side = document.createElement('div');
      side.className = face === previous ? 'front' : 'back';
      face.removeAttribute('id');
      face.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
      side.append(face);
      leaf.append(side);
    }
    const stationary = previous.cloneNode(true);
    stationary.inert = true;
    stationary.classList.add('stationary');
    stationary.classList.toggle('reverse', direction < 0);
    spread.append(stationary, leaf);
    const finish = event => {
      if (event.target !== leaf) return;
      leaf.remove();
      stationary.remove();
    };
    leaf.addEventListener('animationend', finish);
    leaf.addEventListener('animationcancel', finish);
  }
  select('#previous span').textContent = current ? local('上一页','Previous') : local('封面','Cover');
  select('#next span').textContent = current === 4 ? local('回到封面','Cover') : local('下一页','Next');
  for (const button of document.querySelectorAll('.pager button')) button.setAttribute('aria-label',button.textContent.trim());
  select('#pages').innerHTML = chapters.map((slug, index) => `<a href="#${slug}" aria-label="${labels[language][index]}" aria-current="${index === current ? 'page' : 'false'}">${pad(index+1)}</a>`).join('');
  select('[role=status]').textContent = page.title;
  updateScroll();
}

function translate() {
  document.documentElement.lang = local('zh-CN','en');
  document.title = local('葛梦轩 · Mengxuan Ge', 'Mengxuan Ge · Portfolio');
  document.querySelectorAll('[data-en]').forEach(element => {
    element.dataset.zh ??= element.innerHTML;
    element.innerHTML = local(element.dataset.zh, element.dataset.en);
  });
  select('#nav').innerHTML = ['home',...chapters].map((slug,index) => `<a href="#${slug}">${index ? labels[language][index-1] : local('首页','Home')}</a>`).join('');
  updateTools();
  renderChapter();
}

function route(initial = false) {
  for (const dialog of [report,study,evidence,certificate,gallery]) if (dialog.open) dialog.close();
  const next = chapters.indexOf(location.hash.slice(1));
  const direction = next < 0 ? 0 : next - current;
  if (next >= 0) {
    current = next;
    renderChapter(initial ? 0 : direction);
    if (!initial) reader.focus({preventScroll:true});
  }
  if (!initial) rustle(true);
  const instant = initial || reducedMotion.matches || (next >= 0 && Math.abs(reader.getBoundingClientRect().top) < 100);
  window.scrollTo({top:next < 0 ? 0 : reader.offsetTop, behavior:instant ? 'instant' : 'smooth'});
}

function move(step) {
  if (scrollY < reader.offsetTop / 2 && step < 0) return;
  const next = scrollY < reader.offsetTop / 2 ? 0 : current + step;
  const hash = '#' + (chapters[next] || 'home');
  if (location.hash === hash) route();
  else location.hash = hash;
}

function setMenu(open) {
  select('header').classList.toggle('open', open);
  select('#menu').setAttribute('aria-expanded', open);
}

new IntersectionObserver(([entry])=>{
  reader.classList.toggle('in-view',entry.isIntersecting);
},{rootMargin:'0px 0px -35% 0px'}).observe(reader);
spread.addEventListener('change',event=>{
  if (event.target.matches('.album select')) showAward(Number(event.target.value));
});
spread.addEventListener('toggle',event=>{
  const details = event.target;
  if (!details.matches('details[data-course]') || details.closest('[inert]')) return;
  if (details.open) {
    courseIndex = Number(details.dataset.course);
    for (const other of details.parentElement.querySelectorAll('details[open]')) {
      if (other !== details) other.open = false;
    }
  } else if (courseIndex === Number(details.dataset.course)) courseIndex = -1;
},true);
for (const dialog of [certificate,gallery,study,evidence,report]) {
  dialog.addEventListener('click',event=>{
    if (event.target === dialog) dialog.close();
  });
}
certificate.addEventListener('close',()=>{
  if (gallery.open) gallery.querySelector('[aria-current="true"]').focus();
});
document.addEventListener('click', async event => {
  const target = event.target.closest('button,a');
  if (target?.id === 'menu') return setMenu(!select('header').classList.contains('open'));
  setMenu(false);
  if (!target) return;
  if (target.matches('.report-link')) {
    report.dataset.report = target.dataset.report;
    const summary = target.closest('details').querySelector('summary');
    select('#report-title').textContent = `${summary.querySelector('small').textContent} CW${target.dataset.report.split('-')[1]} · ${summary.querySelector('strong').textContent}`;
    report.querySelector('.report-zoom').setAttribute('aria-pressed','false');
    report.querySelector('.report-zoom').textContent = local('放大','Zoom');
    report.showModal();
    showReportPage(0);
    return;
  }
  if (target.hasAttribute('data-page')) return showReportPage(Number(report.dataset.index)+Number(target.dataset.page));
  if (target.matches('.report-zoom')) {
    const zoomed = target.getAttribute('aria-pressed')==='true';
    target.setAttribute('aria-pressed',String(!zoomed));
    target.textContent = zoomed ? local('放大','Zoom') : local('适宽','Fit');
    return;
  }
  if (target.matches('.read-case')) return openStudy(chapterPages[language][current].entries[selections[current]]);
  if (target.matches('.read-study')) return openStudy(researchEntries()[selections[current]]);
  if (target.matches('.evidence-button,.prize-link')) {
    const image = target.querySelector('img');
    evidence.querySelector('img').src = image?.src || 'assets/projects/eternalbond-prize.webp';
    evidence.querySelector('figcaption').textContent = image?.alt || local('EternalBond · 团队二等奖，奖金 15,000 元','EternalBond · Second prize, RMB 15,000 for the team');
    evidence.showModal();
    return;
  }
  if (target.matches('.all-awards')) return openGallery();
  if (target.matches('.fan-side')) return showAward(awardIndex + Number(target.dataset.offset));
  if (target.hasAttribute('data-step')) return showAward(awardIndex + Number(target.dataset.step));
  if (target.matches('.award-photo,[data-award]')) {
    certificate.showModal();
    showAward(Number(target.dataset.award ?? awardIndex));
    return;
  }
  if (target.matches('a[href^="#"]') && target.hash === location.hash) { event.preventDefault(); route(); }
  if (target.matches('.resume,[data-resume]')) resumeDialog.showModal();
  if (target.id === 'language') {
    language = local('en','zh');
    preference('language', language);
    translate();
  }
  if (target.id === 'theme') {night = !night; preference('night', night);updateTools();}
  if (target.id === 'sound') {sound = !sound; preference('sound', sound);updateTools();rustle();}
  if (target.id === 'previous') move(-1);
  if (target.id === 'next') move(1);
  if (target.hasAttribute('data-select')) {
    selections[current] = Number(target.dataset.select);
    const leaf = target.closest('.leaf');
    leaf.querySelectorAll('[data-select]').forEach(button => button.setAttribute('aria-pressed',button === target));
    const panel = leaf.querySelector('.panel');
    const entry = entriesFor(chapterPages[language][current])[selections[current]];
    panel.innerHTML = entryMarkup(entry);
    panel.scrollTop = 0;
    if (entry.type === 'awards') showAward(awardIndex);
    if (getComputedStyle(spread).flexDirection === 'column' && panel.getBoundingClientRect().bottom > innerHeight) {
      panel.scrollIntoView({block:'nearest',behavior:reducedMotion.matches ? 'instant' : 'smooth'});
    }
    select('[role=status]').textContent = entry.title;
    rustle();
  }
  if (target.id === 'copy') {
    try {
      await navigator.clipboard.writeText(emailAddress);
      target.textContent = `${emailAddress} · ${local('已复制','Copied')}`;
    } catch { window.prompt(local('复制邮箱','Copy email'), emailAddress); }
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenu(false);
  if (report.open) {
    if (event.key==='ArrowLeft' || event.key==='ArrowRight') {
      event.preventDefault();
      showReportPage(Number(report.dataset.index)+(event.key==='ArrowRight'?1:-1));
    }
    return;
  }
  if (study.open || evidence.open || resumeDialog.open || (gallery.open && !certificate.open) || event.target.matches('select') || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  if (certificate.open || event.target.closest('.album')) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      showAward(awardIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
    return;
  }
  if (event.key === 'ArrowRight') move(1);
  if (event.key === 'ArrowLeft') move(-1);
});
let touch;
spread.addEventListener('touchstart', event => { touch = event.touches.length === 1 ? event.touches[0] : null; }, {passive:true});
spread.addEventListener('touchend', event => {
  if (!touch) return;
  const distance = touch.clientX - event.changedTouches[0].clientX;
  if (Math.abs(distance) > Math.max(60, 1.7*Math.abs(touch.clientY - event.changedTouches[0].clientY))) {
    if (event.target.closest('.album')) showAward(awardIndex + Math.sign(distance));
    else move(Math.sign(distance));
  }
  touch = null;
}, {passive:true});

const home = select('#home');
const scene = select('.scene');
const particles = select('.dust');
for (let index = 0; index < 32; index++) {
  const speck = document.createElement('i');
  speck.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:-${Math.random()*9}s`;
  particles.append(speck);
}
function updateScroll() {
  const progress = Math.max(0, Math.min(1, scrollY / home.clientHeight));
  const active = progress < .5 ? '#home' : '#' + chapters[current];
  select('header').classList.toggle('solid', scrollY > 36);
  select('.progress').style.transform = `scaleX(${progress*(current+1)/chapters.length})`;
  if (select('#nav [aria-current]')?.hash !== active) {
    select('#nav [aria-current]')?.removeAttribute('aria-current');
    select(`#nav [href="${active}"]`)?.setAttribute('aria-current','page');
  }
  scene.style.setProperty('--scroll', progress);
  home.classList.toggle('away', progress >= 1 || document.hidden);
}
home.addEventListener('pointermove',event => {
  if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
  scene.style.setProperty('--dx', `${(event.clientX / innerWidth - .5)*14}px`);
  scene.style.setProperty('--dy', `${(event.clientY / innerHeight - .5)*10}px`);
});
window.addEventListener('hashchange', () => route());
window.addEventListener('resize',updateScroll);
window.addEventListener('scroll',updateScroll,{passive:true});
document.addEventListener('visibilitychange', updateScroll);
history.scrollRestoration = 'manual';
translate();
updateScroll();
if (location.hash) route(true);

