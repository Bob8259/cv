import type { Cv } from "./types";

/**
 * 中文简历内容，对应 D:\Homework\CV\main_zh.tex。
 * `title`、`subtitle` 和 `bullets` 支持内联 HTML（如 <strong>、<a>）。
 */
export const cvZh: Cv = {
  profile: {
    name: "张开泰",
    photo: "/my_photo.jpg",
    tagline: "软件开发者，香港科技大学信息技术硕士在读",
    links: [
      { label: "zhang_kt_hk@outlook.com", href: "mailto:zhang_kt_hk@outlook.com" },
      { label: "GitHub", href: "https://github.com/Bob8259" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kaitai-zhang-b903b6338" },
      { label: "简历 (PDF)", href: "cv-zh.pdf" },
    ],
    intro:
      "我目前就读于香港科技大学信息技术硕士项目，预计于 2027 年 6 月毕业。本科毕业于香港浸会大学计算机科学专业，并曾在香港浸会大学担任研究助理和软件实习生。",
  },

  sections: [
    {
      id: "education",
      title: "教育背景",
      entries: [
        {
          title: "香港科技大学",
          subtitle: "信息技术硕士",
          meta: "2026年9月 – 2027年6月",
          gpa: "当前 cGPA：3.8/4.3",
          note: "在读，预计于 2027 年 6 月毕业。",
          bullets: [
            "<strong>相关课程：</strong>数据挖掘与知识发现、高级算法、机器学习。",
          ],
        },
        {
          title: "香港浸会大学",
          subtitle: "计算机科学理学士（荣誉）— 一级荣誉",
          meta: "2021年9月 – 2025年6月",
          gpa: "总 GPA：3.66/4.0",
          bullets: [
            "<strong>相关课程：</strong>软件工程、人工智能应用开发。",
          ],
        },
      ],
    },

    {
      id: "experience",
      title: "工作经历",
      entries: [
        {
          title: "研究助理",
          subtitle: "香港浸会大学语文中心，香港",
          meta: "2025年9月 – 2026年5月",
          bullets: [
            "设计了面向中医教学的智能 AI 虚拟人，将 <strong>Azure Speech-to-Text</strong>、<strong>LLM API</strong> 和 <strong>Azure Text-to-Speech</strong> 集成到语音对话流程中，使学生参与度提高 50%。",
            "构建自动化作业批改系统，处理文本、图片和 PDF 提交内容，利用<strong>多模态 AI</strong>依据评分标准评估答案，并通过<strong>任务队列</strong>实现并发批改，使批改速度提升 300%。",
          ],
        },
        {
          title: "兼职实习生",
          subtitle: "香港浸会大学语文中心，香港",
          meta: "2025年2月 – 2025年8月",
          bullets: [
            "使用 <strong>OAuth 2.0</strong> 和 <strong>Next.js</strong> 构建集中式身份服务，统一多个内部应用的用户认证并实现安全的单点登录（SSO），使认证延迟和登录耗时降低 30%。",
            "使用 <strong>GitHub Actions</strong> 自动化 <strong>CI/CD</strong>，将应用部署到<strong>阿里云 ECS</strong>；以 standalone 输出方式打包 <strong>Next.js</strong> 应用，移除冗余文件，使部署包体积减少 70%、部署时间缩短 40%。",
          ],
        },
        {
          title: "软件开发实习生",
          subtitle: "香港浸会大学语文中心，香港",
          meta: "2024年5月 – 2024年6月",
          bullets: [
            "使用 <strong>SurrealDB</strong>、<strong>Nuxt.js</strong> 和<strong>阿里云 ECS</strong> 构建并部署自托管的多租户数据库平台；使用 <strong>Docker Compose</strong> 容器化服务，并配置服务器与域名路由以支持内部数据库访问。",
          ],
        },
        {
          title: "网站开发者",
          subtitle: "东莞松山湖材料实验室",
          meta: "2024年7月 – 2024年8月",
          bullets: [
            "通过 <strong>ctypes</strong> 加载编译后的 <strong>DLL</strong>，将 <strong>C++</strong> 物理仿真算法集成到 <strong>FastAPI</strong>，使计算执行速度提升 70%。",
            "使用 <strong>Vue 3</strong> 开发介绍实验室的响应式网站并构建数据可视化，为不同尺寸的设备提供自适应界面。",
            "使用 <strong>Apache</strong> 将 Web 应用部署到 <strong>Windows Server</strong>，针对 Windows 环境的硬件限制调整部署架构。",
          ],
        },
        {
          title: "软件开发实习生（政府实习计划）",
          subtitle: "Profind AI，香港",
          meta: "2023年12月 – 2024年1月",
          bullets: [
            "使用 <strong>Next.js</strong> 和 <strong>OpenAI API</strong> 开发面向大学生的简历优化平台，使学生能够上传 PDF 简历并获得 AI 生成的文字反馈，日活跃用户增长 5%。",
            "集成 <strong>Tally Forms</strong>、<strong>Zapier</strong> 和 <strong>Supabase</strong> 自动化用户注册及用户数据管理，并将全栈应用部署到 <strong>Vercel</strong>。",
          ],
        },
        {
          title: "实习生",
          outline: "实习生（平安银行）",
          subtitle: "平安银行深圳分行",
          meta: "2023年5月 – 2023年8月",
          bullets: [
            "使用 <strong>Python</strong> 和 <strong>PyAutoGUI</strong> 自动化采集微信数据，并使用 <strong>pandas</strong> 和 <strong>Matplotlib</strong> 分析数据，使运营效率提升 150%。",
          ],
        },
      ],
    },

    {
      id: "research",
      title: "科研经历",
      entries: [
        {
          title: "香港浸会大学",
          outline: "Visual-LLM-Logic（VLL）",
          note: "指导老师：Dr. Renjie Wan",
          meta: "2024年6月 – 2025年6月",
          bullets: [
            "开发名为 Visual-LLM-Logic（VLL）的 MOBA 游戏混合 AI 框架，结合基于 <strong>YOLO</strong> 的实时目标检测、由 <strong>LLM</strong> 驱动的战略规划和基于逻辑的战术决策层。",
            "设计异步模块化架构，使用 <strong>AutoJS</strong> 协调感知、推理和行动组件，实现快速适应以及透明、具备上下文感知能力的游戏决策。",
          ],
        },
        {
          title: "香港浸会大学",
          outline: "HKBUniverse",
          note: "指导老师：Dr. Choy, Martin Man Ting",
          meta: "2023年9月 – 2024年1月",
          bullets: [
            "参与开发 HKBUniverse 沉浸式 AI 虚拟环境，使用 <strong>Java</strong> 构建后端集成，通过 <strong>Google Gemini API</strong> 优化物品描述并返回结构化 JSON 输出。",
            "使用 <strong>Python</strong> 开发点云检测原型，用于虚拟环境中的空间分析与可视化。",
          ],
        },
      ],
    },

    {
      id: "projects",
      title: "个人项目",
      entries: [
        {
          title: "游戏自动化工具",
          meta: "2025年1月 – 至今",
          links: [{ label: "GitHub", href: "https://github.com/Bob8259/zkqCodeOpen" }],
          bullets: [
            "使用 <strong>Kotlin</strong>、<strong>Jetpack Compose</strong>、<strong>libsu</strong>、Android 无障碍服务和 MediaProjection，开发具备 root 权限的 Android 游戏自动化平台。支持配置自定义游戏任务的多账号工作流，日活跃用户达到 320 人。",
            "使用 <strong>Ktor WebSockets</strong>、root shell 服务和 JSON API 构建本地命令桥接，将 Android UI 连接到触控注入和文件操作服务，支持最多 10 个同时触控点。",
            "训练用于游戏场景识别的自定义 <strong>YOLO26</strong> 模型，并使用 <strong>ONNX Runtime</strong> 和 <strong>NanoHTTPD</strong> 将其部署为设备端检测服务，通过本地 API 提供模型加载与推理能力。",
            "使用 <strong>SQLite</strong> 实现本地数据持久化；使用 <strong>Cloudflare CDN</strong> 加速项目网站，使页面加载速度提升 40%；使用 <strong>X25519</strong> 加密保护 API 请求和响应，防止被拦截。",
          ],
        },
        {
          title: "移动游戏客户端安全分析",
          subtitle: "原生保护逆向与客户端数据暴露 · 独立安全研究",
          meta: "2026年12月 – 2027年1月",
          links: [
            {
              label: "安全分析摘要",
              href: "#/security",
            },
            {
              label: "演示视频",
              href: "https://www.bilibili.com/video/BV1Ty2bzfEuW/",
            },
          ],
          bullets: [
            "在独立安全研究中分析某商业移动游戏客户端的原生保护：解码 APK，将干净的 <strong>/proc/&lt;pid&gt;/mem</strong> 内存转储与磁盘 ELF 逐段对比，重建约 5.11 MB 的运行时解密镜像供 <strong>IDA Pro</strong> / <strong>Hex-Rays</strong> 分析，并通过观察 <strong>Frida</strong> 钩子与匹配对照实验梳理其启动检查流程。",
            "确认保护壳为 <strong>Promon SHIELD</strong>，逆向其载荷解密器：由 <strong>8 轮 ChaCha20</strong>，配合静态 nonce 与 XOR 密钥派生；并证明此前疑似的“值解码器”实际是对约 97 KB <strong>.text</strong> 的 64 位自完整性校验和。",
            "将反调试触发条件定位为：从 <strong>/proc/&lt;pid&gt;/net/unix</strong> 读取到名称包含 “frida” 的抽象 <strong>AF_UNIX</strong> 套接字；并记录了一个 <strong>ptrace</strong> 子进程助手，其 <strong>wait4</strong> 看门狗线程会在助手退出后数毫秒内静默终止应用。",
            "发现游戏中的客户端信任薄弱点：对战对手的状态完整保存在客户端进程自身的堆中；通过 <strong>adb</strong> root 与 <strong>/proc/&lt;pid&gt;/mem</strong> 以只读方式验证提取，并设计基于 <strong>pagemap</strong> 的扫描以跳过未驻留的诱饵映射。",
          ],
        },
        {
          title: "投资笔记",
          subtitle: "书稿（中文）· 独立量化研究项目",
          meta: "2026年",
          links: [{ label: "阅读全书（PDF）", href: "investment-notes.pdf" }],
          bullets: [
            "撰写中文量化投资书稿，涵盖市场有效性、因子收益来源、逐类因子分析、因子衰减、资产选择与实战常见误区。",
            "以 <strong>Python</strong> 基于 <strong>CRSP</strong> 数据完成配套的独立量化研究，包括因子代理指标构建、稳健性检验与长期策略回测（1994–2025）。",
          ],
        },
      ],
    },

    {
      id: "publications",
      title: "论文",
      entries: [
        {
          title: "推进音乐治疗：将东方五行音乐理论与西方技法结合人工智能，构建新型五行和谐系统",
          outline: "五行和谐系统",
          italic: true,
          subtitle: "已获 ISCSLP 2024 接收并作报告",
          links: [
            {
              label: "IEEE Xplore",
              href: "https://ieeexplore.ieee.org/abstract/document/10800517",
            },
          ],
        },
        {
          title: "EmoSpeech：富含情感且具备丰富语境的语音标注语料库",
          outline: "EmoSpeech",
          italic: true,
          subtitle: "已获 ISCSLP 2024 接收并作报告",
          links: [
            {
              label: "IEEE Xplore",
              href: "https://ieeexplore.ieee.org/abstract/document/10800745",
            },
          ],
        },
      ],
    },

    {
      id: "awards",
      title: "奖项与奖学金",
      entries: [
        {
          title: "ASMPT 科技奖 2025（银奖）",
          outline: "ASMPT 科技奖 2025",
          subtitle: "由计算机科学系提名",
          meta: "2025年6月",
          links: [
            {
              label: "详情",
              href: "https://www.comp.hkbu.edu.hk/v1/?page=std_ach&id=235",
            },
          ],
        },
        {
          title: "青年创意企业家（YCE）原型设计奖",
          outline: "YCE 原型设计奖",
          subtitle: "视觉艺术学院",
          meta: "2025年6月",
        },
        {
          title: "计算机科学系高分专注奖",
          subtitle: "计算机科学系",
          meta: "2024年9月",
        },
        {
          title: "香港科技园创意构思资助",
          subtitle: "香港科技园",
          meta: "2024年8月",
        },
        {
          title: "市场验证奖，Startup Weekend 社会创新竞赛",
          outline: "市场验证奖",
          subtitle: "HKBU Triangle",
          meta: "2024年3月",
          links: [
            {
              label: "详情",
              href: "https://cisl.hkbu.edu.hk/Whats-On/Event-Calendar/2024/Techstars_-Startup-Weekend-2024.html",
            },
          ],
        },
        {
          title: "计算机科学系杰出学生奖学金",
          subtitle: "计算机科学系",
          meta: "2023年9月",
        },
        {
          title: "计算机科学系本科生奖学金",
          subtitle: "计算机科学系",
          meta: "2022年9月",
        },
      ],
    },

    {
      id: "entrepreneurship",
      title: "创业经历",
      entries: [
        {
          title: "技术负责人",
          subtitle: "Bio-Leisure，香港",
          meta: "2024年2月 – 2025年12月",
          links: [
            {
              label: "项目页面",
              href: "https://cisl.hkbu.edu.hk/triangle/Projects/Bio-Leisure.html",
            },
          ],
          bullets: [
            "<strong>技术团队领导：</strong>带领一支 9 人团队，以敏捷方式开发互动 AR 软件，协调为历史遗址交付沉浸式、由剧本驱动的户外体验，累计吸引超过 500 名用户。",
            "<strong>3D AR 虚拟人开发：</strong>实现 3D AR 虚拟人的多语言交互，结合语音识别与语音合成，支持互动式用户体验。",
            "<strong>云与 AI 集成：</strong>将应用部署到 <strong>Azure Virtual Machines</strong>，并集成 <strong>Azure LLM API</strong> 为虚拟人对话提供支持。",
          ],
        },
      ],
    },

    {
      id: "skills",
      title: "语言与技能",
      kind: "skills",
    },
  ],

  skills: [
    {
      label: "语言",
      value: "普通话（母语）、英语（IELTS：7.5）、粤语（流利）",
    },
    {
      label: "编程语言",
      value: "Python、JavaScript、TypeScript、SQL、Java、Kotlin、Rust、C++",
    },
  ],
};
