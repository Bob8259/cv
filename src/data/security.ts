export interface SecuritySubsection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface SecuritySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: SecuritySubsection[];
}

export interface SecurityContent {
  documentTitle: string;
  title: string;
  meta: string;
  back: string;
  intro: string;
  sections: SecuritySection[];
}

/** Findings summary page content. Inline HTML (<strong>, <code>) is allowed. */
export const securityContent: Record<"en" | "zh", SecurityContent> = {
  en: {
    documentTitle: "Mobile Game Client Security Analysis — Kaitai Zhang",
    title: "Mobile Game Client Security Analysis",
    meta: "Kaitai Zhang · Dec 2026 – Jan 2027 · Independent security research",
    back: "← Back to CV",
    intro:
      "Summary of findings from two related security studies of a commercial mobile strategy game: (1) the native protection layer shipped in its Android client, and (2) the exposure of hidden game state through the client process's own memory. The work was observation-only — shipped artifacts were never modified, and no exploit or cheating tooling is published.",
    sections: [
      {
        heading: "1. Native protection layer",
        paragraphs: [
          "The client loads a 6.5 MB x86-64 native library. On disk two executable ranges (~5.11 MB in total) are ciphertext; in memory they are decrypted into real code at load time.",
        ],
        subsections: [
          {
            heading: "Approach",
            bullets: [
              "<strong>Static analysis:</strong> decoded the APK, parsed the ELF, and mapped the two runtime-decrypted ranges against the original file.",
              "<strong>Dynamic observation:</strong> observational <strong>Frida</strong> hooks, matched same-boot control trials, linker logs, tombstones, and kernel tracefs captures, keeping analyst instrumentation separate from the app's own behavior.",
              "<strong>Memory forensics:</strong> with instrumentation stopped, captured the loaded library's mappings read-only through <code>/proc/&lt;pid&gt;/maps</code> and <code>/proc/&lt;pid&gt;/mem</code>, verified the same bytes across three separate PIDs, and rebuilt an IDA-ready ELF from the runtime image for Hex-Rays analysis.",
            ],
          },
          {
            heading: "Findings",
            bullets: [
              "<strong>Packer identity and runtime code encryption.</strong> On-disk entropy of ~8.0 drops to ~6.7–6.9 in memory. The shield was identified as <strong>Promon SHIELD</strong>, a commercial product carrying its own LibreSSL build; the smaller encrypted range (~278 KB) decodes to LibreSSL strings and constants rather than code.",
              "<strong>Payload cipher.</strong> The decryptor is an in-place <strong>ChaCha20</strong> variant with <strong>8 rounds</strong> (not the standard 20), driven by a per-region descriptor table with a static nonce and XOR-based key derivation. Key material and nonce were recovered; final keystream validation is still open and recorded as such.",
              "<strong>Base recovery without a leak.</strong> The <code>.init_array</code> constructor recovers the module base arithmetically from its own runtime address and a masked bias — no pointer leak or linker hint is needed.",
              "<strong>Integrity check, not a decryptor.</strong> A routine that looked like a value decoder was proven to be a 64-bit self-integrity checksum over ~97 KB of its own <code>.text</code>; this also explains why a patched image is detected. Resolving it required correcting an off-by-one in a masked pointer (<code>0x5DBC8C</code> is a bare <code>ret</code>; the real entry is <code>0x5DBC8D</code>).",
              "<strong>Anti-debug gate.</strong> A/B trials isolated the trigger to an abstract <strong>AF_UNIX</strong> socket whose name contains the substring “frida”, read from <code>/proc/&lt;pid&gt;/net/unix</code>. Process names, thread names, or a TCP listener on the default port alone do not reproduce the termination. A status reader also derives a one-byte <code>TracerPid</code> verdict that becomes part of the key decrypting the protection's own runtime string blob.",
              "<strong>Dead-man's-switch helper.</strong> The protection forks a <strong>ptrace</strong> helper; a dedicated watchdog thread blocks in <code>wait4()</code> and issues <code>exit_group(1)</code> within milliseconds when the helper exits, so killing the helper terminates the app silently.",
            ],
          },
          {
            heading: "Still open",
            paragraphs: [
              "The final keystream validation of the recovered key, the native emitter behind the Java-side report text “16”, and the indirect hop from the protection region to the JNI upcall corridor remain unresolved and are labelled as open questions in the research notes.",
            ],
          },
        ],
      },
      {
        heading: "2. Client-side state exposure in the live game",
        subsections: [
          {
            heading: "Weak point",
            paragraphs: [
              "The data about the opponent is present in full, serialized as JSON, inside the game process's own heap (the large-allocation scudo arena) — including information the server withholds from the player's screen, which still has to reach the client to render the scout view. A local-root adversary can therefore recover it from memory: a client-side trust-boundary weakness rather than a protocol break.",
            ],
          },
          {
            heading: "Method and constraints",
            bullets: [
              "<strong>Read-only access</strong> through <strong>adb</strong> root and <code>/proc/&lt;pid&gt;/mem</code>: no injection, no hooks, and nothing written into the process — process injection is separately detected by the protection layer above.",
              "<strong>Anti-tamper avoidance.</strong> The game watches page residency; faulting in a small decoy (“bait”) mapping gets the process terminated. A <strong>pagemap</strong> census reads page tables only, never faults a page, and skips all-absent regions. Because the bait's address drifts, the skip list is re-derived on every run; if pagemap is unusable the reader fails open rather than reading narrower.",
              "<strong>On-device scanner.</strong> A static <strong>Rust</strong> (musl) binary reads maps and pagemap, preads only resident pages, and returns framed JSON neighborhoods (KB to low MB) instead of a ~700 MB heap dump.",
            ],
          },
          {
            heading: "Findings",
            bullets: [
              "All opponent's map information were decoded and restored, confirming that obfuscation and anti-tamper checks raise the cost of disclosure but do not prevent local memory disclosure.",
              "<strong>Defensive takeaway:</strong> unrevealed state should stay server-side (or be encrypted under server-held keys) for as long as possible, because anything present in client memory on a rooted device is recoverable by the device owner.",
            ],
          },
        ],
      },
      {
        heading: "Notes",
        paragraphs: [
          "This was an independent security-analysis study. The APK, libraries, dumps, and scripts remain private; this page summarizes findings only and includes no exploit code.",
        ],
      },
    ],
  },

  zh: {
    documentTitle: "移动游戏客户端安全分析 — 张开泰",
    title: "移动游戏客户端安全分析",
    meta: "张开泰 · 2026年12月 – 2027年1月 · 独立安全研究",
    back: "← 返回简历",
    intro:
      "以下是对某商业移动策略游戏两项相关安全研究的发现摘要：（1）其 Android 客户端携带的原生保护层；（2）通过客户端进程自身内存暴露的隐藏游戏状态。全部工作均为观察性质——从未修改任何随应用发布的文件，也不公开任何漏洞利用或作弊工具。",
    sections: [
      {
        heading: "一、原生保护层",
        paragraphs: [
          "客户端加载一个 6.5 MB 的 x86-64 原生库。磁盘上有两段可执行区域（共约 5.11 MB）为密文，加载时在内存中原地解密为真实代码。",
        ],
        subsections: [
          {
            heading: "分析方法",
            bullets: [
              "<strong>静态分析：</strong>解码 APK、解析 ELF，并将两段运行时解密区域与原始文件逐段比对。",
              "<strong>动态观察：</strong>使用仅观察的 <strong>Frida</strong> 钩子、同一次启动内的匹配对照实验、链接器日志、tombstone 以及内核 tracefs 捕获，将分析者的插桩行为与应用自身行为区分开。",
              "<strong>内存取证：</strong>在停止插桩后，以只读方式通过 <code>/proc/&lt;pid&gt;/maps</code> 与 <code>/proc/&lt;pid&gt;/mem</code> 捕获已加载库的映射，在三个不同 PID 间验证字节一致，并基于运行时内存重建可供 IDA 直接加载的 ELF，用于 Hex-Rays 分析。",
            ],
          },
          {
            heading: "发现",
            bullets: [
              "<strong>加壳身份与运行时代码加密。</strong>磁盘上约 8.0 的熵在内存中降至约 6.7–6.9。该保护层被确认为 <strong>Promon SHIELD</strong>——一款自带 LibreSSL 构建的商业加固产品；较小的那段加密区域（约 278 KB）解密后是 LibreSSL 的字符串与常量表，而非代码。",
              "<strong>载荷加密算法。</strong>解密器是原地的 <strong>ChaCha20</strong> 变体，使用 <strong>8 轮</strong>（而非标准的 20 轮），由按区域的 48 字节描述符表驱动，配合固定 nonce 与基于 XOR 的密钥派生。密钥材料与 nonce 已被恢复；最终密钥流验证仍未完成，笔记中已如实标注。",
              "<strong>无泄漏的基址恢复。</strong><code>.init_array</code> 构造函数仅凭自身运行时地址与一个掩码偏置，通过算术恢复模块基址——不需要任何指针泄漏或链接器提示。",
              "<strong>完整性校验，而非解密器。</strong>一个看似“值解码器”的例程被证明是对其自身约 97 KB <code>.text</code> 的 64 位自完整性校验和；这也解释了为何被修改的镜像会被检测到。解析它时需要纠正一个掩码指针的错位（<code>0x5DBC8C</code> 只是一个裸 <code>ret</code>，真正的入口是 <code>0x5DBC8D</code>）。",
              "<strong>反调试门禁。</strong>通过 A/B 对照实验，将触发条件定位为：从 <code>/proc/&lt;pid&gt;/net/unix</code> 读取到名称包含 “frida” 子串的抽象 <strong>AF_UNIX</strong> 套接字。仅改变进程名、线程名或监听默认端口并不能复现终止行为。此外，一个状态读取器会根据 <code>TracerPid</code> 计算单字节判定值，该字节会成为解密保护层自身运行时字符串块的密钥的一部分。",
              "<strong>看门狗式辅助进程。</strong>保护层会 fork 一个 <strong>ptrace</strong> 辅助进程；一个专用的看门狗线程阻塞在 <code>wait4()</code> 上，一旦辅助进程退出便在数毫秒内调用 <code>exit_group(1)</code>，因此杀死该辅助进程会让应用静默终止。",
            ],
          },
          {
            heading: "尚未解决的问题",
            paragraphs: [
              "已恢复密钥的最终密钥流验证、Java 侧报告文本“16”的原生发出点，以及从保护区域到 JNI 上调通路的间接跳转，仍未确定；实验笔记中均明确标注为未解决问题。",
            ],
          },
        ],
      },
      {
        heading: "二、实时游戏中的客户端状态暴露",
        subsections: [
          {
            heading: "薄弱点",
            paragraphs: [
              "对手的数据以 JSON 形式完整存在于游戏进程自身的堆中（scudo 大对象分配区）——包括服务器在玩家屏幕上刻意不显示、但仍必须下发到客户端才能渲染侦查视图的信息。因此拥有本地 root 权限的攻击者可以从内存中恢复这些数据。这属于客户端信任边界薄弱，而非协议被攻破。",
            ],
          },
          {
            heading: "方法与约束",
            bullets: [
              "<strong>只读访问：</strong>通过 <strong>adb</strong> root 与 <code>/proc/&lt;pid&gt;/mem</code> 读取，不注入、不挂钩、不向进程写入任何内容——进程注入会被上述原生保护层另行检测。",
              "<strong>绕过反篡改：</strong>游戏监视页面驻留状态，若读操作触发某个小型诱饵（“bait”）映射的缺页，进程会被终止。基于 <strong>pagemap</strong> 的普查只查询页表、从不触发缺页，并跳过完全未驻留的区域。由于诱饵地址会漂移，跳过列表每次运行都会重新推导；若 pagemap 不可用，读取器选择失败开放，而不会缩小读取范围。",
              "<strong>设备端扫描器：</strong>静态链接的 <strong>Rust</strong>（musl）程序读取 maps 与 pagemap，仅对驻留页做 pread，并只返回带帧的 JSON 邻域数据（KB 至低 MB 级），而非约 700 MB 的整堆转储。",
            ],
          },
          {
            heading: "发现",
            bullets: [
              "对手的地图信息均被完整解码并还原，说明混淆与反篡改检查只能提高披露成本，无法阻止本地内存读取。",
              "<strong>防御启示：</strong>尚未公开的状态应尽可能保留在服务端（或在服务端持有的密钥下加密），因为只要数据出现在已 root 设备的客户端内存中，设备持有者就能将其恢复。",
            ],
          },
        ],
      },
      {
        heading: "说明",
        paragraphs: [
          "本工作属于独立安全分析研究。相关 APK、库、内存转储与脚本均保持私有；本页面仅总结研究发现，不包含任何漏洞利用代码。",
        ],
      },
    ],
  },
};
