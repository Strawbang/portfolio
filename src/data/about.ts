type LangMap = Record<string, string>;

export const experiences = [
  {
    company: 'Ippon Technologies',
    slug: 'ippon-technologies',
    role: { en: 'Full-Stack Software Engineer', fr: 'Ingénieur Logiciel Full-Stack', de: 'Full-Stack Software Engineer', es: 'Ingeniero de Software Full-Stack', pt: 'Engenheiro de Software Full-Stack', ja: 'フルスタックソフトウェアエンジニア', zh: '全栈软件工程师', ko: '풀스택 소프트웨어 엔지니어', ar: 'مهندس برمجيات فول ستاك', hi: 'फुल-स्टैक सॉफ्टवेयर इंजीनियर', th: 'วิศวกรซอฟต์แวร์ฟูลสแตก', vi: 'Kỹ sư phần mềm Full-Stack', ms: 'Jurutera Perisian Full-Stack', id: 'Insinyur Perangkat Lunak Full-Stack', tl: 'Full-Stack Software Engineer' } as LangMap,
    period: { en: 'November 2025 - Present', fr: 'Novembre 2025 - Présent', de: 'November 2025 - Heute', es: 'Noviembre 2025 - Presente', pt: 'Novembro 2025 - Presente', ja: '2025年11月 - 現在', zh: '2025年11月 - 至今', ko: '2025년 11월 - 현재', ar: 'نوفمبر 2025 - الحاضر', hi: 'नवंबर 2025 - वर्तमान', th: 'พฤศจิกายน 2568 - ปัจจุบัน', vi: 'Tháng 11 2025 - Hiện tại', ms: 'November 2025 - Kini', id: 'November 2025 - Sekarang', tl: 'Nobyembre 2025 - Kasalukuyan' } as LangMap,
    description: { en: 'Designed and built Lumio, an AI platform that documents legacy codebases, now offered by Ippon to its clients: a Rust CLI, a web app and an MCP server on one core, with tree-sitter parsing, retrieval, generated documentation, per-organization workspaces and LLM cost tracking. Rolled out to 120+ consultants. Currently on client delivery for Suez IWS, a regulated B2B extranet for hazardous-waste tracking: rebuilt the CI/CD pipeline, security hardening, and the ongoing move of a legacy Liferay front end toward Angular micro frontends, with Java features in the core.', fr: "Conception et réalisation de Lumio, une plateforme IA qui documente le code legacy, aujourd'hui proposée par Ippon à ses clients : une CLI Rust, une application web et un serveur MCP sur un même cœur, avec parsing tree-sitter, recherche, documentation générée, espaces par organisation et suivi des coûts LLM. Déployée auprès de plus de 120 consultants. Actuellement en mission chez Suez IWS, sur un extranet B2B réglementé de suivi des déchets dangereux : refonte de la chaîne CI/CD, renforcement de la sécurité et migration en cours d'un front Liferay legacy vers des micro frontends Angular, avec des fonctionnalités Java dans le cœur.", de: 'Leitung interner F&E-Initiativen zur Beschleunigung der Legacy-Modernisierung. Entwicklung eines KI-gesteuerten Modernisierungs-CLI in Rust mit Tree-sitter für AST-Parsing und RAG für automatisierte Legacy-Code-Dokumentation. Implementierung agentischer Workflows mit MCP.', es: 'Liderando iniciativas internas de I+D para acelerar la modernización de sistemas legacy. Desarrolló un CLI de modernización impulsado por IA en Rust usando Tree-sitter para análisis AST y RAG para documentación automatizada de código legacy. Implementó flujos de trabajo agénticos con MCP.', pt: 'Liderando iniciativas internas de P&D para acelerar a modernização de sistemas legados. Desenvolveu um CLI de modernização orientado por IA em Rust usando Tree-sitter para análise AST e RAG para documentação automatizada de código legado. Implementou fluxos de trabalho agênticos com MCP.', ja: 'レガシーモダナイゼーションを加速する社内R&Dイニシアチブを主導。Tree-sitterによるAST解析とRAGを活用したRust製AI駆動モダナイゼーションCLIを開発。MCPを使用したエージェント型ワークフローを実装。', zh: '主导内部研发计划以加速遗留系统现代化。使用Rust构建了AI驱动的现代化CLI，利用Tree-sitter进行AST解析，RAG用于自动化遗留代码文档。使用MCP实现了代理工作流。', ko: '레거시 현대화를 가속화하는 내부 R&D 이니셔티브 주도. Tree-sitter AST 파싱과 RAG를 활용한 Rust 기반 AI 주도 현대화 CLI 개발. MCP를 사용한 에이전트 워크플로우 구현.', ar: 'قيادة مبادرات البحث والتطوير الداخلية لتسريع تحديث الأنظمة القديمة. بناء CLI للتحديث بالذكاء الاصطناعي بلغة Rust باستخدام Tree-sitter لتحليل AST وRAG لتوثيق الكود القديم تلقائياً. تطبيق سير عمل وكيل باستخدام MCP.', hi: 'लेगेसी मॉडर्नाइजेशन को तेज करने के लिए आंतरिक R&D पहल का नेतृत्व। Tree-sitter AST पार्सिंग और RAG का उपयोग करके Rust में AI-Driven Modernization CLI बनाया। MCP का उपयोग करके एजेंटिक वर्कफ्लो लागू किए।', th: 'นำโครงการ R&D ภายในเพื่อเร่งการปรับปรุงระบบ legacy สร้าง AI-Driven Modernization CLI ด้วย Rust โดยใช้ Tree-sitter สำหรับ AST parsing และ RAG สำหรับเอกสารโค้ด legacy อัตโนมัติ ใช้ MCP สำหรับ agentic workflows', vi: 'Dẫn đầu các sáng kiến R&D nội bộ để tăng tốc hiện đại hóa legacy. Xây dựng CLI hiện đại hóa dựa trên AI bằng Rust sử dụng Tree-sitter cho AST parsing và RAG cho tài liệu mã legacy tự động. Triển khai agentic workflows với MCP.', ms: 'Memimpin inisiatif R&D dalaman untuk mempercepatkan pemodenan legacy. Membina CLI Pemodenan AI-Driven dalam Rust menggunakan Tree-sitter untuk parsing AST dan RAG untuk dokumentasi kod legacy automatik. Melaksanakan aliran kerja agentik dengan MCP.', id: 'Memimpin inisiatif R&D internal untuk mempercepat modernisasi legacy. Membangun CLI Modernisasi berbasis AI dalam Rust menggunakan Tree-sitter untuk parsing AST dan RAG untuk dokumentasi kode legacy otomatis. Mengimplementasikan alur kerja agentik dengan MCP.', tl: 'Nangunguna sa mga panloob na inisyatiba ng R&D para mapabilis ang legacy modernization. Nagtatag ng AI-Driven Modernization CLI sa Rust gamit ang Tree-sitter para sa AST parsing at RAG para sa automated legacy code documentation. Nagpatupad ng agentic workflows gamit ang MCP.' } as LangMap,
  },
  {
    company: 'SYSTRAN by ChapsVision',
    slug: 'systran-chapsvision',
    role: { en: 'Full-Stack Software Engineer', fr: 'Ingénieur Logiciel Full-Stack', de: 'Full-Stack Software Engineer', es: 'Ingeniero de Software Full-Stack', pt: 'Engenheiro de Software Full-Stack', ja: 'フルスタックソフトウェアエンジニア', zh: '全栈软件工程师', ko: '풀스택 소프트웨어 엔지니어', ar: 'مهندس برمجيات فول ستاك', hi: 'फुल-स्टैक सॉफ्टवेयर इंजीनियर', th: 'วิศวกรซอฟต์แวร์ฟูลสแตก', vi: 'Kỹ sư phần mềm Full-Stack', ms: 'Jurutera Perisian Full-Stack', id: 'Insinyur Perangkat Lunak Full-Stack', tl: 'Full-Stack Software Engineer' } as LangMap,
    period: { en: 'January 2025 - April 2025', fr: 'Janvier 2025 - Avril 2025', de: 'Januar 2025 - April 2025', es: 'Enero 2025 - Abril 2025', pt: 'Janeiro 2025 - Abril 2025', ja: '2025年1月 - 2025年4月', zh: '2025年1月 - 2025年4月', ko: '2025년 1월 - 2025년 4월', ar: 'يناير 2025 - أبريل 2025', hi: 'जनवरी 2025 - अप्रैल 2025', th: 'มกราคม 2568 - เมษายน 2568', vi: 'Tháng 1 2025 - Tháng 4 2025', ms: 'Januari 2025 - April 2025', id: 'Januari 2025 - April 2025', tl: 'Enero 2025 - Abril 2025' } as LangMap,
    description: { en: 'Contributed to web application development using TypeScript and Next.js on an AI-powered NLP platform dedicated to translation services. Collaborated with an international team, proposed solutions to modernize a legacy codebase, and participated in Agile ceremonies.', fr: "Contribution au développement d'applications web avec TypeScript et Next.js sur une plateforme NLP dédiée aux services de traduction. Collaboration avec une équipe internationale, proposition de solutions pour moderniser un code legacy, participation aux cérémonies Agile.", de: 'Beitrag zur Webentwicklung mit TypeScript und Next.js auf einer KI-gestützten NLP-Plattform für Übersetzungsdienste. Zusammenarbeit mit einem internationalen Team, Vorschläge zur Modernisierung einer Legacy-Codebasis, Teilnahme an Agile-Zeremonien.', es: 'Contribuyó al desarrollo de aplicaciones web con TypeScript y Next.js en una plataforma NLP de IA dedicada a servicios de traducción. Colaboró con un equipo internacional, propuso soluciones para modernizar una base de código legacy, participó en ceremonias Agile.', pt: 'Contribuiu para o desenvolvimento de aplicações web com TypeScript e Next.js em uma plataforma NLP de IA dedicada a serviços de tradução. Colaborou com uma equipe internacional, propôs soluções para modernizar uma base de código legado, participou de cerimônias Agile.', ja: 'AI搭載NLP翻訳プラットフォームでTypeScriptとNext.jsを使用したWebアプリ開発に貢献。国際チームと協力し、レガシーコードベースの近代化を提案、Agileセレモニーに参加。', zh: '在AI驱动的NLP翻译服务平台上，使用TypeScript和Next.js开发Web应用。与国际团队合作，提出遗留代码库现代化方案，参与Agile仪式。', ko: 'AI 기반 NLP 번역 서비스 플랫폼에서 TypeScript와 Next.js를 사용한 웹 애플리케이션 개발에 기여. 국제 팀과 협력, 레거시 코드베이스 현대화 솔루션 제안, Agile 세레모니 참여.', ar: 'ساهم في تطوير تطبيقات الويب باستخدام TypeScript وNext.js على منصة NLP مدعومة بالذكاء الاصطناعي لخدمات الترجمة. تعاون مع فريق دولي، اقترح حلولاً لتحديث قاعدة الكود القديمة، وشارك في احتفالات Agile.', hi: 'AI-संचालित NLP अनुवाद सेवा प्लेटफ़ॉर्म पर TypeScript और Next.js का उपयोग करके वेब एप्लिकेशन विकास में योगदान दिया। अंतर्राष्ट्रीय टीम के साथ सहयोग किया, लेगेसी कोडबेस को आधुनिक बनाने के समाधान प्रस्तावित किए।', th: 'มีส่วนร่วมในการพัฒนาเว็บแอปพลิเคชันด้วย TypeScript และ Next.js บนแพลตฟอร์ม NLP ที่ขับเคลื่อนด้วย AI สำหรับบริการแปลภาษา ร่วมมือกับทีมนานาชาติ เสนอแนวทางปรับปรุง legacy codebase', vi: 'Đóng góp vào phát triển ứng dụng web bằng TypeScript và Next.js trên nền tảng NLP AI dành cho dịch vụ dịch thuật. Hợp tác với nhóm quốc tế, đề xuất giải pháp hiện đại hóa codebase legacy, tham gia các buổi lễ Agile.', ms: 'Menyumbang kepada pembangunan aplikasi web menggunakan TypeScript dan Next.js pada platform NLP berkuasa AI untuk perkhidmatan terjemahan. Bekerjasama dengan pasukan antarabangsa, mencadangkan penyelesaian untuk memodenkan pangkalan kod legacy.', id: 'Berkontribusi pada pengembangan aplikasi web menggunakan TypeScript dan Next.js di platform NLP bertenaga AI untuk layanan terjemahan. Berkolaborasi dengan tim internasional, mengusulkan solusi untuk memodernisasi basis kode legacy.', tl: 'Nag-ambag sa pagbuo ng web application gamit ang TypeScript at Next.js sa AI-powered NLP platform para sa mga serbisyo ng pagsasalin. Nakipagtulungan sa internasyonal na koponan, nagmungkahi ng mga solusyon para sa pag-modernize ng legacy codebase.' } as LangMap,
  },
  {
    company: 'METRO France (via Wemanity)',
    slug: 'metro-france',
    role: { en: 'Full-Stack Software Engineer', fr: 'Ingénieur Logiciel Full-Stack', de: 'Fullstack-Entwickler', es: 'Desarrollador Full-Stack', pt: 'Desenvolvedor Full-Stack', ja: 'フルスタック開発者', zh: '全栈开发者', ko: '풀스택 개발자', ar: 'مطور فول ستاك', hi: 'फुलस्टैक डेवलपर', th: 'นักพัฒนาฟูลสแตก', vi: 'Lập trình viên Full-Stack', ms: 'Pembangun Fullstack', id: 'Pengembang Fullstack', tl: 'Fullstack Developer' } as LangMap,
    period: { en: 'March 2022 - March 2024', fr: 'Mars 2022 - Mars 2024', de: 'März 2022 - März 2024', es: 'Marzo 2022 - Marzo 2024', pt: 'Março 2022 - Março 2024', ja: '2022年3月 - 2024年3月', zh: '2022年3月 - 2024年3月', ko: '2022년 3월 - 2024년 3월', ar: 'مارس 2022 - مارس 2024', hi: 'मार्च 2022 - मार्च 2024', th: 'มีนาคม 2565 - มีนาคม 2567', vi: 'Tháng 3 2022 - Tháng 3 2024', ms: 'Mac 2022 - Mac 2024', id: 'Maret 2022 - Maret 2024', tl: 'Marso 2022 - Marso 2024' } as LangMap,
    description: { en: 'Led the front-end repository of a bonus-by-objectives product used by 4,000+ employees and 1,000 managers, and shipped point-of-sale, kiosk and order-tracking features across the 93 METRO France warehouses. React, Node.js, TypeScript, GraphQL.', fr: "Responsable du dépôt front d'un produit de primes sur objectifs utilisé par plus de 4 000 salariés et 1 000 managers, et livraison de fonctionnalités de caisse, bornes et suivi de commandes dans les 93 entrepôts METRO. React, Node.js, TypeScript, GraphQL.", de: 'Als Fullstack-Entwickler mit Node.js, React.js, TypeScript und GraphQL gearbeitet.', es: 'Trabajó como desarrollador Full-Stack usando Node.js, React.js, TypeScript y GraphQL.', pt: 'Trabalhou como desenvolvedor Full-Stack usando Node.js, React.js, TypeScript e GraphQL.', ja: 'Node.js、React.js、TypeScript、GraphQLを使用してフルスタック開発者として勤務。', zh: '作为全栈开发者，使用Node.js、React.js、TypeScript和GraphQL工作。', ko: 'Node.js, React.js, TypeScript, GraphQL을 사용하는 풀스택 개발자로 근무했습니다.', ar: 'عمل كمطور فول ستاك باستخدام Node.js وReact.js وTypeScript وGraphQL.', hi: 'Node.js, React.js, TypeScript और GraphQL का उपयोग करके Fullstack Developer के रूप में काम किया।', th: 'ทำงานในฐานะนักพัฒนา Fullstack โดยใช้ Node.js, React.js, TypeScript และ GraphQL', vi: 'Làm việc với tư cách là Lập trình viên Fullstack sử dụng Node.js, React.js, TypeScript và GraphQL.', ms: 'Bekerja sebagai Pembangun Fullstack menggunakan Node.js, React.js, TypeScript dan GraphQL.', id: 'Bekerja sebagai Pengembang Fullstack menggunakan Node.js, React.js, TypeScript dan GraphQL.', tl: 'Nagtrabaho bilang Fullstack Developer gamit ang Node.js, React.js, TypeScript at GraphQL.' } as LangMap,
  },
  {
    company: 'Ma Formation Médicale',
    slug: 'maformationmedicale',
    role: { en: 'Full-Stack Software Engineer', fr: 'Ingénieur Logiciel Full-Stack', de: 'Fullstack-Entwickler', es: 'Desarrollador Full-Stack', pt: 'Desenvolvedor Full-Stack', ja: 'フルスタック開発者', zh: '全栈开发者', ko: '풀스택 개발자', ar: 'مطور فول ستاك', hi: 'फुलस्टैक डेवलपर', th: 'นักพัฒนาฟูลสแตก', vi: 'Lập trình viên Full-Stack', ms: 'Pembangun Fullstack', id: 'Pengembang Fullstack', tl: 'Fullstack Developer' } as LangMap,
    period: { en: 'October 2020 - December 2021', fr: 'Octobre 2020 - Décembre 2021', de: 'Oktober 2020 - Dezember 2021', es: 'Octubre 2020 - Diciembre 2021', pt: 'Outubro 2020 - Dezembro 2021', ja: '2020年10月 - 2021年12月', zh: '2020年10月 - 2021年12月', ko: '2020년 10월 - 2021년 12월', ar: 'أكتوبر 2020 - ديسمبر 2021', hi: 'अक्टूबर 2020 - दिसंबर 2021', th: 'ตุลาคม 2563 - ธันวาคม 2564', vi: 'Tháng 10 2020 - Tháng 12 2021', ms: 'Oktober 2020 - Disember 2021', id: 'Oktober 2020 - Desember 2021', tl: 'Oktubre 2020 - Disyembre 2021' } as LangMap,
    description: { en: 'Involved in redesigning the API, transitioning legacy PHP codebase to JavaScript, and implementing a modular, component-based architecture.', fr: "A participé à la refonte de l'API, à la transition du code PHP vers JavaScript et à la mise en place d'une architecture modulaire.", de: 'Beteiligt an der Neugestaltung der API, Migration von PHP zu JavaScript und Implementierung einer modularen Architektur.', es: 'Participó en el rediseño de la API, la transición del código PHP a JavaScript y la implementación de una arquitectura modular.', pt: 'Envolvido no redesenho da API, transição do código PHP para JavaScript e implementação de uma arquitetura modular.', ja: 'APIの再設計、PHPからJavaScriptへの移行、モジュール式アーキテクチャの実装に携わりました。', zh: '参与API重新设计、将PHP迁移到JavaScript，以及实现模块化架构。', ko: 'API 재설계, PHP에서 JavaScript로 전환, 모듈식 아키텍처 구현에 참여했습니다.', ar: 'شارك في إعادة تصميم API والانتقال من PHP إلى JavaScript وتنفيذ بنية معيارية.', hi: 'API को फिर से डिज़ाइन करने, PHP को JavaScript में बदलने और मॉड्यूलर आर्किटेक्चर लागू करने में शामिल रहे।', th: 'มีส่วนร่วมในการออกแบบ API ใหม่ การย้ายโค้ด PHP ไปยัง JavaScript', vi: 'Tham gia thiết kế lại API, chuyển đổi PHP sang JavaScript và triển khai kiến trúc modular.', ms: 'Terlibat dalam mereka bentuk semula API dan peralihan kod PHP ke JavaScript.', id: 'Terlibat dalam mendesain ulang API dan migrasi kode PHP ke JavaScript.', tl: 'Kasali sa muling pagdidisenyo ng API at paglipat ng PHP sa JavaScript.' } as LangMap,
  },
];

export const education = [
  { degree: { en: "Master's degree in computer engineering", fr: "Master en ingénierie informatique", de: "Master in Informatik", es: "Máster en ingeniería informática", pt: "Mestrado em engenharia de computação", ja: "コンピュータ工学修士号", zh: "计算机工程硕士学位", ko: "컴퓨터 공학 석사 학위", ar: "ماجستير في هندسة الحاسوب", hi: "कंप्यूटर इंजीनियरिंग में मास्टर डिग्री", th: "ปริญญาโทสาขาวิศวกรรมคอมพิวเตอร์", vi: "Thạc sĩ kỹ thuật máy tính", ms: "Ijazah Sarjana kejuruteraan komputer", id: "Gelar Master teknik komputer", tl: "Master's degree sa computer engineering" } as LangMap, field: { en: "Expert Architect Web", fr: "Expert Architecte Web", de: "Experte Web-Architekt", es: "Experto Arquitecto Web", pt: "Especialista em Arquitetura Web", ja: "エキスパートWebアーキテクト", zh: "专家Web架构师", ko: "전문 웹 아키텍트", ar: "خبير مهندس ويب", hi: "विशेषज्ञ वेब आर्किटेक्ट", th: "ผู้เชี่ยวชาญสถาปนิกเว็บ", vi: "Kiến trúc sư Web chuyên gia", ms: "Arkitek Web Pakar", id: "Arsitek Web Ahli", tl: "Expert Web Architect" } as LangMap, period: '2020 - 2021', institution: 'Institut F2I', skills: 'Docker · Jenkins · JavaScript · Git · CSS · SQL · React.js · REST APIs · Node.js · DevOps' },
  { degree: { en: "Bachelor's degree in computer engineering", fr: "Licence en ingénierie informatique", de: "Bachelor in Informatik", es: "Licenciatura en ingeniería informática", pt: "Bacharelado em engenharia de computação", ja: "コンピュータ工学学士号", zh: "计算机工程学士学位", ko: "컴퓨터 공학 학사 학위", ar: "بكالوريوس في هندسة الحاسوب", hi: "कंप्यूटर इंजीनियरिंग में स्नातक डिग्री", th: "ปริญญาตรีสาขาวิศวกรรมคอมพิวเตอร์", vi: "Cử nhân kỹ thuật máy tính", ms: "Ijazah Sarjana Muda kejuruteraan komputer", id: "Gelar Sarjana teknik komputer", tl: "Bachelor's degree sa computer engineering" } as LangMap, field: { en: "Digital Project Manager", fr: "Chef de Projet Digital", de: "Digitaler Projektmanager", es: "Gestor de Proyectos Digitales", pt: "Gerente de Projetos Digitais", ja: "デジタルプロジェクトマネージャー", zh: "数字项目经理", ko: "디지털 프로젝트 매니저", ar: "مدير مشاريع رقمية", hi: "डिजिटल प्रोजेक्ट मैनेजर", th: "ผู้จัดการโครงการดิจิทัล", vi: "Quản lý dự án kỹ thuật số", ms: "Pengurus Projek Digital", id: "Manajer Proyek Digital", tl: "Digital Project Manager" } as LangMap, period: '2018 - 2020', institution: 'Institut F2I', skills: 'JavaScript · Git · CSS · SQL · Node.js' },
  { degree: { en: "Diploma of Advanced Technician", fr: "BTS SLAM", de: "Diplom des fortgeschrittenen Technikers", es: "Diploma de Técnico Superior", pt: "Diploma de Técnico Avançado", ja: "上級技術者ディプロマ", zh: "高级技术员文凭", ko: "고급 기술자 디플로마", ar: "دبلوم تقني متقدم", hi: "उन्नत तकनीशियन डिप्लोमा", th: "ประกาศนียบัตรช่างเทคนิคขั้นสูง", vi: "Bằng kỹ thuật viên cao cấp", ms: "Diploma Juruteknik Lanjutan", id: "Diploma Teknisi Lanjutan", tl: "Diploma ng Advanced Technician" } as LangMap, field: { en: "Solutions and Business Applications", fr: "Solutions et Applications aux Processus Métiers", de: "Lösungen und Geschäftsanwendungen", es: "Soluciones y Aplicaciones Empresariales", pt: "Soluções e Aplicações de Negócios", ja: "ソリューションとビジネスアプリケーション", zh: "解决方案和业务应用", ko: "솔루션 및 비즈니스 애플리케이션", ar: "الحلول وتطبيقات الأعمال", hi: "समाधान और व्यावसायिक अनुप्रयोग", th: "โซลูชันและแอปพลิเคชันทางธุรกิจ", vi: "Giải pháp và Ứng dụng Kinh doanh", ms: "Penyelesaian dan Aplikasi Perniagaan", id: "Solusi dan Aplikasi Bisnis", tl: "Solutions and Business Applications" } as LangMap, period: '2017 - 2018', institution: "IRIS - Ecole supérieure d'informatique", skills: 'JavaScript · Git · CSS · SQL · Node.js' },
];

export const skills = {
  frontend: ['TypeScript', 'React', 'Angular', 'Next.js', 'React Native'],
  backend: ['Rust', 'Java', 'Spring Boot', 'Node.js', 'NestJS', 'GraphQL', 'REST APIs'],
  ai: ['RAG', 'MCP', 'LLM Integration', 'Tree-sitter', 'Qdrant'],
  devops: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'CI/CD', 'GitHub Actions'],
  methodologies: ['Agile', 'Scrum', 'Test-Driven Development', 'Code Review'],
  architecture: ['Hexagonal Architecture', 'Atomic Design', 'Modular Component-based Design'],
  tools: ['Git'],
};

export const spokenLanguages = [
  { name: 'Français', level: { en: 'Native or Bilingual', fr: 'Natif ou Bilingue', de: 'Muttersprache', es: 'Nativo o Bilingüe', pt: 'Nativo ou Bilíngue', ja: 'ネイティブ', zh: '母语', ko: '원어민', ar: 'لغة أم', hi: 'मातृभाषा', th: 'เจ้าของภาษา', vi: 'Bản ngữ', ms: 'Bahasa ibunda', id: 'Bahasa ibu', tl: 'Native' } as LangMap },
  { name: 'English', level: { en: 'Full Professional', fr: 'Professionnel complet', de: 'Vollständig professionell', es: 'Profesional completo', pt: 'Profissional completo', ja: '完全なプロフェッショナル', zh: '完全专业', ko: '완전한 전문가', ar: 'محترف كامل', hi: 'पूर्ण पेशेवर', th: 'มืออาชีพ', vi: 'Chuyên nghiệp', ms: 'Profesional penuh', id: 'Profesional penuh', tl: 'Full Professional' } as LangMap },
  { name: 'Deutsch', level: { en: 'Elementary', fr: 'Élémentaire', de: 'Grundkenntnisse', es: 'Elemental', pt: 'Elementar', ja: '初級', zh: '初级', ko: '초급', ar: 'مبتدئ', hi: 'प्रारंभिक', th: 'ขั้นพื้นฐาน', vi: 'Cơ bản', ms: 'Asas', id: 'Dasar', tl: 'Elementary' } as LangMap },
];

export type Lang = 'en'|'fr'|'ja'|'zh'|'th'|'vi'|'ms'|'ko'|'id'|'tl'|'ar'|'hi'|'de'|'es'|'pt';

// FAQ used both as a visible accordion and as FAQPage structured data (AEO).
// Questions are phrased as real search queries so AI answer engines
// (ChatGPT, Perplexity, Google AI Overviews) can extract and cite them.
export interface FaqItem { question: string; answer: string; }

export const aboutFaq: Record<'en' | 'fr', { heading: string; items: FaqItem[] }> = {
  en: {
    heading: 'Frequently asked questions',
    items: [
      {
        question: 'Who is Djamel Bougouffa?',
        answer: 'Djamel Bougouffa is a software engineer with 7+ years of experience, based in France. At Ippon Technologies he designed and built Lumio, an AI platform that documents legacy codebases (Rust CLI, web app and MCP server), rolled out to 120+ consultants and offered to Ippon clients. He also maintains semtree, open-source semantic code search in Rust, and builds his own products.',
      },
      {
        question: 'Is Djamel Bougouffa available for remote work?',
        answer: 'Yes. Djamel is looking for remote engineering roles, working from France with French or international teams. He is most interested in AI tooling, developer tools and products that have to work on large, long-lived codebases.',
      },
      {
        question: 'What technologies does Djamel Bougouffa specialize in?',
        answer: 'His core stack is TypeScript, React, Angular, Node.js, Java and Rust. He also works hands-on with AI tooling (RAG, MCP, and LLM integration) and DevOps practices including Docker, Kubernetes, and CI/CD pipelines.',
      },
      {
        question: 'What open-source project does Djamel Bougouffa maintain?',
        answer: 'He is the author and maintainer of semtree, semantic code search for large codebases, built in Rust and running locally by default: tree-sitter parsing, on-device embeddings, hybrid vector and BM25 ranking, and an MCP server for coding agents. It is published as 9 crates on crates.io under MIT.',
      },
      {
        question: 'How can I contact Djamel Bougouffa?',
        answer: 'You can reach Djamel through the contact page on this site, by email, or on LinkedIn and GitHub. He usually replies within a day or two.',
      },
    ],
  },
  fr: {
    heading: 'Questions fréquentes',
    items: [
      {
        question: 'Qui est Djamel Bougouffa ?',
        answer: "Djamel Bougouffa est un ingénieur logiciel avec plus de 7 ans d'expérience, basé en France. Chez Ippon Technologies, il a conçu et construit Lumio, une plateforme IA qui documente le code legacy (CLI Rust, application web et serveur MCP), déployée auprès de plus de 120 consultants et proposée aux clients d'Ippon. Il maintient aussi semtree, un outil open source de recherche sémantique de code en Rust, et construit ses propres produits.",
      },
      {
        question: 'Djamel Bougouffa est-il disponible en télétravail ?',
        answer: "Oui. Djamel recherche des postes d'ingénierie en remote, depuis la France, pour des équipes françaises ou internationales. Il s'intéresse surtout à l'outillage IA, aux outils pour développeurs et aux produits qui doivent fonctionner sur des bases de code volumineuses et anciennes.",
      },
      {
        question: 'Dans quelles technologies Djamel Bougouffa est-il spécialisé ?',
        answer: "Son socle technique repose sur TypeScript, React, Angular, Node.js, Java et Rust. Il travaille aussi concrètement avec les outils IA (RAG, MCP, intégration LLM) et les pratiques DevOps : Docker, Kubernetes et pipelines CI/CD.",
      },
      {
        question: 'Quel projet open source Djamel Bougouffa maintient-il ?',
        answer: "Il est l'auteur et le mainteneur de semtree, une recherche sémantique de code pour les grandes bases de code, écrite en Rust et locale par défaut : parsing tree-sitter, embeddings calculés sur la machine, classement hybride vecteurs et BM25, et un serveur MCP pour les agents de code. Elle est publiée en 9 crates sur crates.io sous licence MIT.",
      },
      {
        question: 'Comment contacter Djamel Bougouffa ?',
        answer: "Vous pouvez joindre Djamel via la page contact de ce site, par email, ou sur LinkedIn et GitHub. Il répond généralement sous un à deux jours.",
      },
    ],
  },
};

export const aboutLabels: Record<Lang, {
  title: string; tagline: string; metaTitle: string; metaDescription: string;
  sectionBackground: string; sectionEducation: string; sectionSkills: string;
  sectionLanguages: string; sectionContact: string; sectionResume: string;
  backgroundIntro: string; backgroundOutro: string;
  resumeText: string; resumeDownload: string;
  skillFrontend: string; skillBackend: string; skillAi: string; skillDevops: string;
  skillMethodologies: string; skillArchitecture: string; skillTools: string;
  imgAlt: string;
  seeAllExperiences: string;
}> = {
  en: { title: 'About', tagline: 'Background, skills and how to reach me.', metaTitle: 'About | Djamel Bougouffa', metaDescription: 'Djamel Bougouffa, software engineer based in France with 7+ years of experience. Builds AI tooling for large, long-lived codebases and the products around it. Open to remote roles with international teams.', sectionBackground: 'Background', sectionEducation: 'Education', sectionSkills: 'Skills', sectionLanguages: 'Languages', sectionContact: 'Contact', sectionResume: 'Resume', backgroundIntro: "I'm a software engineer with 7+ years of experience, based in France. Most of that time went into shipping web and mobile products for retail, healthcare training and translation. Since late 2025 I have been building AI tooling for large, long-lived codebases: Lumio at Ippon Technologies, and semtree in open source.", backgroundOutro: "Alongside, I build Go Togother, an intercity carpooling product for Thailand, solo and end to end: NestJS API, React Native app, Next.js web app and PromptPay QR payments. It grew out of a 2024 career break travelling across Southeast Asia, and it is pre-launch today.", resumeText: 'Want a copy of my resume? Download it here:', resumeDownload: 'Download Resume', skillFrontend: 'Frontend', skillBackend: 'Backend', skillAi: 'AI & GenAI', skillDevops: 'DevOps', skillMethodologies: 'Methodologies', skillArchitecture: 'Architecture', skillTools: 'Tools', imgAlt: 'Djamel Bougouffa working at his desk with multiple monitors showing code', seeAllExperiences: 'See all my experiences' },
  fr: { title: 'À Propos', tagline: "Parcours, compétences et comment me joindre.", metaTitle: 'À Propos | Djamel Bougouffa', metaDescription: "Djamel Bougouffa, ingénieur logiciel basé en France, plus de 7 ans d'expérience. Construit de l'outillage IA pour les bases de code volumineuses et anciennes, et les produits qui vont autour. Ouvert au remote, en France et à l'international.", sectionBackground: 'Parcours', sectionEducation: 'Formation', sectionSkills: 'Compétences', sectionLanguages: 'Langues', sectionContact: 'Contact', sectionResume: 'CV', backgroundIntro: "Je suis ingénieur logiciel, avec plus de 7 ans d'expérience, basé en France. J'ai passé l'essentiel de ce temps à livrer des produits web et mobiles, pour la distribution, la formation médicale et la traduction. Depuis fin 2025, je construis de l'outillage IA pour les bases de code volumineuses et anciennes : Lumio chez Ippon Technologies, et semtree en open source.", backgroundOutro: "En parallèle, je construis Go Togother, un produit de covoiturage interurbain pour la Thaïlande, seul et de bout en bout : API NestJS, application React Native, application web Next.js et paiements par QR PromptPay. Il est né d'une pause de carrière en 2024 à voyager en Asie du Sud-Est, et il est aujourd'hui en pré-lancement.", resumeText: 'Vous souhaitez une copie de mon CV ? Téléchargez-le ici :', resumeDownload: 'Télécharger le CV', skillFrontend: 'Frontend', skillBackend: 'Backend', skillAi: 'IA & GenAI', skillDevops: 'DevOps', skillMethodologies: 'Méthodologies', skillArchitecture: 'Architecture', skillTools: 'Outils', imgAlt: 'Djamel Bougouffa travaillant à son bureau avec plusieurs écrans affichant du code', seeAllExperiences: 'Voir toutes mes expériences' },
  de: { title: 'Über mich', tagline: 'Entdecken Sie meinen Hintergrund, meine Fähigkeiten und Expertise als Full-Stack Software Engineer.', metaTitle: 'Über mich | Djamel Bougouffa', metaDescription: 'Über Djamel Bougouffa: Full-Stack Software Engineer mit Erfahrung in TypeScript, React, Node.js und DevOps.', sectionBackground: 'Hintergrund', sectionEducation: 'Ausbildung', sectionSkills: 'Fähigkeiten', sectionLanguages: 'Sprachen', sectionContact: 'Kontakt', sectionResume: 'Lebenslauf', backgroundIntro: 'Hallo! Ich bin ein engagierter Entwickler, der sich auf Webentwicklung und DevOps spezialisiert hat. In den letzten Jahren habe ich mit mehreren Unternehmen zusammengearbeitet und 7 operative Anwendungen erfolgreich erstellt.', backgroundOutro: 'Meine Expertise erstreckt sich auf verschiedene RDBMS wie MySQL, und ich habe praktische Erfahrung mit DevOps-Tools einschließlich Swarm und Kubernetes.', resumeText: 'Möchten Sie eine Kopie meines Lebenslaufs? Laden Sie ihn hier herunter:', resumeDownload: 'Lebenslauf herunterladen', skillFrontend: 'Frontend', skillBackend: 'Backend', skillAi: 'KI & GenAI', skillDevops: 'DevOps', skillMethodologies: 'Methoden', skillArchitecture: 'Architektur', skillTools: 'Werkzeuge', imgAlt: 'Djamel Bougouffa arbeitet an seinem Schreibtisch mit mehreren Monitoren, die Code zeigen', seeAllExperiences: 'See all my experiences' },
  es: { title: 'Sobre mí', tagline: 'Descubre mi trayectoria, habilidades y experiencia como Ingeniero de Software Full-Stack.', metaTitle: 'Sobre mí | Djamel Bougouffa', metaDescription: 'Sobre Djamel Bougouffa: Ingeniero de Software Full-Stack con experiencia en TypeScript, React, Node.js y DevOps.', sectionBackground: 'Experiencia', sectionEducation: 'Educación', sectionSkills: 'Habilidades', sectionLanguages: 'Idiomas', sectionContact: 'Contacto', sectionResume: 'Currículum', backgroundIntro: '¡Hola! Soy un desarrollador dedicado especializado en desarrollo web y DevOps. En los últimos años, he colaborado con múltiples empresas, lo que ha llevado a la creación exitosa de 7 aplicaciones operativas.', backgroundOutro: 'Mi experiencia se extiende a varios RDBMS como MySQL, y tengo experiencia práctica con herramientas DevOps incluyendo Swarm y Kubernetes.', resumeText: '¿Quieres una copia de mi currículum? Descárgalo aquí:', resumeDownload: 'Descargar Currículum', skillFrontend: 'Frontend', skillBackend: 'Backend', skillAi: 'IA & GenAI', skillDevops: 'DevOps', skillMethodologies: 'Metodologías', skillArchitecture: 'Arquitectura', skillTools: 'Herramientas', imgAlt: 'Djamel Bougouffa trabajando en su escritorio con múltiples monitores mostrando código', seeAllExperiences: 'See all my experiences' },
  pt: { title: 'Sobre mim', tagline: 'Descubra meu histórico, habilidades e expertise como Engenheiro de Software Full-Stack.', metaTitle: 'Sobre mim | Djamel Bougouffa', metaDescription: 'Sobre Djamel Bougouffa: Engenheiro de Software Full-Stack com experiência em TypeScript, React, Node.js e DevOps.', sectionBackground: 'Histórico', sectionEducation: 'Educação', sectionSkills: 'Habilidades', sectionLanguages: 'Idiomas', sectionContact: 'Contato', sectionResume: 'Currículo', backgroundIntro: 'Olá! Sou um desenvolvedor dedicado especializado em desenvolvimento web e DevOps. Nos últimos anos, colaborei com várias empresas, levando à criação bem-sucedida de 7 aplicações operacionais.', backgroundOutro: 'Minha expertise se estende a vários RDBMS como MySQL, e tenho experiência prática com ferramentas DevOps incluindo Swarm e Kubernetes.', resumeText: 'Quer uma cópia do meu currículo? Baixe aqui:', resumeDownload: 'Baixar Currículo', skillFrontend: 'Frontend', skillBackend: 'Backend', skillAi: 'IA & GenAI', skillDevops: 'DevOps', skillMethodologies: 'Metodologias', skillArchitecture: 'Arquitetura', skillTools: 'Ferramentas', imgAlt: 'Djamel Bougouffa trabalhando em sua mesa com vários monitores mostrando código', seeAllExperiences: 'See all my experiences' },
  ja: { title: '私について', tagline: 'フルスタックソフトウェアエンジニアとしての経歴、スキル、専門知識をご覧ください。', metaTitle: '私について | Djamel Bougouffa', metaDescription: 'TypeScript、React、Node.js、DevOpsを専門とするフルスタックソフトウェアエンジニア。', sectionBackground: '経歴', sectionEducation: '学歴', sectionSkills: 'スキル', sectionLanguages: '言語', sectionContact: '連絡先', sectionResume: '履歴書', backgroundIntro: 'こんにちは！私はウェブ開発とDevOpsを専門とする開発者です。過去数年間、複数の企業と協力し、7つの運用アプリケーションを成功裏に作成しました。', backgroundOutro: '私の専門知識はMySQLなどのRDBMSに及び、SwarmやKubernetesなどのDevOpsツールの実践的な経験があります。', resumeText: '履歴書のコピーをご希望ですか？こちらからダウンロードしてください：', resumeDownload: '履歴書をダウンロード', skillFrontend: 'フロントエンド', skillBackend: 'バックエンド', skillAi: 'AI・GenAI', skillDevops: 'DevOps', skillMethodologies: '方法論', skillArchitecture: 'アーキテクチャ', skillTools: 'ツール', imgAlt: 'コードを表示する複数のモニターで作業するDjamel Bougouffa', seeAllExperiences: 'See all my experiences' },
  zh: { title: '关于我', tagline: '了解我作为全栈软件工程师的背景、技能和专业知识。', metaTitle: '关于我 | Djamel Bougouffa', metaDescription: '关于Djamel Bougouffa：专注于TypeScript、React、Node.js和DevOps的全栈软件工程师。', sectionBackground: '背景', sectionEducation: '教育', sectionSkills: '技能', sectionLanguages: '语言', sectionContact: '联系方式', sectionResume: '简历', backgroundIntro: '你好！我是一名专注于Web开发和DevOps的开发者。在过去几年里，我与多家公司合作，成功创建了7个运营应用程序。', backgroundOutro: '我的专业知识涵盖MySQL等各种关系型数据库，并拥有Swarm和Kubernetes等DevOps工具的实践经验。', resumeText: '想要我的简历副本？在这里下载：', resumeDownload: '下载简历', skillFrontend: '前端', skillBackend: '后端', skillAi: 'AI与GenAI', skillDevops: 'DevOps', skillMethodologies: '方法论', skillArchitecture: '架构', skillTools: '工具', imgAlt: 'Djamel Bougouffa在多个显示代码的显示器前工作', seeAllExperiences: 'See all my experiences' },
  ko: { title: '소개', tagline: '풀스택 소프트웨어 엔지니어로서의 배경, 기술 및 전문성을 알아보세요.', metaTitle: '소개 | Djamel Bougouffa', metaDescription: 'Djamel Bougouffa 소개: TypeScript, React, Node.js, DevOps 전문 풀스택 소프트웨어 엔지니어.', sectionBackground: '배경', sectionEducation: '학력', sectionSkills: '기술', sectionLanguages: '언어', sectionContact: '연락처', sectionResume: '이력서', backgroundIntro: '안녕하세요! 저는 웹 개발과 DevOps를 전문으로 하는 개발자입니다. 지난 몇 년간 여러 회사와 협력하여 7개의 운영 애플리케이션을 성공적으로 만들었습니다.', backgroundOutro: '제 전문 지식은 MySQL과 같은 다양한 RDBMS에 걸쳐 있으며, Swarm 및 Kubernetes를 포함한 DevOps 도구에 대한 실무 경험이 있습니다.', resumeText: '이력서 사본을 원하시나요? 여기서 다운로드하세요:', resumeDownload: '이력서 다운로드', skillFrontend: '프론트엔드', skillBackend: '백엔드', skillAi: 'AI & GenAI', skillDevops: 'DevOps', skillMethodologies: '방법론', skillArchitecture: '아키텍처', skillTools: '도구', imgAlt: '코드를 보여주는 여러 모니터로 작업하는 Djamel Bougouffa', seeAllExperiences: 'See all my experiences' },
  ar: { title: 'من أنا', tagline: 'اكتشف خلفيتي ومهاراتي وخبرتي كمهندس برمجيات فول ستاك.', metaTitle: 'من أنا | Djamel Bougouffa', metaDescription: 'عن Djamel Bougouffa: مهندس برمجيات فول ستاك متخصص في TypeScript وReact وNode.js وDevOps.', sectionBackground: 'الخلفية', sectionEducation: 'التعليم', sectionSkills: 'المهارات', sectionLanguages: 'اللغات', sectionContact: 'التواصل', sectionResume: 'السيرة الذاتية', backgroundIntro: 'مرحباً! أنا مطور متخصص في تطوير الويب وDevOps. على مدار السنوات القليلة الماضية، تعاونت مع شركات متعددة، مما أدى إلى إنشاء 7 تطبيقات تشغيلية ناجحة.', backgroundOutro: 'تمتد خبرتي إلى قواعد البيانات العلائقية المختلفة مثل MySQL، ولدي خبرة عملية مع أدوات DevOps بما في ذلك Swarm وKubernetes.', resumeText: 'هل تريد نسخة من سيرتي الذاتية؟ قم بتنزيلها هنا:', resumeDownload: 'تنزيل السيرة الذاتية', skillFrontend: 'الواجهة الأمامية', skillBackend: 'الواجهة الخلفية', skillAi: 'الذكاء الاصطناعي', skillDevops: 'DevOps', skillMethodologies: 'المنهجيات', skillArchitecture: 'الهندسة المعمارية', skillTools: 'الأدوات', imgAlt: 'Djamel Bougouffa يعمل على مكتبه مع شاشات متعددة تعرض الكود', seeAllExperiences: 'See all my experiences' },
  hi: { title: 'मेरे बारे में', tagline: 'फुल-स्टैक सॉफ्टवेयर इंजीनियर के रूप में मेरी पृष्ठभूमि, कौशल और विशेषज्ञता जानें।', metaTitle: 'मेरे बारे में | Djamel Bougouffa', metaDescription: 'Djamel Bougouffa के बारे में: TypeScript, React, Node.js और DevOps में अनुभव के साथ फुल-स्टैक सॉफ्टवेयर इंजीनियर।', sectionBackground: 'पृष्ठभूमि', sectionEducation: 'शिक्षा', sectionSkills: 'कौशल', sectionLanguages: 'भाषाएं', sectionContact: 'संपर्क', sectionResume: 'रेज़्यूमे', backgroundIntro: 'नमस्ते! मैं वेब डेवलपमेंट और DevOps में विशेषज्ञ एक समर्पित डेवलपर हूं। पिछले कुछ वर्षों में, मैंने कई कंपनियों के साथ सहयोग किया है, जिससे 7 ऑपरेशनल एप्लिकेशन सफलतापूर्वक बनाए गए।', backgroundOutro: 'मेरी विशेषज्ञता MySQL जैसे विभिन्न RDBMS तक फैली है, और मुझे Swarm और Kubernetes सहित DevOps टूल्स का व्यावहारिक अनुभव है।', resumeText: 'मेरे रेज़्यूमे की एक प्रति चाहते हैं? यहाँ डाउनलोड करें:', resumeDownload: 'रेज़्यूमे डाउनलोड करें', skillFrontend: 'फ्रंटएंड', skillBackend: 'बैकएंड', skillAi: 'AI & GenAI', skillDevops: 'DevOps', skillMethodologies: 'कार्यप्रणाली', skillArchitecture: 'आर्किटेक्चर', skillTools: 'टूल्स', imgAlt: 'Djamel Bougouffa कोड दिखाने वाले कई मॉनिटर के साथ अपनी डेस्क पर काम कर रहे हैं', seeAllExperiences: 'See all my experiences' },
  th: { title: 'เกี่ยวกับฉัน', tagline: 'ค้นพบภูมิหลัง ทักษะ และความเชี่ยวชาญของฉันในฐานะวิศวกรซอฟต์แวร์ฟูลสแตก', metaTitle: 'เกี่ยวกับฉัน | Djamel Bougouffa', metaDescription: 'เกี่ยวกับ Djamel Bougouffa: วิศวกรซอฟต์แวร์ฟูลสแตกที่เชี่ยวชาญด้าน TypeScript, React, Node.js และ DevOps', sectionBackground: 'ภูมิหลัง', sectionEducation: 'การศึกษา', sectionSkills: 'ทักษะ', sectionLanguages: 'ภาษา', sectionContact: 'ติดต่อ', sectionResume: 'เรซูเม่', backgroundIntro: 'สวัสดี! ฉันเป็นนักพัฒนาที่เชี่ยวชาญด้านการพัฒนาเว็บและ DevOps ในช่วงไม่กี่ปีที่ผ่านมา ฉันได้ร่วมงานกับหลายบริษัท นำไปสู่การสร้างแอปพลิเคชัน 7 รายการที่ประสบความสำเร็จ', backgroundOutro: 'ความเชี่ยวชาญของฉันครอบคลุม RDBMS ต่างๆ เช่น MySQL และมีประสบการณ์จริงกับเครื่องมือ DevOps รวมถึง Swarm และ Kubernetes', resumeText: 'ต้องการสำเนาเรซูเม่ของฉัน? ดาวน์โหลดได้ที่นี่:', resumeDownload: 'ดาวน์โหลดเรซูเม่', skillFrontend: 'ฟรอนต์เอนด์', skillBackend: 'แบ็คเอนด์', skillAi: 'AI & GenAI', skillDevops: 'DevOps', skillMethodologies: 'วิธีการ', skillArchitecture: 'สถาปัตยกรรม', skillTools: 'เครื่องมือ', imgAlt: 'Djamel Bougouffa ทำงานที่โต๊ะพร้อมจอภาพหลายจอที่แสดงโค้ด', seeAllExperiences: 'See all my experiences' },
  vi: { title: 'Giới thiệu', tagline: 'Khám phá nền tảng, kỹ năng và chuyên môn của tôi với tư cách là Kỹ sư phần mềm Full-Stack.', metaTitle: 'Giới thiệu | Djamel Bougouffa', metaDescription: 'Về Djamel Bougouffa: Kỹ sư phần mềm Full-Stack chuyên về TypeScript, React, Node.js và DevOps.', sectionBackground: 'Nền tảng', sectionEducation: 'Học vấn', sectionSkills: 'Kỹ năng', sectionLanguages: 'Ngôn ngữ', sectionContact: 'Liên hệ', sectionResume: 'CV', backgroundIntro: 'Xin chào! Tôi là một nhà phát triển chuyên về phát triển web và DevOps. Trong vài năm qua, tôi đã hợp tác với nhiều công ty, dẫn đến việc tạo thành công 7 ứng dụng vận hành.', backgroundOutro: 'Chuyên môn của tôi mở rộng sang các RDBMS như MySQL, và tôi có kinh nghiệm thực tế với các công cụ DevOps bao gồm Swarm và Kubernetes.', resumeText: 'Muốn có bản sao CV của tôi? Tải xuống tại đây:', resumeDownload: 'Tải xuống CV', skillFrontend: 'Frontend', skillBackend: 'Backend', skillAi: 'AI & GenAI', skillDevops: 'DevOps', skillMethodologies: 'Phương pháp', skillArchitecture: 'Kiến trúc', skillTools: 'Công cụ', imgAlt: 'Djamel Bougouffa làm việc tại bàn với nhiều màn hình hiển thị code', seeAllExperiences: 'See all my experiences' },
  ms: { title: 'Tentang Saya', tagline: 'Temui latar belakang, kemahiran dan kepakaran saya sebagai Jurutera Perisian Full-Stack.', metaTitle: 'Tentang | Djamel Bougouffa', metaDescription: 'Tentang Djamel Bougouffa: Jurutera Perisian Full-Stack yang pakar dalam TypeScript, React, Node.js dan DevOps.', sectionBackground: 'Latar Belakang', sectionEducation: 'Pendidikan', sectionSkills: 'Kemahiran', sectionLanguages: 'Bahasa', sectionContact: 'Hubungi', sectionResume: 'Resume', backgroundIntro: 'Helo! Saya seorang pembangun yang pakar dalam pembangunan web dan DevOps. Dalam beberapa tahun kebelakangan ini, saya telah bekerjasama dengan beberapa syarikat, menghasilkan 7 aplikasi operasi yang berjaya.', backgroundOutro: 'Kepakaran saya meliputi pelbagai RDBMS seperti MySQL, dan saya mempunyai pengalaman praktikal dengan alat DevOps termasuk Swarm dan Kubernetes.', resumeText: 'Mahu salinan resume saya? Muat turun di sini:', resumeDownload: 'Muat Turun Resume', skillFrontend: 'Frontend', skillBackend: 'Backend', skillAi: 'AI & GenAI', skillDevops: 'DevOps', skillMethodologies: 'Metodologi', skillArchitecture: 'Seni Bina', skillTools: 'Alat', imgAlt: 'Djamel Bougouffa bekerja di mejanya dengan beberapa monitor menunjukkan kod', seeAllExperiences: 'See all my experiences' },
  id: { title: 'Tentang Saya', tagline: 'Temukan latar belakang, keterampilan, dan keahlian saya sebagai Insinyur Perangkat Lunak Full-Stack.', metaTitle: 'Tentang | Djamel Bougouffa', metaDescription: 'Tentang Djamel Bougouffa: Insinyur Perangkat Lunak Full-Stack yang ahli dalam TypeScript, React, Node.js, dan DevOps.', sectionBackground: 'Latar Belakang', sectionEducation: 'Pendidikan', sectionSkills: 'Keterampilan', sectionLanguages: 'Bahasa', sectionContact: 'Kontak', sectionResume: 'Resume', backgroundIntro: 'Halo! Saya adalah pengembang yang berspesialisasi dalam pengembangan web dan DevOps. Selama beberapa tahun terakhir, saya telah berkolaborasi dengan beberapa perusahaan, menghasilkan 7 aplikasi operasional yang berhasil.', backgroundOutro: 'Keahlian saya mencakup berbagai RDBMS seperti MySQL, dan saya memiliki pengalaman langsung dengan alat DevOps termasuk Swarm dan Kubernetes.', resumeText: 'Ingin salinan resume saya? Unduh di sini:', resumeDownload: 'Unduh Resume', skillFrontend: 'Frontend', skillBackend: 'Backend', skillAi: 'AI & GenAI', skillDevops: 'DevOps', skillMethodologies: 'Metodologi', skillArchitecture: 'Arsitektur', skillTools: 'Alat', imgAlt: 'Djamel Bougouffa bekerja di mejanya dengan beberapa monitor menampilkan kode', seeAllExperiences: 'See all my experiences' },
  tl: { title: 'Tungkol sa Akin', tagline: 'Tuklasin ang aking background, kasanayan, at kadalubhasaan bilang Full-Stack Software Engineer.', metaTitle: 'Tungkol | Djamel Bougouffa', metaDescription: 'Tungkol kay Djamel Bougouffa: Full-Stack Software Engineer na espesyalista sa TypeScript, React, Node.js, at DevOps.', sectionBackground: 'Background', sectionEducation: 'Edukasyon', sectionSkills: 'Kasanayan', sectionLanguages: 'Wika', sectionContact: 'Makipag-ugnayan', sectionResume: 'Resume', backgroundIntro: 'Kumusta! Ako ay isang dedikadong developer na espesyalista sa web development at DevOps. Sa nakalipas na ilang taon, nakipagtulungan ako sa maraming kumpanya, na humantong sa matagumpay na paglikha ng 7 operational na aplikasyon.', backgroundOutro: "Ang aking kadalubhasaan ay umaabot sa iba't ibang RDBMS tulad ng MySQL, at mayroon akong praktikal na karanasan sa mga DevOps tool kabilang ang Swarm at Kubernetes.", resumeText: 'Gusto ng kopya ng aking resume? I-download dito:', resumeDownload: 'I-download ang Resume', skillFrontend: 'Frontend', skillBackend: 'Backend', skillAi: 'AI & GenAI', skillDevops: 'DevOps', skillMethodologies: 'Metodolohiya', skillArchitecture: 'Arkitektura', skillTools: 'Mga Tool', imgAlt: 'Si Djamel Bougouffa na nagtatrabaho sa kanyang mesa na may maraming monitor na nagpapakita ng code', seeAllExperiences: 'See all my experiences' },
};

export const contact = {
  email: 'dbougouffa@gmail.com',
  phone: '+33621562848',
  linkedin: 'https://www.linkedin.com/in/djamel-bougouffa',
  github: 'https://github.com/Strawbang',
  portfolio: 'https://djamel-bougouffa.com',
};

export const contactLabels: Record<string, {
  metaTitle: string; metaDescription: string; heroTitle: string; heroTagline: string;
  labelName: string; labelEmail: string; labelSubject: string; labelMessage: string;
  placeholderName: string; placeholderEmail: string; placeholderSubject: string; placeholderMessage: string;
  botField: string; sendButton: string; availabilityTitle: string; availabilityText: string;
  contactInfoLabel: string; successTitle: string; successText: string; backHome: string;
}> = {
  en: {
    metaTitle: 'Contact | Djamel Bougouffa', metaDescription: 'Get in touch with Djamel Bougouffa, software engineer based in France.',
    heroTitle: 'Get in touch', heroTagline: 'Have a project, an opportunity, or just want to talk tech? I\'d love to hear from you.',
    labelName: 'Name', labelEmail: 'Email', labelSubject: 'Subject', labelMessage: 'Message',
    placeholderName: 'John Doe', placeholderEmail: 'john@example.com', placeholderSubject: 'Job opportunity, project, question…', placeholderMessage: 'Tell me what\'s on your mind…',
    botField: 'Don\'t fill this out if you\'re human:', sendButton: 'Send message',
    availabilityTitle: 'Availability', availabilityText: 'Open to remote roles with French and international teams.',
    contactInfoLabel: 'Contact information', successTitle: 'Message sent!', successText: 'Thanks for reaching out. I\'ll get back to you as soon as possible, usually within a day or two.', backHome: '← Back to home',
  },
  ja: {
    metaTitle: 'お問い合わせ | Djamel Bougouffa', metaDescription: 'Djamel Bougouffaへのお問い合わせ, パリを拠点とするフルスタックソフトウェアエンジニア。',
    heroTitle: 'お問い合わせ', heroTagline: 'プロジェクト、機会、技術について話したいことがあれば、ぜひご連絡ください。',
    labelName: 'お名前', labelEmail: 'メールアドレス', labelSubject: '件名', labelMessage: 'メッセージ',
    placeholderName: '山田太郎', placeholderEmail: 'yamada@example.com', placeholderSubject: '仕事の依頼、プロジェクト、質問…', placeholderMessage: 'メッセージを入力してください…',
    botField: '人間の方はこのフィールドを入力しないでください：', sendButton: 'メッセージを送る',
    availabilityTitle: '応募状況', availabilityText: '新しい機会を歓迎します, フルリモートまたはパリ周辺。',
    contactInfoLabel: '連絡先情報', successTitle: 'メッセージが送信されました！', successText: 'ご連絡いただきありがとうございます。通常1〜2日以内にご返答いたします。', backHome: '← ホームに戻る',
  },
  zh: {
    metaTitle: '联系 | Djamel Bougouffa', metaDescription: '联系Djamel Bougouffa, 总部位于巴黎的全栈软件工程师。',
    heroTitle: '联系我', heroTagline: '有项目、机会，或者只是想聊聊技术？欢迎联系我。',
    labelName: '姓名', labelEmail: '邮箱', labelSubject: '主题', labelMessage: '消息',
    placeholderName: '张三', placeholderEmail: 'zhangsan@example.com', placeholderSubject: '工作机会、项目、问题…', placeholderMessage: '请告诉我您的想法…',
    botField: '如果您是人类，请不要填写此字段：', sendButton: '发送消息',
    availabilityTitle: '工作状态', availabilityText: '欢迎新机会, 全远程或巴黎地区。',
    contactInfoLabel: '联系信息', successTitle: '消息已发送！', successText: '感谢您的联系。我通常会在一两天内回复您。', backHome: '← 返回首页',
  },
  th: {
    metaTitle: 'ติดต่อ | Djamel Bougouffa', metaDescription: 'ติดต่อ Djamel Bougouffa, วิศวกรซอฟต์แวร์ฟูลสแตกที่ตั้งอยู่ในปารีส',
    heroTitle: 'ติดต่อฉัน', heroTagline: 'มีโปรเจกต์ โอกาสงาน หรืออยากพูดคุยเรื่องเทคโนโลยี? ยินดีที่จะได้ยินจากคุณ',
    labelName: 'ชื่อ', labelEmail: 'อีเมล', labelSubject: 'หัวข้อ', labelMessage: 'ข้อความ',
    placeholderName: 'สมชาย ใจดี', placeholderEmail: 'somchai@example.com', placeholderSubject: 'โอกาสงาน, โปรเจกต์, คำถาม…', placeholderMessage: 'บอกฉันว่าคุณต้องการอะไร…',
    botField: 'ถ้าคุณเป็นมนุษย์ อย่ากรอกช่องนี้:', sendButton: 'ส่งข้อความ',
    availabilityTitle: 'ความพร้อม', availabilityText: 'เปิดรับโอกาสใหม่, ทำงานระยะไกลเต็มตัวหรือในเขตปารีส',
    contactInfoLabel: 'ข้อมูลติดต่อ', successTitle: 'ส่งข้อความสำเร็จ!', successText: 'ขอบคุณที่ติดต่อมา ฉันจะตอบกลับโดยเร็วที่สุด ปกติภายในหนึ่งถึงสองวัน', backHome: '← กลับหน้าหลัก',
  },
  vi: {
    metaTitle: 'Liên hệ | Djamel Bougouffa', metaDescription: 'Liên hệ với Djamel Bougouffa, Kỹ sư phần mềm Full-Stack có trụ sở tại Paris.',
    heroTitle: 'Liên hệ', heroTagline: 'Có dự án, cơ hội, hay chỉ muốn trò chuyện về công nghệ? Tôi rất vui khi được nghe từ bạn.',
    labelName: 'Họ tên', labelEmail: 'Email', labelSubject: 'Chủ đề', labelMessage: 'Tin nhắn',
    placeholderName: 'Nguyễn Văn A', placeholderEmail: 'nguyenvana@example.com', placeholderSubject: 'Cơ hội việc làm, dự án, câu hỏi…', placeholderMessage: 'Hãy cho tôi biết bạn đang nghĩ gì…',
    botField: 'Nếu bạn là người, đừng điền vào đây:', sendButton: 'Gửi tin nhắn',
    availabilityTitle: 'Tình trạng', availabilityText: 'Mở cửa đón cơ hội mới, làm việc từ xa toàn thời gian hoặc khu vực Paris.',
    contactInfoLabel: 'Thông tin liên hệ', successTitle: 'Tin nhắn đã được gửi!', successText: 'Cảm ơn bạn đã liên hệ. Tôi sẽ phản hồi sớm nhất có thể, thường trong một đến hai ngày.', backHome: '← Quay về trang chủ',
  },
  ms: {
    metaTitle: 'Hubungi | Djamel Bougouffa', metaDescription: 'Hubungi Djamel Bougouffa, Jurutera Perisian Full-Stack berpusat di Paris.',
    heroTitle: 'Hubungi Saya', heroTagline: 'Ada projek, peluang, atau sekadar ingin berbincang tentang teknologi? Saya ingin mendengar daripada anda.',
    labelName: 'Nama', labelEmail: 'E-mel', labelSubject: 'Tajuk', labelMessage: 'Mesej',
    placeholderName: 'Ahmad bin Ali', placeholderEmail: 'ahmad@example.com', placeholderSubject: 'Peluang kerja, projek, soalan…', placeholderMessage: 'Beritahu saya apa yang ada di fikiran anda…',
    botField: 'Jika anda manusia, jangan isi medan ini:', sendButton: 'Hantar Mesej',
    availabilityTitle: 'Ketersediaan', availabilityText: 'Terbuka kepada peluang baru, sepenuhnya jauh atau kawasan Paris.',
    contactInfoLabel: 'Maklumat Hubungan', successTitle: 'Mesej telah dihantar!', successText: 'Terima kasih kerana menghubungi. Saya akan membalas secepat mungkin, biasanya dalam satu atau dua hari.', backHome: '← Kembali ke laman utama',
  },
  ko: {
    metaTitle: '연락하기 | Djamel Bougouffa', metaDescription: 'Djamel Bougouffa에게 연락하기, 파리 기반 풀스택 소프트웨어 엔지니어.',
    heroTitle: '연락하기', heroTagline: '프로젝트, 기회, 또는 기술에 대한 이야기를 나누고 싶으시다면 언제든지 연락하세요.',
    labelName: '이름', labelEmail: '이메일', labelSubject: '제목', labelMessage: '메시지',
    placeholderName: '홍길동', placeholderEmail: 'hong@example.com', placeholderSubject: '취업 기회, 프로젝트, 질문…', placeholderMessage: '무슨 생각을 하고 계신지 알려주세요…',
    botField: '사람이라면 이 필드를 채우지 마세요:', sendButton: '메시지 보내기',
    availabilityTitle: '채용 상태', availabilityText: '새로운 기회에 열려 있습니다, 완전 원격 또는 파리 지역.',
    contactInfoLabel: '연락처 정보', successTitle: '메시지가 전송되었습니다!', successText: '연락해 주셔서 감사합니다. 보통 하루 이틀 내에 답변 드리겠습니다.', backHome: '← 홈으로 돌아가기',
  },
  id: {
    metaTitle: 'Kontak | Djamel Bougouffa', metaDescription: 'Hubungi Djamel Bougouffa, Insinyur Perangkat Lunak Full-Stack yang berbasis di Paris.',
    heroTitle: 'Hubungi Saya', heroTagline: 'Ada proyek, peluang, atau hanya ingin berbicara tentang teknologi? Saya ingin mendengar dari Anda.',
    labelName: 'Nama', labelEmail: 'Email', labelSubject: 'Subjek', labelMessage: 'Pesan',
    placeholderName: 'Budi Santoso', placeholderEmail: 'budi@example.com', placeholderSubject: 'Peluang kerja, proyek, pertanyaan…', placeholderMessage: 'Ceritakan apa yang ada di pikiran Anda…',
    botField: 'Jika Anda manusia, jangan isi kolom ini:', sendButton: 'Kirim Pesan',
    availabilityTitle: 'Ketersediaan', availabilityText: 'Terbuka untuk peluang baru, sepenuhnya jarak jauh atau area Paris.',
    contactInfoLabel: 'Informasi Kontak', successTitle: 'Pesan terkirim!', successText: 'Terima kasih telah menghubungi. Saya akan membalas sesegera mungkin, biasanya dalam satu atau dua hari.', backHome: '← Kembali ke beranda',
  },
  tl: {
    metaTitle: 'Makipag-ugnayan | Djamel Bougouffa', metaDescription: 'Makipag-ugnayan kay Djamel Bougouffa, Full-Stack Software Engineer na nakabase sa Paris.',
    heroTitle: 'Makipag-ugnayan', heroTagline: 'May proyekto, pagkakataon, o gustong pag-usapan ang teknolohiya? Ikalulugod kong marinig mula sa inyo.',
    labelName: 'Pangalan', labelEmail: 'Email', labelSubject: 'Paksa', labelMessage: 'Mensahe',
    placeholderName: 'Juan dela Cruz', placeholderEmail: 'juan@example.com', placeholderSubject: 'Trabaho, proyekto, tanong…', placeholderMessage: 'Sabihin sa akin ang iyong nasa isip…',
    botField: 'Kung tao ka, huwag punan ang field na ito:', sendButton: 'Magpadala ng Mensahe',
    availabilityTitle: 'Availability', availabilityText: 'Bukas sa mga bagong pagkakataon, ganap na remote o sa lugar ng Paris.',
    contactInfoLabel: 'Impormasyon ng Pakikipag-ugnayan', successTitle: 'Naipadala na ang mensahe!', successText: 'Salamat sa pakikipag-ugnayan. Babalik ako sa inyo sa lalong madaling panahon, karaniwang sa loob ng isa o dalawang araw.', backHome: '← Bumalik sa tahanan',
  },
  ar: {
    metaTitle: 'تواصل | Djamel Bougouffa', metaDescription: 'تواصل مع Djamel Bougouffa, مهندس برمجيات فول ستاك مقيم في باريس.',
    heroTitle: 'تواصل معي', heroTagline: 'لديك مشروع، فرصة عمل، أو تريد فقط التحدث عن التقنية؟ يسعدني سماعك.',
    labelName: 'الاسم', labelEmail: 'البريد الإلكتروني', labelSubject: 'الموضوع', labelMessage: 'الرسالة',
    placeholderName: 'محمد أحمد', placeholderEmail: 'mohammed@example.com', placeholderSubject: 'فرصة عمل، مشروع، سؤال…', placeholderMessage: 'أخبرني ما الذي يدور في ذهنك…',
    botField: 'إذا كنت إنساناً، لا تملأ هذا الحقل:', sendButton: 'إرسال الرسالة',
    availabilityTitle: 'مدى التوفر', availabilityText: 'منفتح على فرص جديدة, عن بُعد بالكامل أو منطقة باريس.',
    contactInfoLabel: 'معلومات الاتصال', successTitle: 'تم إرسال الرسالة!', successText: 'شكراً للتواصل معنا. سأرد عليك في أقرب وقت ممكن، عادةً في غضون يوم أو يومين.', backHome: '← العودة إلى الرئيسية',
  },
  hi: {
    metaTitle: 'संपर्क | Djamel Bougouffa', metaDescription: 'Djamel Bougouffa से संपर्क करें, पेरिस स्थित फुल-स्टैक सॉफ्टवेयर इंजीनियर।',
    heroTitle: 'संपर्क करें', heroTagline: 'कोई प्रोजेक्ट, अवसर, या बस तकनीक के बारे में बात करना चाहते हैं? मुझे आपसे सुनकर खुशी होगी।',
    labelName: 'नाम', labelEmail: 'ईमेल', labelSubject: 'विषय', labelMessage: 'संदेश',
    placeholderName: 'राज शर्मा', placeholderEmail: 'raj@example.com', placeholderSubject: 'नौकरी का अवसर, प्रोजेक्ट, सवाल…', placeholderMessage: 'मुझे बताएं आपके मन में क्या है…',
    botField: 'यदि आप इंसान हैं तो यह फ़ील्ड न भरें:', sendButton: 'संदेश भेजें',
    availabilityTitle: 'उपलब्धता', availabilityText: 'नए अवसरों के लिए तैयार, पूर्ण रिमोट या पेरिस क्षेत्र।',
    contactInfoLabel: 'संपर्क जानकारी', successTitle: 'संदेश भेजा गया!', successText: 'संपर्क करने के लिए धन्यवाद। मैं जल्द से जल्द जवाब दूंगा, आमतौर पर एक-दो दिनों में।', backHome: '← होम पर वापस जाएं',
  },
  de: {
    metaTitle: 'Kontakt | Djamel Bougouffa', metaDescription: 'Nehmen Sie Kontakt mit Djamel Bougouffa auf, Full-Stack Softwareingenieur mit Sitz in Paris.',
    heroTitle: 'Kontakt aufnehmen', heroTagline: 'Haben Sie ein Projekt, eine Gelegenheit, oder möchten Sie einfach über Technologie sprechen? Ich freue mich von Ihnen zu hören.',
    labelName: 'Name', labelEmail: 'E-Mail', labelSubject: 'Betreff', labelMessage: 'Nachricht',
    placeholderName: 'Max Mustermann', placeholderEmail: 'max@example.com', placeholderSubject: 'Jobangebot, Projekt, Frage…', placeholderMessage: 'Erzählen Sie mir, was Sie bewegt…',
    botField: 'Wenn Sie ein Mensch sind, füllen Sie dieses Feld nicht aus:', sendButton: 'Nachricht senden',
    availabilityTitle: 'Verfügbarkeit', availabilityText: 'Offen für neue Möglichkeiten, vollständig remote oder im Raum Paris.',
    contactInfoLabel: 'Kontaktinformationen', successTitle: 'Nachricht gesendet!', successText: 'Vielen Dank für Ihre Nachricht. Ich melde mich so schnell wie möglich, in der Regel innerhalb von ein bis zwei Tagen.', backHome: '← Zurück zur Startseite',
  },
  es: {
    metaTitle: 'Contacto | Djamel Bougouffa', metaDescription: 'Contacta con Djamel Bougouffa, Ingeniero de Software Full-Stack con sede en París.',
    heroTitle: 'Contactar', heroTagline: '¿Tienes un proyecto, una oportunidad, o simplemente quieres hablar de tecnología? Me encantaría saber de ti.',
    labelName: 'Nombre', labelEmail: 'Correo electrónico', labelSubject: 'Asunto', labelMessage: 'Mensaje',
    placeholderName: 'Juan García', placeholderEmail: 'juan@example.com', placeholderSubject: 'Oportunidad laboral, proyecto, pregunta…', placeholderMessage: 'Cuéntame qué tienes en mente…',
    botField: 'Si eres humano, no rellenes este campo:', sendButton: 'Enviar mensaje',
    availabilityTitle: 'Disponibilidad', availabilityText: 'Abierto a nuevas oportunidades, totalmente remoto o área de París.',
    contactInfoLabel: 'Información de contacto', successTitle: '¡Mensaje enviado!', successText: 'Gracias por ponerte en contacto. Te responderé lo antes posible, normalmente en uno o dos días.', backHome: '← Volver al inicio',
  },
  pt: {
    metaTitle: 'Contato | Djamel Bougouffa', metaDescription: 'Entre em contato com Djamel Bougouffa, Engenheiro de Software Full-Stack sediado em Paris.',
    heroTitle: 'Entre em Contato', heroTagline: 'Tem um projeto, uma oportunidade, ou quer simplesmente falar sobre tecnologia? Ficarei feliz em ouvir de você.',
    labelName: 'Nome', labelEmail: 'E-mail', labelSubject: 'Assunto', labelMessage: 'Mensagem',
    placeholderName: 'João Silva', placeholderEmail: 'joao@example.com', placeholderSubject: 'Oportunidade de emprego, projeto, pergunta…', placeholderMessage: 'Conte-me o que está na sua mente…',
    botField: 'Se você é humano, não preencha este campo:', sendButton: 'Enviar mensagem',
    availabilityTitle: 'Disponibilidade', availabilityText: 'Aberto a novas oportunidades, totalmente remoto ou área de Paris.',
    contactInfoLabel: 'Informações de Contato', successTitle: 'Mensagem enviada!', successText: 'Obrigado por entrar em contato. Responderei o mais rápido possível, geralmente em um ou dois dias.', backHome: '← Voltar ao início',
  },
};

export const resumeFiles = {
  en: '/assets/Resume_Djamel_Bougouffa_Full_Stack_Software_Engineer.pdf',
  fr: '/assets/CV_Djamel_Bougouffa_Ingenieur_Logiciel_Full_Stack.pdf',
};
