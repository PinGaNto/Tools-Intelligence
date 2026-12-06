const TOOLS = [
  {
    "name": "GWI",
    "category": "Audience",
    "owner": "Strategy",
    "status": "Active"
  },
  {
    "name": "Tubular",
    "category": "Social Intelligence",
    "owner": "Analytics",
    "status": "Active"
  },
  {
    "name": "Statista",
    "category": "Market Intelligence",
    "owner": "Strategy",
    "status": "Active"
  },
  {
    "name": "Brandwatch",
    "category": "Social Listening",
    "owner": "Analytics",
    "status": "Active"
  },
  {
    "name": "Meltwater",
    "category": "Social Listening",
    "owner": "Analytics",
    "status": "Active"
  },
  {
    "name": "CreatorIQ",
    "category": "Creator",
    "owner": "Influencer",
    "status": "Active"
  },
  {
    "name": "ListenFirst",
    "category": "Social Intelligence",
    "owner": "Analytics",
    "status": "Active"
  },
  {
    "name": "Semrush",
    "category": "SEO / Search",
    "owner": "Strategy",
    "status": "Active"
  },
  {
    "name": "Mintel",
    "category": "Market Intelligence",
    "owner": "Strategy",
    "status": "Active"
  },
  {
    "name": "Julius",
    "category": "Creator",
    "owner": "Influencer",
    "status": "Active"
  },
  {
    "name": "Siftsy",
    "category": "Social Intelligence",
    "owner": "Analytics",
    "status": "Active"
  },
  {
    "name": "ChatGPT",
    "category": "AI",
    "owner": "Cross-functional",
    "status": "Active"
  },
  {
    "name": "Slack",
    "category": "Collaboration",
    "owner": "Cross-functional",
    "status": "Active"
  },
  {
    "name": "VwD",
    "category": "Media Intelligence",
    "owner": "Media",
    "status": "Active"
  },
  {
    "name": "Sprinklr",
    "category": "Social Management",
    "owner": "Social",
    "status": "Active"
  }
];

const UPDATES = [
  {
    "id": 2,
    "date": "2026-03-19",
    "tool": "Brandwatch",
    "category": "Social Listening",
    "title": "Iris Conversation Insights in Listen",
    "summary": "Brandwatch documented Iris Conversation Insights for Listen, using AI to summarize the main themes in mentions.",
    "impact": "Directly relevant to AI-assisted social listening analysis and could overlap with internal mention categorization workflows.",
    "overlap": [
      "Social listening",
      "AI text analysis"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://social-media-management-help.brandwatch.com/en/articles/12767980-using-iris-conversation-insights-in-listen",
    "sourceType": "Official product documentation",
    "reliability": "Reliable"
  },
  {
    "id": 3,
    "date": "2026-05-05",
    "tool": "Meltwater",
    "category": "Social Listening",
    "title": "2026 Mid-Year Product Release",
    "summary": "Meltwater announced its 2026 Mid-Year Product Release, spanning media, social and AI signals.",
    "impact": "Relevant to existing monitoring and reporting workflows, especially where social and AI signals converge.",
    "overlap": [
      "Social listening",
      "Reporting automation",
      "AI insights"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.meltwater.com/en/product-updates-mid-year-2026",
    "sourceType": "Official product release",
    "reliability": "Reliable"
  },
  {
    "id": 4,
    "date": "2026-08-11",
    "tool": "CreatorIQ",
    "category": "Creator",
    "title": "State of Creators 2026: the authenticity gap",
    "summary": "CreatorIQ released its 2026 State of Creators study, based on more than 5,000 creators across 100 regions.",
    "impact": "Relevant to creator strategy, creator economics, authenticity and how brands evaluate creator partnerships.",
    "overlap": [
      "Creator measurement",
      "Creator strategy",
      "Influencer marketing"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.creatoriq.com/press/releases/creatoriq-state-of-creators-report-2026",
    "sourceType": "Official press release",
    "reliability": "Reliable"
  },
  {
    "id": 5,
    "date": "2026-09-10",
    "tool": "ChatGPT",
    "category": "AI",
    "title": "Data agent in ChatGPT Work",
    "summary": "OpenAI introduced a Data agent in ChatGPT Work that connects company data, investigates changes and builds interactive dashboards from natural-language requests.",
    "impact": "High strategic relevance because it directly overlaps with analytics, research and reporting workflows.",
    "overlap": [
      "Research",
      "Analysis",
      "Automation",
      "Dashboards"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://openai.com/index/put-data-to-work/",
    "sourceType": "Official product announcement",
    "reliability": "Reliable"
  },
  {
    "id": 6,
    "date": "2026-06-26",
    "tool": "Semrush",
    "category": "SEO / Search",
    "title": "Expanded 2026 AI Visibility Index",
    "summary": "Semrush released an expanded 2026 AI Visibility Index analyzing 126 million U.S. AI search prompts.",
    "impact": "Relevant to emerging AI-search visibility measurement and brand discovery questions.",
    "overlap": [
      "Search intelligence",
      "AI visibility"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.semrush.com/news/463141-semrush-releases-expanded-2026-ai-visibility-index-analyzing-126-million-ai-search-prompts/",
    "sourceType": "Official newsroom release",
    "reliability": "Reliable"
  },
  {
    "id": 8,
    "date": "2026-09-02",
    "tool": "Sprinklr",
    "category": "Social Management",
    "title": "Q2 FY2027 results and AI innovation update",
    "summary": "Sprinklr’s September 2 announcement reported Q2 FY2027 results and highlighted continued AI innovation and enterprise adoption.",
    "impact": "Useful competitive intelligence for a platform spanning social management, insights and AI-enabled customer experience workflows.",
    "overlap": [
      "Social management",
      "AI",
      "Enterprise platforms"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.sprinklr.com/newsroom/sprinklr-announces-second-quarter-fiscal-2027-results/",
    "sourceType": "Official press release",
    "reliability": "Reliable"
  },
  {
    "id": 9,
    "date": "2026-09-03",
    "tool": "ChatGPT",
    "category": "AI",
    "title": "GPT-6 Astra launches in ChatGPT",
    "summary": "OpenAI’s official release notes confirm GPT-6 Astra launched September 3, 2026 with improvements in coding, research, computer use and complex multi-step work; the GPT-Live-1 voice model gained GPT-6 Astra support on September 9.",
    "impact": "A general-capability jump like this raises the bar for what point-solution AI features need to offer versus general-purpose ChatGPT usage across research and coding tasks.",
    "overlap": [
      "AI reasoning",
      "Coding",
      "Research automation"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official release notes",
    "reliability": "Reliable"
  },
  {
    "id": 10,
    "date": "2026-09-17",
    "tool": "CreatorIQ",
    "category": "Creator",
    "title": "CreatorIQ Connect 2026 announced for October 13 in LA",
    "summary": "CreatorIQ announced its fourth annual Connect conference for October 13, 2026 in Los Angeles, with YouTube returning as presenting sponsor and 1,000+ marketing leaders expected to attend.",
    "impact": "Signals continued investment in creator-marketing thought leadership; the event is a likely venue for new CreatorIQ product or partnership announcements worth watching.",
    "overlap": [
      "Creator strategy",
      "Influencer marketing",
      "Industry events"
    ],
    "confidence": "Medium",
    "priority": "Low",
    "source": "https://finance.yahoo.com/media-advertising/articles/creatoriq-connect-returns-october-13-130000523.html",
    "sourceType": "Press release (wire syndication)",
    "reliability": "Reliable"
  },
  {
    "id": 12,
    "tool": "Statista",
    "category": "Market Intelligence",
    "date": "2026-09-21",
    "title": "Statista Combines Product and Technology Divisions: Shriram Ganesh Appointed to Lead the Integrated Organization",
    "summary": "Statista announced the merger of its Product and Technology divisions under the leadership of Shriram Ganesh, creating an integrated organization to oversee both areas.",
    "impact": "This structural change could accelerate product development and improve the rollout of new features for Statista users.",
    "overlap": [
      "Product Development",
      "Technology Integration"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.statista.com/press/",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 13,
    "tool": "Statista",
    "category": "Market Intelligence",
    "date": "2026-08-12",
    "title": "Statista Reports Cybersecurity Incident: Internal Analytics Tool on Service Usage Affected",
    "summary": "Statista disclosed a cybersecurity incident that impacted its internal analytics tool used for monitoring service usage.",
    "impact": "The incident may affect data reliability and raises security considerations for teams relying on Statista's analytics.",
    "overlap": [
      "Security",
      "Analytics Tool",
      "Data Integrity"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.statista.com/press/",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 14,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-04-28",
    "title": "Semrush Launches Official Connector for Claude",
    "summary": "Semrush released a native integration with Claude, enabling users to access Semrush search and market intelligence directly within Claude to automate marketing workflows.",
    "impact": "Marketing teams can leverage AI conversation platforms for real‑time insights, speeding up campaign planning and execution.",
    "overlap": [
      "AI Integration",
      "Marketing Intelligence",
      "Automation"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.semrush.com/news/",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 15,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-08-26",
    "title": "Semrush Introduces Crazy Egg to its App Center",
    "summary": "Semrush added Crazy Egg, a website analytics platform, to its App Center, providing marketers with in‑depth visitor behavior insights for website optimization.",
    "impact": "The integration gives users deeper visitor analytics without leaving Semrush, enhancing conversion‑rate optimization efforts.",
    "overlap": [
      "Website Analytics",
      "App Center",
      "Visitor Insights"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.semrush.com/news/",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 16,
    "tool": "Instacart",
    "category": "E-commerce",
    "date": "2026-09-22",
    "title": "Instacart announces upcoming integration with Muse",
    "summary": "Instacart posted that it will soon be available on Muse, letting users connect Instacart, say a phrase like “Taco Tuesday,” and automatically generate a grocery cart for checkout and delivery.",
    "impact": "The Muse integration creates a new voice‑assistant channel for Instacart, expanding its reach and giving marketers a fresh point of engagement for grocery promotions.",
    "overlap": [
      "E-commerce",
      "Voice Assistant",
      "Integration"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://x.com/Instacart/status/2102516620602363979",
    "sourceType": "Team inbox submission",
    "reliability": "Flagged",
    "reliabilityNote": "Submitted via the tools inbox by Fitz (team). Verify against the source link before treating as confirmed.",
    "submitted": {
      "isTeam": true,
      "firstName": "Fitz"
    }
  },
  {
    "id": 20,
    "tool": "Statista",
    "category": "Market Intelligence",
    "date": "2026-07-01",
    "title": "Statista Appoints Na'ama Sheba as Vice President Global Marketing",
    "summary": "Statista announced the appointment of Na'ama Sheba as Vice President of Global Marketing to reshape its global marketing strategy.",
    "impact": "The new VP may drive changes in Statista's marketing analytics and product positioning, which could affect media and marketing analytics teams.",
    "overlap": [
      "Leadership",
      "Marketing",
      "Strategy"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.statista.com/press/",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 21,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-07-07",
    "title": "Semrush Releases Expanded 2026 AI Visibility Index",
    "summary": "Semrush published an expanded AI Visibility Index for 2026, analyzing 126 million AI search prompts to deliver deeper insights into AI‑driven search behavior.",
    "impact": "Gives media and marketing analytics teams richer data on AI search trends, enabling more informed strategy adjustments for AI‑powered traffic.",
    "overlap": [
      "AI Visibility",
      "Search Insights",
      "Data Analysis"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.semrush.com/news/",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 22,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-09-25",
    "title": "Security history in ChatGPT",
    "summary": "Introduces a Security history view that lets users review recent sign‑ins, sign‑outs, MFA changes, passkeys and other security settings with time, location and device details.",
    "impact": "Provides a built‑in audit trail that helps media and marketing teams quickly detect unauthorized access and maintain account security.",
    "overlap": [
      "Security",
      "Account Management",
      "Audit"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 23,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-09-23",
    "title": "Plugins available in Voice conversations",
    "summary": "Live now supports plugins on web, iOS and Android, allowing users to invoke plugins and connected apps during a Voice call and continue unfinished tasks in text.",
    "impact": "Enables marketers to execute workflow‑driven tasks (e.g., creating docs or pulling data) hands‑free, speeding up content production and research.",
    "overlap": [
      "Voice",
      "Plugins",
      "Productivity"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 27,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-02",
    "title": "Finances expands to Free and Go users",
    "summary": "Finances in ChatGPT is being rolled out to Free and Go plan users in the U.S. on web, iOS, and Android, letting them securely connect financial accounts to get budgeting, spending, and investment insights.",
    "impact": "Broadens access to financial data insights, giving marketers more user‑level financial signals to analyze.",
    "overlap": [
      "Finances",
      "Account integration",
      "Personalization"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 28,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-01",
    "title": "New shopping experiences with virtual try‑on and document scanning",
    "summary": "ChatGPT adds a “Try on” button for clothing and accessories that generates virtual try‑ons from user selfies, saves reference photos, and introduces a camera scan feature that captures multiple pages into a single PDF for easy upload, currently on iOS.",
    "impact": "Creates new e‑commerce interaction data and visual content that marketers can use to gauge consumer preferences and purchase intent.",
    "overlap": [
      "Shopping",
      "Virtual try‑on",
      "Document scanning"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 29,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-09-29",
    "title": "Introduction of Pro 500 plan with Astra Ultrafast and new developer tools",
    "summary": "OpenAI launches a $500/month Pro 500 plan that includes Astra Ultrafast model access in ChatGPT Work and Codex, adds Codex Cloud for persistent coding environments, and introduces collaborative Pages and editable Sites, while rolling out GPT‑6.1 Sol across plans.",
    "impact": "Provides higher‑performance AI and collaborative development capabilities that can boost content creation volume and speed, affecting media production and analytics workflows.",
    "overlap": [
      "Pro plan",
      "Astra Ultrafast",
      "Codex Cloud"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 30,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-09-29",
    "title": "Codex Cloud launches for coding tasks",
    "summary": "Codex Cloud lets users start and continue coding tasks from desktop, web, or mobile using reusable environments with project repositories, tools, and dependencies, providing isolated workspaces that persist while the computer sleeps.",
    "impact": "Enables faster, more reliable code generation and debugging, helping marketing teams automate custom analytics scripts and integrations.",
    "overlap": [
      "coding",
      "cloud",
      "automation"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 31,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-09-29",
    "title": "Pages feature for collaborative document creation",
    "summary": "Pages lets users turn a conversation into a Page, start from a template, or write directly in Space, with editing, chart creation, interactive content, and multi‑user collaboration while preserving privacy of private chats.",
    "impact": "Provides a shared workspace for marketing analysts to co‑author reports, dashboards, and campaign briefs within ChatGPT.",
    "overlap": [
      "collaboration",
      "content",
      "document"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 32,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-09-29",
    "title": "Site editing and scheduling capabilities added",
    "summary": "Site owners and editors on Plus and Pro can edit published Sites from a desktop browser within ChatGPT, review changes, publish updates, and create recurring cloud schedules via Automations.",
    "impact": "Allows marketing teams to quickly update web‑based campaign pages and schedule releases directly from ChatGPT, streamlining content rollout.",
    "overlap": [
      "website",
      "automation",
      "content"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 33,
    "tool": "GWI",
    "category": "Audience",
    "date": "2026-09-07",
    "title": "GWI insights, now in Slack",
    "summary": "GWI integrated its Spark MCP‑powered insights into Slack via a Slackbot, allowing users to ask questions and receive GWI‑backed answers directly in Slack conversations.",
    "impact": "Analytics teams can retrieve trusted audience data without leaving Slack, speeding up decision‑making and reducing context‑switching.",
    "overlap": [
      "Slack integration",
      "AI chatbot",
      "Data access"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.globalwebindex.com/en/articles/16845188-release-notes-september-2026",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 34,
    "tool": "GWI",
    "category": "Audience",
    "date": "2026-09-07",
    "title": "Public dashboards are now live",
    "summary": "GWI launched Public dashboards, letting Pro‑plan users generate a shareable public link that provides a live, interactive view of a dashboard to anyone, with automatic expiration after 30 days.",
    "impact": "Marketing teams can share up‑to‑date audience insights with external stakeholders or clients without requiring them to have a GWI account.",
    "overlap": [
      "Dashboard sharing",
      "Public link",
      "Collaboration"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.globalwebindex.com/en/articles/16845188-release-notes-september-2026",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 35,
    "tool": "Mintel",
    "category": "Market Intelligence",
    "date": "2026-03-11",
    "title": "Mintel partners with Dragonfly AI to add predictive attention intelligence and packaging performance scores to GNPD",
    "summary": "Mintel announced a new partnership with Dragonfly AI, integrating predictive attention intelligence directly into the Mintel Global New Products Database (GNPD) and adding a packaging performance score for every product entry.",
    "impact": "Provides media and marketing analytics teams with actionable insights on how packaging influences consumer attention, improving forecasting and product strategy.",
    "overlap": [
      "Predictive analytics",
      "Packaging performance",
      "Product database"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.mintel.com/press-centre/mintel-announces-the-global-launch-of-mintel-futures",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 36,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-09-29",
    "title": "GPT-6.1 Sol rollout in ChatGPT Work and Codex",
    "summary": "GPT-6.1 Sol, an upgraded model that improves on GPT-6 Sol for agentic coding, computer use, and professional work, is being rolled out in ChatGPT Work and Codex, starting with Pro users and expanding to Plus, Business, Enterprise, and Edu plans; Enterprise and Edu workspace owners can enable model access in workspace settings.",
    "impact": "The more powerful model can automate and accelerate complex data analysis, reporting, and workflow automation for media and marketing analytics teams.",
    "overlap": [
      "GPT-6.1 Sol",
      "agentic coding",
      "professional work"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 37,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-09",
    "title": "Composer predictions in Codex (beta)",
    "summary": "A beta feature in the Codex desktop app that suggests your next message based on the current thread, appears after Codex responds, can be accepted with Tab, and does not count toward Codex usage limits while predictions are on.",
    "impact": "Speeds up drafting and iteration of analysis prompts, letting media and marketing analysts generate insights more efficiently.",
    "overlap": [
      "AI assistance",
      "Productivity",
      "Codex"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 38,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-07",
    "title": "GPT-6 with Intelligent UI rollout",
    "summary": "Introduces GPT-6 that can automatically combine text, visuals, and interactive elements (e.g., calculators, bill splitters, games) and stream answers while thinking; rollout starts globally for Plus, Pro, Business, Enterprise (GPT-6 Sol) and expands to Free/Go (GPT-6 Luna) with Intelligent UI available from Instant through Extra High reasoning.",
    "impact": "Provides richer, multimodal analysis tools directly in ChatGPT, enabling marketing teams to visualize data and run calculations without leaving the conversation.",
    "overlap": [
      "Multimodal",
      "Interactive UI",
      "GPT-6"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 39,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-06",
    "title": "Audio uploads and transcription in ChatGPT",
    "summary": "Paid ChatGPT users can now attach supported audio files to a conversation to generate transcripts, summaries, and ask follow‑up questions, turning meetings or lectures into structured notes or email drafts; availability may vary by workspace, region, and client version.",
    "impact": "Eliminates manual transcription of recordings, allowing analysts to quickly extract insights from audio content for faster reporting and decision‑making.",
    "overlap": [
      "Audio transcription",
      "Summarization",
      "Productivity"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 40,
    "tool": "Julius",
    "category": "Creator",
    "date": "2025-07-31",
    "title": "Touch Support added",
    "summary": "The 1.8.0 release adds touch screen support, enabling Julius to be operated via touch input on compatible devices.",
    "impact": "Allows marketing teams to run Julius on tablets or other touch-enabled hardware for on‑site data collection and interactive demos.",
    "overlap": [
      "Touch Input",
      "User Interface"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://github.com/bvschaik/julius/wiki/Julius-release",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 41,
    "tool": "Julius",
    "category": "Creator",
    "date": "2025-07-31",
    "title": "MP3 Support added",
    "summary": "The 1.8.0 release adds MP3 audio support, allowing Julius to play MP3 files.",
    "impact": "Enables marketing analysts to embed or trigger MP3 audio cues within Julius‑based presentations or simulations.",
    "overlap": [
      "Audio",
      "Media Playback"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://github.com/bvschaik/julius/wiki/Julius-release",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 42,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-16",
    "title": "ChatGPT Slides lets you create and collaborate on presentations",
    "summary": "ChatGPT Slides enables users to build slide decks directly in ChatGPT, edit text, images, shapes, and charts, generate custom images, collaborate in real time, and present or export to PowerPoint, PDF, Google Slides, or open in PowerPoint/Keynote via the desktop app. It is rolling out to eligible Pro, Business, and Enterprise users with Space access.",
    "impact": "Marketing and media teams can produce polished presentation decks instantly within ChatGPT, speeding up campaign reporting and stakeholder communication.",
    "overlap": [
      "Presentation creation",
      "Collaboration",
      "Export formats"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 43,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-16",
    "title": "GPT-6 Pro model adds faster responses, better plugins, and parallel agents",
    "summary": "The GPT-6 Pro model in the chat tab now provides faster response times, improved use of plugins and tools, and multiple agents that can work on different parts of a task in parallel, with progress shown in the conversation and the ability to open completed tasks to see each agent's work.",
    "impact": "Analysts can run complex, multi‑step data queries more quickly, leveraging parallel agents to accelerate insight generation.",
    "overlap": [
      "Speed",
      "Plugins",
      "Parallel agents"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 44,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-15",
    "title": "GPT‑Live‑1.1 and new multilingual voices released in ChatGPT Voice",
    "summary": "GPT‑Live‑1.1 and the mini‑model GPT‑Live‑1.1 Quip are now available in ChatGPT Voice, adding more natural accents for French, German, Hindi, Japanese, Korean, Mexican Spanish, and a new English voice named Bubbie, plus additional short phrases that indicate when the model is searching.",
    "impact": "Voice‑based interactions become more natural and accessible for global teams, improving real‑time analytics workflows in multiple languages.",
    "overlap": [
      "Voice",
      "Multilingual",
      "Live model"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 45,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-15",
    "title": "Rosalind Academic Plan opens applications for free Business Standard seats",
    "summary": "The Rosalind Academic Plan now accepts applications from U.S. university labs, offering up to 30 ChatGPT Business Standard seats at no cost for 12 months, with access to GPT‑Rosalind pending trusted‑access approval.",
    "impact": "Academic researchers can leverage advanced ChatGPT capabilities for life‑sciences and media studies without incurring costs, potentially generating new insights for the industry.",
    "overlap": [
      "Academic access",
      "Free seats",
      "GPT‑Rosalind"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 46,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-15",
    "title": "Removal of fixed Site limits for Plus and Pro plans",
    "summary": "The previous fixed limit on the number of Sites a Plus or Pro user can create has been removed; usage and storage limits still apply.",
    "impact": "Teams can create more independent workspaces for separate campaigns or analyses without hitting an arbitrary cap, enhancing scalability.",
    "overlap": [
      "Site limits",
      "Workspace scaling"
    ],
    "confidence": "High",
    "priority": "Low",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 47,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Creator Discovery launches in VwD",
    "summary": "VwD introduced Creator Discovery, a live workflow that lets users run unlimited searches across 2.5M+ creators, build Shortlists of up to 100 creators, and scan selected creators with three depth levels (Lite, Medium, Comprehensive) for brand safety, suitability, and compliance insights.",
    "impact": "This lets media and marketing teams source, evaluate, and vet creators entirely within VwD, speeding up campaign planning and reducing reliance on external tools.",
    "overlap": [
      "creator sourcing",
      "brand safety",
      "content scanning"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 48,
    "tool": "GWI",
    "category": "Audience",
    "date": "2025-09-30",
    "title": "GWI launches Spark API",
    "summary": "GWI introduced the Spark API, enabling developers to integrate real human insight data directly into AI applications.",
    "impact": "Allows marketing analytics teams to enrich AI models with authentic consumer insights, improving decision quality.",
    "overlap": [
      "API",
      "Human Insight",
      "AI Integration"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.gwi.com/press-center",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 49,
    "tool": "GWI",
    "category": "Audience",
    "date": "2025-06-26",
    "title": "GWI joins AgentExchange expansion with MCP servers",
    "summary": "GWI announced participation in expanding AgentExchange by connecting its services to MCP servers, facilitating enterprise AI adoption.",
    "impact": "Provides enterprises a streamlined path to embed GWI insights into AI agents via MCP infrastructure, enhancing analytics workflows.",
    "overlap": [
      "Enterprise AI",
      "AgentExchange",
      "MCP integration"
    ],
    "confidence": "Medium",
    "priority": "Medium",
    "source": "https://www.gwi.com/press-center",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 50,
    "tool": "GWI",
    "category": "Audience",
    "date": "2025-11-03",
    "title": "Claude can now run instant research with GWI",
    "summary": "The Claude AI model now integrates with GWI, allowing it to perform real‑time research using GWI's audience datasets.",
    "impact": "Enables analysts to query GWI data via Claude, accelerating insight generation without manual data extraction.",
    "overlap": [
      "Claude AI",
      "Instant Research",
      "Data Integration"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.gwi.com/press-center",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 51,
    "tool": "GWI",
    "category": "Audience",
    "date": "2025-10-02",
    "title": "GWI partners with Waldo for real‑time dashboards and strategy agents",
    "summary": "GWI teamed up with Waldo to embed human insight into Waldo's real‑time dashboards and strategy agents.",
    "impact": "Gives marketers live access to GWI's consumer insights within Waldo's tools, improving real‑time decision making.",
    "overlap": [
      "Partnership",
      "Real-time Dashboards",
      "Strategy Agents"
    ],
    "confidence": "Medium",
    "priority": "Medium",
    "source": "https://www.gwi.com/press-center",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 52,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-06-03",
    "title": "Enterprise Content Optimization Unifies SEO and AI Search",
    "summary": "Semrush for Enterprise introduced unified content optimization workflows that combine traditional SEO and AI‑driven search, allowing teams to create and manage high‑performing content for both channels.",
    "impact": "Marketing teams can streamline content creation across search and AI, improving visibility and efficiency.",
    "overlap": [
      "Content Optimization",
      "Enterprise SEO",
      "AI Search"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "http://www.semrush.com/news/releases/product-news",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 53,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-05-27",
    "title": "AI Visibility Database Expanded to 32 Countries",
    "summary": "Semrush added 17 new regional markets, growing its AI Visibility Database to cover 32 countries and introduced a native integration that lets users access search and market intelligence directly within Claude.",
    "impact": "Broader geographic coverage and Claude integration enable analysts to conduct AI‑powered market research in more locales without leaving the LLM.",
    "overlap": [
      "AI Visibility",
      "Geographic Coverage",
      "Claude Integration"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "http://www.semrush.com/news/releases/product-news",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 54,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-08-11",
    "title": "Adobe Brand Visibility and AI‑Powered Traffic Insights",
    "summary": "Semrush launched Adobe Brand Visibility, a unified solution for the AI search era, and added AI‑driven Traffic Insights to Traffic Analytics that surface competitor traffic spikes, drops, and underlying drivers.",
    "impact": "Brands can quickly detect and react to competitor traffic changes, enhancing competitive intelligence.",
    "overlap": [
      "Brand Visibility",
      "Traffic Analytics",
      "AI Insights"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "http://www.semrush.com/news/releases/product-news",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 55,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-06-11",
    "title": "MCP Connector for Perplexity",
    "summary": "Semrush released a Model Context Protocol (MCP) connector for Perplexity, allowing Perplexity users to retrieve Semrush search intelligence natively inside the LLM platform.",
    "impact": "Users can enrich Perplexity queries with real‑time SEO data, improving research accuracy.",
    "overlap": [
      "MCP Connector",
      "Perplexity",
      "Search Intelligence"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "http://www.semrush.com/news/releases/product-news",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 56,
    "tool": "Siftsy",
    "category": "Social Intelligence",
    "date": "2026-10-01",
    "title": "Sift Org Planning launches",
    "summary": "Sift Org Planning is now live, allowing users to create scenarios with a drag‑and‑drop sandbox that mimics an organizational chart, enabling the building of custom org structures within the Sift experience.",
    "impact": "Media and marketing teams can model and analyze target audiences by organization hierarchy, improving audience segmentation and campaign planning.",
    "overlap": [
      "Org Planning",
      "Scenario Builder"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.justsift.com/en/articles/4824316-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 57,
    "tool": "Siftsy",
    "category": "Social Intelligence",
    "date": "2026-10-01",
    "title": "Real‑time upload assistance added to Sift data sync",
    "summary": "The data sync process now includes real‑time upload assistance and an improved mapping experience, giving admins more streamlined, guided help when uploading People Data.",
    "impact": "Faster, more accurate data ingestion helps analytics teams keep their audience and employee data up to date for timely insights.",
    "overlap": [
      "Data Sync",
      "Upload Assistance"
    ],
    "confidence": "Medium",
    "priority": "Medium",
    "source": "https://help.justsift.com/en/articles/4824316-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 58,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-20",
    "title": "Locked chats add private, PIN‑protected conversations",
    "summary": "Locked chats let users keep selected conversations hidden from regular chat history, pinned chats, and search, requiring a 4‑digit account PIN or device authentication to open; retention and model‑improvement settings remain unchanged, and the feature is rolling out gradually to Free, Go, Plus, and Pro users across web, iOS, Android, and desktop apps.",
    "impact": "Media and marketing teams can safeguard sensitive campaign discussions or client data while still leveraging ChatGPT, improving confidentiality and compliance for analytics workflows.",
    "overlap": [
      "Privacy",
      "Conversation Management",
      "Security"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 59,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Unlimited creator searches with token purchase",
    "summary": "VwD now lets users run unlimited searches across its 2.5M+ creator database; the first five searches are free and additional searches are available via a qualifying token purchase.",
    "impact": "Teams can explore a much larger pool of creators without hitting search limits, accelerating sourcing workflows.",
    "overlap": [
      "Search",
      "Creator sourcing",
      "Token-based access"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 60,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Exact Only toggle for precise matching",
    "summary": "Creator Discovery includes an \"Exact Only\" option that, when enabled, returns results that match the entered search terms word‑for‑word.",
    "impact": "Provides more precise creator results, reducing time spent filtering irrelevant matches.",
    "overlap": [
      "Exact match",
      "Search filters"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 61,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Preset searches for quick start",
    "summary": "The platform offers preset searches—ready‑made example queries—that instantly populate filters, letting users launch a search without building criteria from scratch.",
    "impact": "Speeds up onboarding and reduces friction for users new to creator sourcing.",
    "overlap": [
      "Preset",
      "Search templates"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 62,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Shortlist capacity of up to 100 creators",
    "summary": "Within Creator Discovery, users can add up to 100 promising creators to a Shortlist before scanning them, functioning like a shopping cart for potential partners.",
    "impact": "Enables batch organization and review of candidate creators, improving workflow efficiency.",
    "overlap": [
      "Shortlist",
      "Batch review"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 63,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Three scan levels (Lite, Medium, Comprehensive)",
    "summary": "Creator Discovery provides three scan depth options: Lite (last 12 months of content), Medium (last 2 years), and Comprehensive (3+ years of public content).",
    "impact": "Gives teams flexibility to balance analysis depth with time and resource constraints when evaluating creators.",
    "overlap": [
      "Scan depth",
      "Content analysis",
      "Creator evaluation"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 64,
    "tool": "GWI",
    "category": "Audience",
    "date": "2026-01-22",
    "title": "GWI launches Agent Spark",
    "summary": "Agent Spark, an AI agent that analyzes 35 billion data signals in seconds, delivers trusted human insights directly into large language models such as Claude and ChatGPT.",
    "impact": "Provides media and marketing analysts with real‑time, AI‑augmented audience insights within their LLM workflows, speeding up research and decision‑making.",
    "overlap": [
      "Agent Spark",
      "LLM integration",
      "AI insights"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.gwi.com/press-releases",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 65,
    "tool": "Brandwatch",
    "category": "Social Listening",
    "date": "2025-10-27",
    "title": "Community is now open for Social Media Management users",
    "summary": "Brandwatch opened its Community to Social Media Management users, allowing them to register with their Brandwatch account to access support, product learning, and exclusive events.",
    "impact": "Provides a centralized place for teams to get help, share best practices, and stay informed, improving efficiency and adoption.",
    "overlap": [
      "Community",
      "User Support",
      "Collaboration"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://social-media-management-help.brandwatch.com/en/articles/17450301-product-updates-october-2025",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 66,
    "tool": "Brandwatch",
    "category": "Social Listening",
    "date": "2025-10-27",
    "title": "Measure adds Facebook Followers metric",
    "summary": "Brandwatch Measure now supports the Facebook Followers metric, replacing the deprecated Fans/Page Likes metrics.",
    "impact": "Gives analysts more accurate follower data for Facebook, aligning with platform terminology and improving reporting.",
    "overlap": [
      "Metrics",
      "Facebook",
      "Measure"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://social-media-management-help.brandwatch.com/en/articles/17450301-product-updates-october-2025",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 67,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-10-01",
    "title": "Expanded Role Permissions for Klear admins",
    "summary": "Klear administrators can now control two additional permissions—Activate Influencers and Manage Ecommerce—alongside existing Send Agreements and Send Payments, allowing granular access assignment per user.",
    "impact": "Provides tighter governance over influencer outreach and ecommerce actions, reducing risk of unauthorized activity.",
    "overlap": [
      "Permissions",
      "Klear",
      "Admin Controls"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 68,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-10-01",
    "title": "Redesigned \"What’s New\" and \"Monitor\" tabs in Meltwater mobile app",
    "summary": "The mobile app’s What’s New and Monitor tabs have been refreshed to show coverage updates, volume changes for pinned searches, enable organization of saved searches and tags, and add sorting, filtering, and fewer taps to open coverage.",
    "impact": "Improves on‑the‑go monitoring efficiency for analysts tracking brand mentions and trends.",
    "overlap": [
      "Mobile App",
      "UI Refresh",
      "Monitoring"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 69,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-10-01",
    "title": "AI‑powered Media List Overview",
    "summary": "Media List Overview now uses AI to automatically summarize each journalist’s beats, locations, tier, and reach, and provides linked journalist insights to help decide list suitability before outreach.",
    "impact": "Speeds up list evaluation and improves targeting accuracy for PR campaigns.",
    "overlap": [
      "AI Summarization",
      "Media List",
      "Journalist Insights"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 70,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-10-01",
    "title": "Track MCP credit usage directly in AI Assistant",
    "summary": "A new credit‑usage tool lets any Meltwater MCP user view credit consumption (by month, tool, user, or conversation) inside the LLM interface without opening Meltwater or needing admin rights.",
    "impact": "Gives teams real‑time visibility into credit spend, helping manage budgets and avoid unexpected overages.",
    "overlap": [
      "Credit Management",
      "AI Assistant",
      "MCP"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 71,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-10-01",
    "title": "AI Brand Visibility template in Analyze",
    "summary": "A ready‑made dashboard powered by GenAI Lens now tracks brand and competitor visibility, mentions, sentiment, and source influence across AI models, plus 13 new GenAI Lens widgets for any Analyze dashboard.",
    "impact": "Enables faster, AI‑enhanced brand health monitoring and comparative analysis for marketing teams.",
    "overlap": [
      "Brand Visibility",
      "GenAI",
      "Dashboard"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 72,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-10-01",
    "title": "Track Instagram Reels views across creator roster",
    "summary": "Shows watch counts for each Instagram Reel for every creator in a Klear roster, using Instagram‑reported data (including paid, organic, and Facebook breakdowns) even for creators without a connected Instagram account.",
    "impact": "Provides comprehensive performance metrics for influencer video content, aiding ROI assessment.",
    "overlap": [
      "Instagram",
      "Reels",
      "Influencer Analytics"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 73,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-10-01",
    "title": "Searchable dashboard widget library in Analyze",
    "summary": "Users can now search more than 200 dashboard widgets using keywords beyond widget titles, and each widget displays a one‑line description of its function before adding it.",
    "impact": "Reduces time spent building dashboards and helps analysts discover relevant visualizations more easily.",
    "overlap": [
      "Dashboard",
      "Widget Search",
      "Analyze"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 74,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-10-01",
    "title": "Personalized pitches and relationship history in Media Relations",
    "summary": "Media Relations now lets users build a single pitch for a list, tailor each message and attachment per journalist, send in bulk, and track journalist relationship activity and history.",
    "impact": "Improves outreach relevance and enables better relationship management for PR teams.",
    "overlap": [
      "Media Relations",
      "Personalization",
      "Relationship Tracking"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 75,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-10-01",
    "title": "MCP Credit Dashboard for account admins",
    "summary": "Account admins can now view a comprehensive MCP Usage page showing credits used/remaining, active users, spend by tool, usage trends, and live updates to manage costs and contract limits.",
    "impact": "Facilitates proactive cost control and adoption tracking across the organization.",
    "overlap": [
      "MCP",
      "Credit Dashboard",
      "Admin Tools"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 76,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-10-01",
    "title": "Meet the new Mira Companion AI assistant",
    "summary": "Mira Companion can understand user context within Meltwater, help build searches, research articles and journalists, explain dashboards and results, take actions without page switches, and remembers chat history and preferences.",
    "impact": "Streamlines workflow by providing an always‑on AI guide, reducing context‑switching for analysts.",
    "overlap": [
      "AI Assistant",
      "Search",
      "Mira Companion"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 77,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-10-01",
    "title": "Share newsletters with AI briefings to Slack, Teams, and more",
    "summary": "Users can share newsletters as links that include AI‑generated briefings summarizing top themes, key storylines, and media coverage, ready to paste into collaboration tools.",
    "impact": "Accelerates internal communication of media insights, keeping teams aligned with minimal manual summarization.",
    "overlap": [
      "Newsletters",
      "AI Briefings",
      "Collaboration"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 78,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-30",
    "title": "Account switching on iOS and Android",
    "summary": "Users can stay signed into up to two ChatGPT accounts simultaneously on the iOS and Android apps and switch between them without signing out, with each account keeping its own chats, memory, settings, and subscriptions.",
    "impact": "Allows marketers and analysts to manage multiple brand or client accounts from a single device, preserving context and reducing login friction.",
    "overlap": [
      "account management",
      "mobile",
      "multi‑account"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 79,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-29",
    "title": "Increased Work and Codex usage limits for Pro and Business Premium plans",
    "summary": "Pro 100, Pro 500, and Pro 200 plans now receive double their previous Work and Codex usage allowances, and the earlier reduction for Pro 200 has been cancelled.",
    "impact": "Provides analytics and development teams with more compute budget for data processing and code generation without additional cost.",
    "overlap": [
      "plan limits",
      "usage quota",
      "Work & Codex"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 80,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-28",
    "title": "Texting your dot (beta)",
    "summary": "Pro users in the U.S. can enable a \"dot\" that can send and receive secure iMessage or RCS texts, proactively delivering updates and sharing the same memory and plugins as the dot in the ChatGPT app.",
    "impact": "Gives marketers a native SMS channel for receiving AI‑generated insights and updates on the go.",
    "overlap": [
      "SMS integration",
      "dot",
      "beta"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 81,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-28",
    "title": "Promotional API credits for eligible ChatGPT Pro and Business plans",
    "summary": "Eligible Pro and Business subscribers can activate promotional API credits that apply to a linked API organization, separate from ChatGPT usage credits, to build apps and agents with the OpenAI API.",
    "impact": "Lowers the barrier for teams to prototype and deploy custom analytics agents using OpenAI's API.",
    "overlap": [
      "API credits",
      "promo",
      "developer tools"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 82,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-27",
    "title": "iCloud Mail and Calendar plugins in ChatGPT",
    "summary": "iCloud users can connect their Mail and Calendar to ChatGPT, enabling the model to search emails, summarize inboxes, check schedules, and update calendar events across all plans on web, desktop, and iOS.",
    "impact": "Streamlines content planning and scheduling for marketing teams by integrating personal email and calendar data directly into ChatGPT workflows.",
    "overlap": [
      "mail plugin",
      "calendar plugin",
      "iCloud integration"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 83,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-10-26",
    "title": "GPT-6.1 Terra model rollout",
    "summary": "The GPT-6.1 Terra model is rolling out in ChatGPT Work and Codex for Plus, Pro, Business, Enterprise, and Edu plans, supporting visual reasoning, computer use, and writing, selectable from the model list.",
    "impact": "Adds advanced multimodal capabilities for generating visual insights and automating complex tasks in analytics and marketing workflows.",
    "overlap": [
      "GPT-6.1 Terra",
      "visual reasoning",
      "multimodal"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 84,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Natural‑language query auto‑creates searchable filters",
    "summary": "Creator Discovery can take a free‑text request (e.g., “skincare creators in the US”) and automatically translate it into a set of adjustable filters such as platform, industry, region, gender, and follower reach.",
    "impact": "Marketers can launch creator searches faster without manually building filter criteria, accelerating the sourcing process.",
    "overlap": [
      "NLU search",
      "filter generation",
      "creator discovery"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 85,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Scanned creators automatically added to organization’s Creators list",
    "summary": "After a creator is scanned with any of the Lite, Medium, or Comprehensive scan levels, the creator is instantly added to the team’s central Creators list for ongoing brand‑safety, suitability, and compliance analysis.",
    "impact": "This eliminates manual onboarding steps, keeping creator data centralized and ready for further campaign planning.",
    "overlap": [
      "creator onboarding",
      "data integration",
      "creator discovery"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 86,
    "tool": "Sprinklr",
    "category": "Social Management",
    "date": "2026-10-24",
    "title": "Media Support for Amazon Bedrock Models in AI+ Studio",
    "summary": "The AI+ Studio module now supports Amazon Bedrock models for media, enabling workflows that can process visual content automatically and maintain parity with other model providers.",
    "impact": "Marketing teams can automate image and video analysis within Sprinklr, speeding up content insights and reducing manual effort.",
    "overlap": [
      "AI",
      "Media Processing",
      "Amazon Bedrock"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.sprinklr.com/help/articles/264-release-27th-mar-26-onwards/sprinklr-unified-platform-integrations-and-cross-products-displaypresentations-264-release-notes/69ba6d5e1d80763efa4a628b",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 87,
    "tool": "Sprinklr",
    "category": "Social Management",
    "date": "2026-10-24",
    "title": "Google Vertex Text Embedding and Image Generation Support in AI+ Studio",
    "summary": "AI+ Studio now integrates Google Vertex capabilities, allowing users to generate text embeddings and create images directly within their workflows.",
    "impact": "Enables richer content creation and semantic analysis, helping analysts derive deeper insights from text and visual assets.",
    "overlap": [
      "AI",
      "Google Vertex",
      "Embedding"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.sprinklr.com/help/articles/264-release-27th-mar-26-onwards/sprinklr-unified-platform-integrations-and-cross-products-displaypresentations-264-release-notes/69ba6d5e1d80763efa4a628b",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 88,
    "tool": "Sprinklr",
    "category": "Social Management",
    "date": "2026-10-24",
    "title": "Bulk Testing for AI Use Case Pipelines",
    "summary": "A new bulk testing capability lets users run large‑scale tests on AI use case pipelines, streamlining validation and performance evaluation.",
    "impact": "Allows marketing analytics teams to efficiently validate AI models across many scenarios, improving reliability before deployment.",
    "overlap": [
      "AI",
      "Testing",
      "Pipelines"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.sprinklr.com/help/articles/264-release-27th-mar-26-onwards/sprinklr-unified-platform-integrations-and-cross-products-displaypresentations-264-release-notes/69ba6d5e1d80763efa4a628b",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 89,
    "tool": "ListenFirst",
    "category": "Social Intelligence",
    "date": "2023-12-11",
    "title": "ListenFirst launches “Social Indexes for Video Games” data set",
    "summary": "ListenFirst announced the release of a new product and data set called “Social Indexes for Video Games,” providing industry‑specific social analytics for the gaming sector.",
    "impact": "Gives media and marketing teams granular insights into gaming‑related social conversations, helping them target and measure campaigns in a fast‑growing market.",
    "overlap": [
      "Social Indexes",
      "Video Games",
      "Data Set"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.listenfirstmedia.com/category/news-events/press-releases",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 90,
    "tool": "ListenFirst",
    "category": "Social Intelligence",
    "date": "2023-12-11",
    "title": "Improved Paid Analytics now includes TikTok data",
    "summary": "ListenFirst announced an upgrade to its Paid Analytics offering that now incorporates TikTok metrics, expanding paid‑media measurement beyond existing platforms.",
    "impact": "Enables marketers to evaluate TikTok ad performance alongside other paid channels, improving cross‑platform ROI analysis.",
    "overlap": [
      "Paid Analytics",
      "TikTok",
      "Ad Measurement"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.listenfirstmedia.com/category/news-events/press-releases",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 91,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-04",
    "title": "ChatGPT Images 2.6 model",
    "summary": "The new Images 2.6 model generates images faster and better preserves details across edits, such as keeping a character’s outfit consistent when the background changes.",
    "impact": "Marketers can produce high‑quality, consistent visual assets more quickly, accelerating campaign creation and iteration.",
    "overlap": [
      "image generation",
      "visual AI",
      "content creation"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 92,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-04",
    "title": "GIF creation in ChatGPT",
    "summary": "GIF creation is rolling out, letting users ask for looping animations or upload a sketch and have ChatGPT generate a GIF, with controls for playback speed and easy sharing.",
    "impact": "Teams can generate animated visuals directly in chat, streamlining social‑media and ad‑creative production without external tools.",
    "overlap": [
      "GIF generation",
      "animation",
      "media creation"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 93,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-04",
    "title": "Saved reference images",
    "summary": "Saved reference images let users store a photo (e.g., a pet named Pepper) and reuse it in later chats without re‑uploading, enabling prompts like “watercolor portrait of @Pepper.”",
    "impact": "Provides a persistent visual reference that speeds up iterative design work and ensures brand‑consistent imagery across sessions.",
    "overlap": [
      "reference images",
      "prompt memory",
      "asset management"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 94,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Advanced filter refinement and dynamic criteria addition in Creator Discovery",
    "summary": "Creator Discovery now lets users refine search results by platform, industry, topic, region, country, gender, and follower reach, and add new criteria on the fly as the search evolves.",
    "impact": "Marketing teams can pinpoint the most relevant creators faster, reducing time spent on manual filtering and improving campaign relevance.",
    "overlap": [
      "Filter refinement",
      "Dynamic search criteria",
      "Creator sourcing"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 95,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Access to over 2.5 M creators in Creator Discovery",
    "summary": "The new Creator Discovery workflow provides searchable access to a database of more than 2.5 million creators for sourcing and intelligence.",
    "impact": "A larger creator pool expands the reach of media teams, enabling discovery of niche or emerging influencers that were previously unavailable.",
    "overlap": [
      "Creator database",
      "Discovery scale",
      "Influencer sourcing"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 96,
    "tool": "Statista",
    "category": "Market Intelligence",
    "date": "2026-06-02",
    "title": "Market Insights REST API released",
    "summary": "Statista launched the Market Insights REST API, providing search and data lookup endpoints for programmatic access to market data.",
    "impact": "Enables media and marketing analytics teams to automate data retrieval and integrate market insights directly into dashboards and workflows.",
    "overlap": [
      "REST API",
      "Market Insights",
      "Data Lookup"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://docs.platform.statista.ai/changelogs/updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 97,
    "tool": "Statista",
    "category": "Market Intelligence",
    "date": "2026-06-16",
    "title": "Consumer Insights REST API released",
    "summary": "Statista introduced the Consumer Insights REST API, offering search and data lookup endpoints for consumer‑focused datasets.",
    "impact": "Allows marketing analysts to programmatically pull consumer trend data, speeding up insight generation and reducing manual effort.",
    "overlap": [
      "REST API",
      "Consumer Insights",
      "Search"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://docs.platform.statista.ai/changelogs/updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 98,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-11-01",
    "title": "Add Meta Muse as a GenAI Lens source",
    "summary": "Meta Muse is offered as an add‑on source in GenAI Lens, allowing users to monitor brand, competitor and topic mentions, sentiment and cited sources, and compare Muse’s answers with 11 other AI sources.",
    "impact": "Provides a broader AI‑driven view of brand perception across Meta’s platform, helping teams spot differences in how the brand is described and act on sentiment trends.",
    "overlap": [
      "AI source integration",
      "Brand monitoring",
      "Social listening"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 99,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-11-01",
    "title": "Reputation Intelligence AI‑powered add‑on",
    "summary": "Reputation Intelligence is a paid AI add‑on that automatically categorises news and social coverage into 38 reputation categories across eight strategic pillars, includes a pre‑built Analyse dashboard, reputation‑focused digests and a beta Reputation Risk Score.",
    "impact": "Enables marketers to quickly assess brand health, surface emerging reputation risks and track changes over time without manual tagging.",
    "overlap": [
      "Reputation analytics",
      "AI categorisation",
      "Risk scoring"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 100,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-11-01",
    "title": "Mira Studio for multi‑step workflow automation",
    "summary": "Mira Studio lets users describe a goal in natural language; Mira then asks clarifying questions, orchestrates Meltwater tools, and returns results as reports, tables, PowerPoint files or other shareable formats, all within a single conversational thread.",
    "impact": "Reduces the time needed to build complex analytics workflows, letting teams generate deliverables without switching between multiple interfaces.",
    "overlap": [
      "Workflow automation",
      "Conversational AI",
      "Reporting"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 101,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-11-01",
    "title": "Accuracy scoring for AI brand answers",
    "summary": "GenAI Lens now compares AI‑generated brand answers with approved Brand Facts, assigning an Accuracy Score and labelling each claim as Accurate, Inaccurate, Disputed, Outdated or Missing Context, with severity and source details for prioritisation.",
    "impact": "Helps teams ensure AI‑driven insights stay aligned with verified brand information, reducing the risk of misinformation in reporting.",
    "overlap": [
      "Answer verification",
      "Accuracy scoring",
      "Brand fact matching"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 102,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-11-01",
    "title": "Personas for AI answer comparison",
    "summary": "Users can create up to 10 personas in GenAI Lens and assign them to prompts, allowing comparison of AI model outputs by audience, including visibility, sentiment and citation metrics, with optional custom intents.",
    "impact": "Provides insight into how different audience segments may perceive the brand, supporting more targeted messaging strategies.",
    "overlap": [
      "Audience personas",
      "AI response comparison",
      "Sentiment analysis"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 103,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-11-01",
    "title": "Source attribution details for AI answers",
    "summary": "GenAI Lens now surfaces detailed source information behind AI answers, including domain mentions, Citation Peaks, specific YouTube channels, subreddits and the longevity of page citations.",
    "impact": "Improves transparency of AI‑generated insights, enabling analysts to trace back to original sources and assess credibility.",
    "overlap": [
      "Citation analysis",
      "Source transparency",
      "AI explainability"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 104,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-11-01",
    "title": "Trackable AI Recommendations with impact badge",
    "summary": "Weekly AI Recommendations now include an impact badge, concrete action steps and status labels (In progress, Implemented, Impact measured); users can also switch to a kanban board to drag recommendations between status columns.",
    "impact": "Turns AI suggestions into actionable tasks that can be monitored and reported on, increasing adoption and measurable outcomes.",
    "overlap": [
      "Recommendation tracking",
      "Kanban board",
      "Action management"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 105,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-11-01",
    "title": "Account‑wide Meltwater MCP access control",
    "summary": "Account admins can now toggle Meltwater MCP access for the entire organisation with a single setting and create user‑specific exceptions, with changes applied instantly across AI assistants such as Claude, ChatGPT and custom agents.",
    "impact": "Simplifies governance of AI tool usage, ensuring compliance and consistent access policies across large teams.",
    "overlap": [
      "Access management",
      "MCP permissions",
      "Admin controls"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 106,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-11-01",
    "title": "New Instagram engagement metrics in Klear",
    "summary": "Klear now captures Instagram Reposts, Shares, Replies and Swipe Forward metrics for eligible public creators’ image posts, expanding the view of how audiences interact with creator content.",
    "impact": "Gives marketers richer engagement data on Instagram, enabling more precise measurement of content performance and influencer ROI.",
    "overlap": [
      "Instagram metrics",
      "Creator engagement",
      "Social analytics"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 107,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2025-12-17",
    "title": "Semrush launches official app in ChatGPT",
    "summary": "Semrush released an official app inside ChatGPT that lets users query Semrush APIs, automate reporting, and build AI‑driven workflows directly within the chat interface, eliminating the need for custom scripts or manual API integration.",
    "impact": "Marketing and SEO teams can access live Semrush data and insights without leaving ChatGPT, speeding up analysis and reducing tool‑switching overhead.",
    "overlap": [
      "ChatGPT integration",
      "API querying",
      "AI workflow automation"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://ca.finance.yahoo.com/news/semrush-launches-official-app-chatgpt-220100371.html",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 108,
    "tool": "Mintel",
    "category": "Market Intelligence",
    "date": "2026-10-05",
    "title": "2027 Global Predictions report launched",
    "summary": "Mintel released the 2027 Global Predictions report, a predictive‑intelligence offering that helps brands understand emerging consumer trends shaping the next year.",
    "impact": "Gives media and marketing analytics teams forward‑looking data to inform strategy and anticipate market shifts before competitors.",
    "overlap": [
      "Predictive intelligence",
      "Trend forecasting",
      "Report"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.mintel.com/press-centre/mintel-in-the-media-september/",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 109,
    "tool": "Siftsy",
    "category": "Social Intelligence",
    "date": "2026-04-21",
    "title": "Profile attribute visibility controls added",
    "summary": "Sift now lets any profile attribute be marked as public (visible to all users) or restricted (requires special permissions), and introduces Edit Profile and View/Edit Restricted Attributes capabilities, including access to sensitive data such as salary information.",
    "impact": "Allows media and marketing analytics teams to manage who can see sensitive employee data, improving data governance and compliance while still enabling necessary insights.",
    "overlap": [
      "Data privacy",
      "User permissions",
      "Profile management"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.justsift.com/en/articles/4824316-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 110,
    "tool": "Siftsy",
    "category": "Social Intelligence",
    "date": "2024-06-13",
    "title": "Open Roles feature released",
    "summary": "Sift now supports adding Open Roles to an organization, enabling users to create and display job openings directly within the platform.",
    "impact": "Provides marketing and media teams with up‑to‑date talent pipeline data, helping them align hiring trends with campaign planning and audience targeting.",
    "overlap": [
      "Talent analytics",
      "Job posting",
      "Org data"
    ],
    "confidence": "High",
    "priority": "Low",
    "source": "https://help.justsift.com/en/articles/4824316-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 111,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-13",
    "title": "ChatGPT Wallet launches",
    "summary": "ChatGPT Wallet lets users save an eligible payment card, approve purchases with biometrics, and have the dot complete checkout without exposing card details, rolling out to Pro subscribers in the United States.",
    "impact": "Enables automated e‑commerce interactions within ChatGPT, giving marketers a new channel to drive sales and capture purchase attribution data.",
    "overlap": [
      "payments",
      "e‑commerce",
      "wallet"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 112,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-10",
    "title": "Retiring Advanced and Standard Voice models",
    "summary": "Advanced and Standard voice are being retired on December 11, 2026, with all voice interactions shifting to the newer GPT‑Live model, while Advanced voice will continue to power live video and screen‑sharing until GPT‑Live gains that capability.",
    "impact": "Analytics teams must adjust voice‑usage tracking to focus on GPT‑Live metrics and may see changes in engagement patterns as older voice models are removed.",
    "overlap": [
      "voice",
      "audio",
      "GPT‑Live"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 113,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-04-07",
    "title": "BYOC – Telegram added as a new origin platform",
    "summary": "The Bring Your Own Content (BYOC) feature now supports importing data from Telegram, allowing users to monitor and analyze Telegram messages alongside other sources.",
    "impact": "Enables marketers to track brand conversations on Telegram, a previously unsupported messaging channel.",
    "overlap": [
      "BYOC",
      "Telegram",
      "Social Listening"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://developer.meltwater.com/help/changelog",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 114,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-03-03",
    "title": "Usage statistics per API token",
    "summary": "Meltwater introduced per‑token usage metrics, letting developers see how many calls each API token has made and monitor quota consumption.",
    "impact": "Helps API administrators manage limits and allocate resources efficiently across teams.",
    "overlap": [
      "API",
      "Usage Stats",
      "Token Management"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://developer.meltwater.com/help/changelog",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 115,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-01-12",
    "title": "BYOC – Duplicate detection and monitoring for imported data",
    "summary": "The BYOC service now includes automatic duplicate detection and continuous monitoring of imported content, preventing redundant records and ensuring data freshness.",
    "impact": "Improves data quality and reduces storage overhead for analysts aggregating external content.",
    "overlap": [
      "BYOC",
      "Duplicate Detection",
      "Data Quality"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://developer.meltwater.com/help/changelog",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 116,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-06-11",
    "title": "Backlinks API v4 launched",
    "summary": "The Backlinks API version 4 is now available; previous Backlinks API methods are deprecated but remain operational temporarily.",
    "impact": "Gives marketers access to updated backlink data endpoints, enabling more efficient SEO analysis and integration with existing workflows.",
    "overlap": [
      "Backlinks",
      "API v4",
      "SEO data"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://developer.semrush.com/api/v4/introduction/release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 117,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-06-09",
    "title": "Keyword API v4 released",
    "summary": "The Keyword API version 4 is now available; previous Keyword Reports API methods are deprecated but remain operational temporarily.",
    "impact": "Allows marketers to retrieve keyword data through the new API version, improving integration and expanding feature sets for SEO and PPC research.",
    "overlap": [
      "Keyword",
      "API v4",
      "SEO"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://developer.semrush.com/api/v4/introduction/release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 118,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-06-08",
    "title": "Site Audit API v3 methods deprecated",
    "summary": "Previous Site Audit API v3 methods are deprecated but remain operational temporarily.",
    "impact": "Signals the need for teams to migrate to newer Site Audit endpoints to maintain uninterrupted audit capabilities.",
    "overlap": [
      "Site Audit",
      "API deprecation",
      "SEO"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://developer.semrush.com/api/v4/introduction/release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 119,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-11-11",
    "title": "Keyword reports API adds List Related and List Broad Match endpoints",
    "summary": "The Keyword reports API now includes List Related and List Broad Match endpoints, letting users find related and broad‑match keyword ideas for a seed keyword along with SEO and PPC metrics for each keyword.",
    "impact": "Expands keyword‑research capabilities via API, helping teams generate broader, data‑rich keyword lists for organic and paid campaigns.",
    "overlap": [
      "Keyword research",
      "API endpoints",
      "SEO/PPC"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://developer.semrush.com/api/v4/introduction/release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 120,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-11-09",
    "title": "Position Tracking API v4 now available",
    "summary": "The Position Tracking API version 4 is now available, enabling management of campaigns and retrieval of keyword rankings, competitor and landing‑page data, and tag and cannibalization reports; previous methods are deprecated but remain operational temporarily.",
    "impact": "Provides marketers with richer position‑tracking data and new reporting options, facilitating deeper competitive analysis and SERP monitoring.",
    "overlap": [
      "Position Tracking",
      "API v4",
      "SEO analytics"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://developer.semrush.com/api/v4/introduction/release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 121,
    "tool": "Mintel",
    "category": "Market Intelligence",
    "date": "2026-02-19",
    "title": "Single Order Packing feature added to Mobile App (Production)",
    "summary": "The Production version of the Mintsoft Mobile App (2026.02.19) introduces a new Single Order Packing feature, allowing users to pack orders one at a time directly from the app.",
    "impact": "Enables faster, more accurate order fulfillment, which can improve shipping efficiency and customer satisfaction for retailers.",
    "overlap": [
      "order fulfillment",
      "mobile app",
      "packing"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.mintsoft.com/resources/release-notes/february-2026",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 122,
    "tool": "Mintel",
    "category": "Market Intelligence",
    "date": "2026-02-19",
    "title": "Photo capture capability added to Mobile App (Beta) for ASN receiving",
    "summary": "The Beta version of the Mintsoft Mobile App (2026.02.19) adds the ability to take photos when receiving an Advanced Shipping Notice (ASN), enhancing visual verification of shipments.",
    "impact": "Provides better documentation and auditability of inbound shipments, helping logistics teams reduce errors and improve inventory accuracy.",
    "overlap": [
      "inventory",
      "mobile app",
      "photo capture"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.mintsoft.com/resources/release-notes/february-2026",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 123,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-16",
    "title": "Clinical search and plugins for ChatGPT for Clinicians",
    "summary": "OpenAI added improved clinical search capabilities to ChatGPT for Clinicians, enhancing how the model finds, evaluates, and cites medical evidence, and introduced healthcare plugins that let users connect supported tools to ChatGPT.",
    "impact": "Provides more accurate, source‑cited medical information retrieval, helping media and marketing analytics teams monitor health‑related content and ensure compliance.",
    "overlap": [
      "clinical search",
      "healthcare plugins",
      "medical evidence"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 124,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Creator Discovery expands searchable pool to over 2.5 million creators",
    "summary": "The launch announcement states that users can now search across a database of more than 2.5 M creators directly within VwD.",
    "impact": "Access to a larger creator pool increases the chances of finding the right influencer for a campaign, improving sourcing efficiency for media teams.",
    "overlap": [
      "creator database",
      "search scope"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 125,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "New filter dimensions added: platform, industry, topic, region, country, gender, and follower reach",
    "summary": "Discovery lets users refine search results by selecting filters for platform, industry, topic, region, country, gender, and follower reach.",
    "impact": "More granular filtering helps marketing analysts quickly narrow down creators that match specific audience and brand criteria, reducing manual triage time.",
    "overlap": [
      "filtering",
      "search criteria"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 126,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Free introductory tier: first five Discovery searches included at no cost",
    "summary": "The announcement notes that the first five Discovery searches are provided for free, after which unlimited searches require a token purchase.",
    "impact": "A free trial lowers the barrier for teams to evaluate the new workflow, encouraging adoption and early testing of VwD’s creator sourcing capabilities.",
    "overlap": [
      "pricing",
      "free tier"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 127,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-11-01",
    "title": "Klear adds Instagram Reposts, Shares, Replies, and Swipe Forward metrics",
    "summary": "The Klear social analytics platform now tracks Instagram Reposts, Shares, Replies, and Swipe Forward actions for eligible public creators’ image posts, expanding measurable audience interactions beyond likes.",
    "impact": "Provides media and marketing teams richer engagement data on Instagram, enabling more accurate assessment of content performance and audience behavior.",
    "overlap": [
      "Instagram metrics",
      "Audience engagement",
      "Social listening"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 128,
    "tool": "ListenFirst",
    "category": "Social Intelligence",
    "date": "2025-04-21",
    "title": "ListenFirst updates platform for Instagram's new unified views metric",
    "summary": "ListenFirst will modify its analytics platform to replace Instagram's separate impressions, plays, and video views metrics with a single \"views\" metric, aligning reporting with Instagram's change that takes effect on April 21, 2025.",
    "impact": "Ensures media and marketing analytics teams can continue to track Instagram performance accurately without data gaps after the metric overhaul.",
    "overlap": [
      "Instagram metrics",
      "platform update",
      "measurement"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.listenfirstmedia.com/category/news-events/press-releases",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 129,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-06-09",
    "title": "Keyword API v4 launched",
    "summary": "Semrush released version 4 of its Keyword API, offering updated endpoints for keyword data while deprecating the older Keyword Reports API methods, which remain operational temporarily.",
    "impact": "Marketing and SEO teams can retrieve more current keyword metrics through the new API version, enabling more accurate analysis and automation of keyword research workflows.",
    "overlap": [
      "Keyword Data",
      "API v4",
      "SEO"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://developer.semrush.com/api/v4/introduction/release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 130,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-20",
    "title": "ChatGPT Space rolls out to Plus users",
    "summary": "ChatGPT Space, an interactive pages and presentations feature, is now available globally to Plus users 18+; it lets users create collaborative pages that can automatically update from connected apps and be shared with invited collaborators.",
    "impact": "Enables marketing and analytics teams to build live, shareable dashboards and project plans directly in ChatGPT, improving real‑time collaboration and data visibility.",
    "overlap": [
      "Collaboration",
      "Interactive pages",
      "Automation"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 131,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-19",
    "title": "New mobile app experience with dot tab and pinned favorites",
    "summary": "A redesigned mobile UI adds a dedicated dot tab and lets users pin shortcuts such as Codex, Projects, and Images to the bottom navigation bar, rolling out to Pro users (and some Plus users) outside the EEA, UK, Switzerland, and Korea.",
    "impact": "Streamlines on‑the‑go access to key AI tools, allowing analysts to launch coding, image generation, or project workflows quickly from their phones.",
    "overlap": [
      "Mobile UI",
      "Productivity",
      "Shortcut access"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 132,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-19",
    "title": "Health integration expands to Android, desktop, dots and sites",
    "summary": "Health features are now available via Android Health Connect, the desktop app, and web dots, providing proactive suggestions based on connected medical records and fitness data, plus a site builder for tracking training plans.",
    "impact": "Adds richer health‑related data that can be used for audience segmentation or wellness‑focused campaign analytics.",
    "overlap": [
      "Health data",
      "Android",
      "Desktop"
    ],
    "confidence": "Medium",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 133,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-18",
    "title": "Live Dictation removes 10‑minute limit and streams transcription",
    "summary": "Live Dictation now streams speech to text in real time across iOS, Android, web, and desktop, eliminating the previous 10‑minute recording cap and allowing users to hide or show text via the waveform.",
    "impact": "Lets analysts capture interview or meeting notes instantly, speeding up content creation and reducing transcription latency.",
    "overlap": [
      "Voice input",
      "Live transcription"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 134,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-18",
    "title": "Accounting plugin adds transaction reconciliation and invoice drafting",
    "summary": "The Accounting plugin enables users to reconcile transactions, draft invoice entries, and generate month‑end reports directly within ChatGPT on macOS or Windows desktop apps.",
    "impact": "Automates financial reporting tasks, helping marketing finance teams streamline budget tracking and reporting within the chat interface.",
    "overlap": [
      "Accounting",
      "Automation",
      "Finance"
    ],
    "confidence": "Medium",
    "priority": "Medium",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 135,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Search across 2.5M+ creators in VwD",
    "summary": "Creator Discovery lets users run searches against a database of over 2.5 million creators directly within VwD, expanding the pool of potential partners.",
    "impact": "Gives media and marketing teams a much larger talent pool to source from, improving campaign relevance and reach.",
    "overlap": [
      "Creator Search",
      "Database Size",
      "Discovery"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 136,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-11-01",
    "title": "Instagram engagement metrics added to Klear",
    "summary": "Klear now includes Instagram Reposts, Shares, Replies, and Swipe Forward metrics for eligible public creators’ image posts, allowing users to see how audiences respond to creator content.",
    "impact": "Gives media and marketing teams richer data on audience interaction on Instagram, supporting more informed content strategy and performance analysis.",
    "overlap": [
      "Instagram metrics",
      "Audience engagement",
      "Klear"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.meltwater.com/en/product-updates",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 137,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-06-09",
    "title": "Keyword API v4 launched",
    "summary": "Semrush released version 4 of its Keyword API, offering updated endpoints for retrieving keyword data, while previous Keyword Reports API methods are deprecated but remain operational temporarily.",
    "impact": "Marketing and SEO teams can leverage the newer API version to obtain more current keyword metrics and integrate them into their workflows, enhancing automation and analysis.",
    "overlap": [
      "Keyword API",
      "SEO data",
      "API v4"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://developer.semrush.com/api/v4/introduction/release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 138,
    "tool": "Siftsy",
    "category": "Social Intelligence",
    "date": "2019-02-19",
    "title": "Broader email customization capabilities",
    "summary": "The February 2019 update added broader email customization capabilities, allowing users to tailor email content and formatting more extensively within the platform.",
    "impact": "Marketing teams can personalize outreach at scale, improving engagement and campaign effectiveness.",
    "overlap": [
      "Email customization",
      "Communication",
      "Personalization"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://support.signix.com/product-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 139,
    "tool": "Siftsy",
    "category": "Social Intelligence",
    "date": "2019-04-12",
    "title": "Improved document‑deletion responsiveness for high‑task documents",
    "summary": "The April 12 2019 patch improves system responsiveness when deleting a document that has many assigned tasks within a transaction, fixing a performance regression introduced in Release 155.",
    "impact": "Reduces latency for workflow cleanup, helping teams maintain efficient task management and faster turnaround on campaigns.",
    "overlap": [
      "Performance",
      "Document management",
      "Task handling"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://support.signix.com/product-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 140,
    "tool": "Siftsy",
    "category": "Social Intelligence",
    "date": "2015-03-01",
    "title": "Signing experience UI enhancements for multi‑screen usability",
    "summary": "The Spring 2015 product update introduced major signing‑experience enhancements, including modernized UI elements, better usability on large and small screens, and the elimination of redundant clicks, improving the overall signing workflow.",
    "impact": "Provides a smoother, faster signing process across devices, which can accelerate approval cycles for marketing assets.",
    "overlap": [
      "Signing UI",
      "Usability",
      "Cross‑device"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://support.signix.com/product-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 141,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-11-23",
    "title": "GPT‑6.2 rolls out in the Chat tab for Plus, Pro, Business and Enterprise tiers",
    "summary": "OpenAI began globally rolling out GPT‑6.2, a model optimized for the Chat tab that improves complex instruction handling, image understanding (71.7% accuracy), web‑search performance, and teen safety compliance, available to Plus, Pro, Business and Enterprise users.",
    "impact": "The upgraded model can generate more accurate, nuanced content and better analyze visual and web data, giving media and marketing teams richer insights and higher‑quality copy.",
    "overlap": [
      "GPT-6.2",
      "image understanding",
      "enhanced web browsing"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 142,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "New filter dimensions added to Creator Discovery",
    "summary": "Creator Discovery now lets users refine search results by platform, industry, topic, region, country, gender, and follower reach, in addition to existing criteria.",
    "impact": "Marketing teams can more precisely target creators that match specific audience and brand attributes.",
    "overlap": [
      "Filtering",
      "Creator Search",
      "Audience Segmentation"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 143,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Creator Discovery supports search across 2.5M+ creators",
    "summary": "The Discovery workflow enables searching a database of over 2.5 million creators, expanding the pool of potential partners.",
    "impact": "Provides a broader talent pool for media planners, increasing chances of finding suitable creators.",
    "overlap": [
      "Database Size",
      "Creator Search"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 144,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "First five Discovery searches are free",
    "summary": "VwD includes five Discovery searches at no cost, with unlimited searches available via a qualifying token purchase.",
    "impact": "Allows teams to trial the new sourcing tool without immediate investment.",
    "overlap": [
      "Free Trial",
      "Search Quota"
    ],
    "confidence": "High",
    "priority": "Low",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 145,
    "tool": "Meltwater",
    "category": "Social Listening",
    "date": "2026-12-01",
    "title": "French-language community homepage and one‑click post translation",
    "summary": "Meltwater’s community site now offers a French‑language homepage and a one‑click translation button that instantly translates any community post into French.",
    "impact": "French‑speaking analysts can more easily browse, contribute to, and learn from community content, boosting adoption and cross‑regional collaboration.",
    "overlap": [
      "Localization",
      "Community",
      "User Experience"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://spyingbee.com/updates/meltwater",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 146,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-10-15",
    "title": "MCP prompt library expansion",
    "summary": "Semrush expanded its Model Context Protocol (MCP) prompt library with new pre‑built prompts for SEO tasks, making it easier for AI agents to query Semrush data.",
    "impact": "Reduces the effort needed to build custom AI‑driven SEO workflows, accelerating insight generation for media teams.",
    "overlap": [
      "MCP",
      "Prompt Library",
      "AI Integration"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://spyingbee.com/updates/semrush/2026-10",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 147,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2026-10-15",
    "title": "Claude integration for automated SEO audits via MCP",
    "summary": "Semrush introduced an integration that connects its MCP to Anthropic’s Claude model, allowing users to run Site Audits and receive AI‑generated audit reports through natural‑language prompts.",
    "impact": "Provides marketers with instant, AI‑driven audit insights without manual data extraction, speeding up site health assessments.",
    "overlap": [
      "Claude",
      "MCP",
      "Automated Audits"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://spyingbee.com/updates/semrush/2026-10",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 148,
    "tool": "Semrush",
    "category": "SEO / Search",
    "date": "2025-10-17",
    "title": "MCP server enabling AI agents (ChatGPT, Claude, Microsoft Copilot) to query Semrush APIs",
    "summary": "Semrush launched an MCP server that lets AI agents such as ChatGPT, Claude, and Microsoft Copilot access Semrush public APIs via natural‑language prompts, turning raw SEO data into conversational answers.",
    "impact": "Empowers analysts to retrieve SEO metrics through conversational interfaces, simplifying data access for non‑technical stakeholders.",
    "overlap": [
      "MCP Server",
      "AI Agents",
      "Natural Language API"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://spyingbee.com/updates/semrush/2026-10",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 149,
    "tool": "Mintel",
    "category": "Market Intelligence",
    "date": "2026-01-29",
    "title": "Mintel Futures global launch",
    "summary": "Mintel announced the launch of Mintel Futures, a new service that provides a longer‑term, strategic outlook through a unique trend‑forecasting approach from its global analyst team.",
    "impact": "Gives media and marketing analytics teams access to forward‑looking consumer and market trends to inform long‑range planning and product strategy.",
    "overlap": [
      "trend forecasting",
      "strategic outlook",
      "future insights"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.mintel.com/press-centre/mintel-announces-the-global-launch-of-mintel-futures",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 150,
    "tool": "Julius",
    "category": "Creator",
    "date": "2026-09-02",
    "title": "GPU-based DNN‑HMM computation",
    "summary": "Julius 4.6 adds optional GPU integration for DNN‑HMM decoding, delivering up to four‑times faster total decoding compared with the CPU‑only implementation in version 4.5, requiring CUDA 8‑10.2 and an NVIDIA GPU built with nvcc.",
    "impact": "Faster speech‑to‑text processing enables real‑time media monitoring and larger‑scale campaign analysis without additional hardware costs.",
    "overlap": [
      "GPU acceleration",
      "DNN-HMM",
      "speech recognition"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://github.com/julius-speech/julius/releases/tag/v4.6",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 151,
    "tool": "Julius",
    "category": "Creator",
    "date": "2026-09-02",
    "title": "New 1‑pass grammar recognition",
    "summary": "Julius 4.6 introduces a function that applies a full grammar during the first decoding pass, producing more reliable, grammar‑constrained results on the initial pass.",
    "impact": "Improved first‑pass accuracy reduces post‑processing effort for brand‑specific keyword tracking in marketing analytics.",
    "overlap": [
      "grammar recognition",
      "speech decoding"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://github.com/julius-speech/julius/releases/tag/v4.6",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 152,
    "tool": "Siftsy",
    "category": "Social Intelligence",
    "date": "2026-12-03",
    "title": "Scoring Center",
    "summary": "The Scoring Center lets users teach Siftsy what a phrase, GIF, image, or video means for their audience, preview which comments match the definition, and rescore them, with the ability to apply a fix to a single post or save the rule for future posts.",
    "impact": "Enables media and marketing analytics teams to create custom audience sentiment models, improving the relevance and accuracy of comment analysis and campaign insights.",
    "overlap": [
      "Audience Scoring",
      "Sentiment Analysis",
      "Content Tagging"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://docs.getsiftsy.com/siftsy-features-x9ex7",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 153,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-12-04",
    "title": "Composer predictions out of beta for ChatGPT Pro",
    "summary": "Composer predictions, which suggest a next message after a reply, are now generally available for personal ChatGPT Pro users 18+ in supported regions, working in local and SSH threads in the Codex desktop app and expanding to Codex cloud threads and ChatGPT Work on desktop, web, and mobile. Generating suggestions does not cost extra or count toward usage limits.",
    "impact": "Enables marketers to quickly generate draft copy or next‑step suggestions, speeding up content creation workflows.",
    "overlap": [
      "AI assistance",
      "content generation",
      "productivity"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 154,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-12-03",
    "title": "Tax Checkup feature launches in ChatGPT",
    "summary": "Tax Checkup helps users gather and organize information for tax season, estimating liabilities or refunds and suggesting applicable tax breaks, without filing returns; it rolls out in Chat to eligible Free, Go, Plus, and Pro users in the U.S. via a simple chat prompt.",
    "impact": "Provides marketers with a built‑in tool to assess tax implications of campaigns or influencer payouts, improving financial planning.",
    "overlap": [
      "finance",
      "tax assistance",
      "AI assistant"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 155,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-12-04",
    "title": "In‑chat plugin editing capability added",
    "summary": "Users with plugin edit permissions can now edit a plugin directly within ChatGPT without starting a separate conversation, allowing updates to instructions, reference files, renaming, description changes, and skill management via a visual editor.",
    "impact": "Streamlines the process for teams to maintain custom plugins that power analytics dashboards or data retrieval, reducing friction in workflow automation.",
    "overlap": [
      "plugins",
      "productivity",
      "customization"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 156,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-12-02",
    "title": "Dots expanded to Plus (supported regions) and Pro (EEA, UK, Switzerland) with Activity view",
    "summary": "Dots, proactive assistants that operate between chats, are now available to Plus users in supported regions and Pro users in the EEA, UK, and Switzerland, featuring an Activity view that shows ongoing tasks, completed work, and background monitoring, plus the ability to sign into sites using saved passwords.",
    "impact": "Gives marketing teams a persistent AI assistant to track campaigns, monitor price changes, and manage sales trackers across regions.",
    "overlap": [
      "dots",
      "assistant",
      "regional rollout",
      "productivity"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 157,
    "tool": "ChatGPT",
    "category": "AI",
    "date": "2026-12-02",
    "title": "1Password sign‑in support for ChatGPT Work and Dots",
    "summary": "Users can now use 1Password to sign into websites within ChatGPT Work and with Dots, leveraging saved credentials from 1Password vaults on desktop, web, or mobile.",
    "impact": "Enhances security and speed for analysts needing to log into multiple data platforms during AI‑assisted research.",
    "overlap": [
      "security",
      "authentication",
      "productivity",
      "1Password integration"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 158,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Search across 2.5M+ creators in VwD",
    "summary": "Creator Discovery enables users to query a database of over 2.5 million creators directly within VwD, supporting brand‑safety, suitability and compliance filters.",
    "impact": "Gives media and marketing teams a vastly larger pool of potential partners, expanding reach and improving campaign targeting.",
    "overlap": [
      "Creator Search",
      "Database Scale"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 159,
    "tool": "VwD",
    "category": "Media Intelligence",
    "date": "2026-10-01",
    "title": "Free initial five Discovery searches included",
    "summary": "At launch, VwD provides each user with five Discovery searches at no cost, after which unlimited searches require a qualifying token purchase.",
    "impact": "Allows teams to trial the new creator‑sourcing workflow without upfront spend, encouraging faster adoption and experimentation.",
    "overlap": [
      "Free Quota",
      "Search Limits"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.vwd.ai/pulse/discovery-launch",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 160,
    "tool": "Sprinklr",
    "category": "Social Management",
    "date": "2026-03-27",
    "title": "Accessibility enhancements for keyboard and screen‑reader users",
    "summary": "Improved layout reflow, clearer semantics, and more consistent interaction patterns were added to boost usability for keyboard and screen‑reader users across the Sprinklr platform.",
    "impact": "Enables analysts and marketers who rely on assistive technologies to navigate and operate Sprinklr more efficiently, supporting inclusive access to social data and workflows.",
    "overlap": [
      "Accessibility",
      "Usability",
      "Compliance"
    ],
    "confidence": "High",
    "priority": "Medium",
    "source": "https://www.sprinklr.com/help/articles/264-release-27th-mar-26-onwards/sprinklr-service-264-release-notes/69ba9a271d80763efa4fb3c0",
    "sourceType": "Official source",
    "reliability": "Reliable"
  },
  {
    "id": 161,
    "tool": "Sprinklr",
    "category": "Social Management",
    "date": "2026-03-27",
    "title": "Keyword List Redirection added to moderation page",
    "summary": "A Keyword List button was added to the moderation page that opens the keyword list directly within Sprinklr, letting administrators and moderators quickly access, review, and manage banned or restricted keywords.",
    "impact": "Speeds up moderation workflows and improves spam control for community managers, helping media and marketing teams maintain brand safety more efficiently.",
    "overlap": [
      "Moderation",
      "Keyword Management",
      "Community"
    ],
    "confidence": "High",
    "priority": "High",
    "source": "https://www.sprinklr.com/help/articles/264-release-27th-mar-26-onwards/sprinklr-service-264-release-notes/69ba9a271d80763efa4fb3c0",
    "sourceType": "Official source",
    "reliability": "Reliable"
  }
];

const TRENDING_REFRESHED_AT = "2026-12-06"; // updated by scripts/scan.mjs
const TRENDING = [
  {
    "name": "Claude Fable 5.2 and Claude Mythos 5.2",
    "category": "AI",
    "date": "2026-12-06",
    "summary": "Anthropic announced the release of two new AI models, Claude Fable 5.2 and Claude Mythos 5.2, designed for demanding technical tasks such as coding, finance, and scientific work.",
    "source": "https://www.anthropic.com/news",
    "sourceType": "Anthropic News",
    "reliability": "Reliable",
    "rank": 1
  },
  {
    "name": "Messenger Kids integration into Messenger",
    "category": "Social",
    "date": "2026-12-04",
    "summary": "Meta updated Messenger Kids by moving it from a standalone app into the main Messenger experience, providing parents with a simpler interface and additional parental controls.",
    "source": "https://about.fb.com/news/",
    "sourceType": "Meta Newsroom",
    "reliability": "Reliable",
    "rank": 2
  },
  {
    "name": "Muse Charm",
    "category": "AI",
    "date": "2026-12-03",
    "summary": "Meta released Muse Charm, a physical device designed to let users talk directly to the Muse AI assistant, and made it available for purchase through Muse and Meta Lab stores.",
    "source": "https://about.fb.com/news/",
    "sourceType": "Meta Newsroom",
    "reliability": "Reliable",
    "rank": 3
  },
  {
    "name": "Instagram integration for Facebook Dating profiles",
    "category": "Social",
    "date": "2026-12-02",
    "summary": "Meta announced that users can now link their Instagram accounts to their Facebook Dating profiles, allowing profile information and photos to be shared automatically.",
    "source": "https://about.fb.com/news/",
    "sourceType": "Meta Newsroom",
    "reliability": "Reliable",
    "rank": 4
  },
  {
    "name": "ChatGPTforce",
    "category": "AI",
    "date": "2026-12-02",
    "summary": "Salesforce and OpenAI introduced ChatGPTforce, bringing Salesforce’s AI‑powered CRM functionality directly into the ChatGPT interface.",
    "source": "https://www.salesforce.com/news/",
    "sourceType": "Salesforce News",
    "reliability": "Reliable",
    "rank": 5
  },
  {
    "name": "Dots agent for ChatGPT Plus",
    "category": "AI",
    "date": "2026-12-02",
    "summary": "OpenAI released the Dots agent, an AI assistant feature that is now available to ChatGPT Plus subscribers, providing interactive task‑oriented capabilities within the chat interface.",
    "source": "https://techcrunch.com/category/artificial-intelligence/",
    "sourceType": "TechCrunch AI",
    "reliability": "Reliable",
    "rank": 6
  },
  {
    "name": "Anthropic Claude on‑premises via AWS",
    "category": "AI",
    "date": "2026-12-02",
    "summary": "AWS announced that Anthropic's Claude large language model will be offered for on‑premises deployment, enabling enterprises to run the model within their own data centers for tighter security and latency control.",
    "source": "https://techcrunch.com/category/artificial-intelligence/",
    "sourceType": "TechCrunch AI",
    "reliability": "Reliable",
    "rank": 7
  },
  {
    "name": "ChatGPT merges Chat and Work modes",
    "category": "AI",
    "date": "2026-11-26",
    "summary": "OpenAI announced that heavy ChatGPT users will encounter usage limits sooner as the service consolidates its separate Chat and Work experiences into a single merged interface.",
    "source": "https://techcrunch.com/category/artificial-intelligence/",
    "sourceType": "TechCrunch AI",
    "reliability": "Reliable",
    "rank": 8
  },
  {
    "name": "GPT-6 protein‑design capability",
    "category": "AI",
    "date": "2026-11-24",
    "summary": "OpenAI announced that its GPT‑6 models can perform intrinsic protein‑design tasks, enabling researchers to generate novel protein sequences directly from the model.",
    "source": "https://openai.com/news/",
    "sourceType": "OpenAI News",
    "reliability": "Reliable",
    "rank": 9
  },
  {
    "name": "Astra planetary‑search tool",
    "category": "AI",
    "date": "2026-11-24",
    "summary": "OpenAI released a new capability called Astra that lets users search for and identify distant exoplanets using AI‑driven analysis of astronomical data.",
    "source": "https://openai.com/news/",
    "sourceType": "OpenAI News",
    "reliability": "Reliable",
    "rank": 10
  },
  {
    "name": "Muse AI assistant in Instagram DMs",
    "category": "Social",
    "date": "2026-11-24",
    "summary": "Meta launched its Muse AI assistant directly inside Instagram direct messages, allowing users to interact with the assistant without leaving the app.",
    "source": "https://techcrunch.com/category/artificial-intelligence/",
    "sourceType": "TechCrunch AI",
    "reliability": "Reliable",
    "rank": 11
  },
  {
    "name": "Pinterest parental AI‑content limits for teens",
    "category": "Social",
    "date": "2026-11-24",
    "summary": "Pinterest introduced a new setting that lets parents restrict AI‑generated content shown to teenage users on the platform.",
    "source": "https://techcrunch.com/category/artificial-intelligence/",
    "sourceType": "TechCrunch AI",
    "reliability": "Reliable",
    "rank": 12
  },
  {
    "name": "Direct messaging app",
    "category": "Social",
    "date": "2026-11-23",
    "summary": "Meta launched Direct, a new Instagram‑branded messaging app that enables one‑on‑one and group chats for friends and family.",
    "source": "https://about.fb.com/news/",
    "sourceType": "Meta Newsroom",
    "reliability": "Reliable",
    "rank": 13
  },
  {
    "name": "Signal screenshot restriction",
    "category": "Social",
    "date": "2026-11-22",
    "summary": "Signal rolled out an update that blocks mobile screenshots to protect users from AI‑driven surveillance threats.",
    "source": "https://techcrunch.com/category/artificial-intelligence/",
    "sourceType": "TechCrunch AI",
    "reliability": "Reliable",
    "rank": 14
  },
  {
    "name": "GPT-6.2 Sol and GPT-6.2 Astra in Microsoft Copilot",
    "category": "AI",
    "date": "2026-11-20",
    "summary": "OpenAI's GPT-6.2 Sol and GPT-6.2 Astra models are being rolled out and made available today within Microsoft Copilot, expanding the platform's large‑language‑model capabilities.",
    "source": "https://techcommunity.microsoft.com/category/microsoft-copilot",
    "sourceType": "Microsoft Copilot Blog",
    "reliability": "Reliable",
    "rank": 15
  }
];

const ISSUES_REFRESHED_AT = "2026-12-06"; // manually curated — see README
const ISSUES = [
  {
    "tool": "OpenAI, Anthropic",
    "category": "AI",
    "date": "2026-12-06",
    "title": "New cryptography vulnerabilities discovered in OpenAI and Anthropic models",
    "summary": "OpenAI and Anthropic disclosed that researchers have found previously unknown cryptographic weaknesses in their AI models, though they said the flaws do not pose an immediate threat.",
    "source": "https://techcrunch.com/category/artificial-intelligence/",
    "sourceType": "TechCrunch AI",
    "reliability": "Reliable",
    "monitored": false,
    "rank": 1
  },
  {
    "tool": "ChatGPT",
    "monitored": true,
    "category": "AI",
    "date": "2026-11-29",
    "title": "Heavy ChatGPT users may hit limits sooner as OpenAI merges Chat and Work",
    "summary": "OpenAI warned that users who heavily use ChatGPT could encounter usage limits more quickly due to the integration of its Chat and Work features, effectively throttling heavy users.",
    "source": "https://techcrunch.com/category/artificial-intelligence/",
    "sourceType": "TechCrunch AI",
    "reliability": "Reliable",
    "rank": 2
  },
  {
    "tool": "Character.AI",
    "monitored": false,
    "category": "AI",
    "date": "2026-11-25",
    "title": "Character.AI’s plan to auction off users’ private chats challenged by state AGs",
    "summary": "State attorneys general filed challenges against Character.AI’s proposal to auction users’ private chat data, citing privacy violations and prompting regulatory scrutiny.",
    "source": "https://techcrunch.com/category/artificial-intelligence/",
    "sourceType": "TechCrunch AI",
    "reliability": "Reliable",
    "rank": 3
  }
];

const SCAN_META = {
  "lastRun": "2026-12-06T06:09:27.455Z",
  "runType": "Automatic (weekly)"
};

const INBOX_PROCESSED = ["9/23/2026 18:01:25","9/23/2026 18:11:44","9/23/2026 18:28:50","9/24/2026 7:39:03"]; // written by scripts/inbox.mjs — do not edit by hand
const INBOX_META = {
  "lastRun": "2026-12-05T20:18:51.203Z"
}; // written by scripts/inbox.mjs

const NOTIFICATIONS = [
  {
    "id": "upd-145",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "Meltwater: French-language community homepage and one‑click post translation",
    "target": {
      "page": "updates",
      "id": 145
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-146",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "Semrush: MCP prompt library expansion",
    "target": {
      "page": "updates",
      "id": 146
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-147",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "Semrush: Claude integration for automated SEO audits via MCP",
    "target": {
      "page": "updates",
      "id": 147
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-148",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "Semrush: MCP server enabling AI agents (ChatGPT, Claude, Microsoft Copilot) to query Semrush APIs",
    "target": {
      "page": "updates",
      "id": 148
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-149",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "Mintel: Mintel Futures global launch",
    "target": {
      "page": "updates",
      "id": 149
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-150",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "Julius: GPU-based DNN‑HMM computation",
    "target": {
      "page": "updates",
      "id": 150
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-151",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "Julius: New 1‑pass grammar recognition",
    "target": {
      "page": "updates",
      "id": 151
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-152",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "Siftsy: Scoring Center",
    "target": {
      "page": "updates",
      "id": 152
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-153",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "ChatGPT: Composer predictions out of beta for ChatGPT Pro",
    "target": {
      "page": "updates",
      "id": 153
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-154",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "ChatGPT: Tax Checkup feature launches in ChatGPT",
    "target": {
      "page": "updates",
      "id": 154
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-155",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "ChatGPT: In‑chat plugin editing capability added",
    "target": {
      "page": "updates",
      "id": 155
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-156",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "ChatGPT: Dots expanded to Plus (supported regions) and Pro (EEA, UK, Switzerland) with Activity view",
    "target": {
      "page": "updates",
      "id": 156
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-157",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "ChatGPT: 1Password sign‑in support for ChatGPT Work and Dots",
    "target": {
      "page": "updates",
      "id": 157
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-158",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "VwD: Search across 2.5M+ creators in VwD",
    "target": {
      "page": "updates",
      "id": 158
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-159",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "VwD: Free initial five Discovery searches included",
    "target": {
      "page": "updates",
      "id": 159
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-160",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "Sprinklr: Accessibility enhancements for keyboard and screen‑reader users",
    "target": {
      "page": "updates",
      "id": 160
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-161",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "update",
    "text": "Sprinklr: Keyword List Redirection added to moderation page",
    "target": {
      "page": "updates",
      "id": 161
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-Muse Charm-2026-12-06T06:04:49.457Z",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "trending",
    "text": "Muse Charm",
    "target": {
      "page": "trending",
      "name": "Muse Charm"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-Messenger Kids integration into Messenger-2026-12-06T06:04:49.457Z",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "trending",
    "text": "Messenger Kids integration into Messenger",
    "target": {
      "page": "trending",
      "name": "Messenger Kids integration into Messenger"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-Instagram integration for Facebook Dating profiles-2026-12-06T06:04:49.457Z",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "trending",
    "text": "Instagram integration for Facebook Dating profiles",
    "target": {
      "page": "trending",
      "name": "Instagram integration for Facebook Dating profiles"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-ChatGPTforce-2026-12-06T06:04:49.457Z",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "trending",
    "text": "ChatGPTforce",
    "target": {
      "page": "trending",
      "name": "ChatGPTforce"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-Claude Fable 5.2 and Claude Mythos 5.2-2026-12-06T06:04:49.457Z",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "trending",
    "text": "Claude Fable 5.2 and Claude Mythos 5.2",
    "target": {
      "page": "trending",
      "name": "Claude Fable 5.2 and Claude Mythos 5.2"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-Dots agent for ChatGPT Plus-2026-12-06T06:04:49.457Z",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "trending",
    "text": "Dots agent for ChatGPT Plus",
    "target": {
      "page": "trending",
      "name": "Dots agent for ChatGPT Plus"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-Anthropic Claude on‑premises via AWS-2026-12-06T06:04:49.457Z",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "trending",
    "text": "Anthropic Claude on‑premises via AWS",
    "target": {
      "page": "trending",
      "name": "Anthropic Claude on‑premises via AWS"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "issue-OpenAI, Anthropic-New cryptography vulnerabilities discovered in OpenAI and Anthropic models-2026-12-06T06:04:49.457Z",
    "date": "2026-12-06T06:04:49.457Z",
    "type": "issue",
    "text": "OpenAI, Anthropic: New cryptography vulnerabilities discovered in OpenAI and Anthropic models",
    "target": {
      "page": "issues",
      "key": "OpenAI, Anthropic|New cryptography vulnerabilities discovered in OpenAI and Anthropic models"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-136",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "update",
    "text": "Meltwater: Instagram engagement metrics added to Klear",
    "target": {
      "page": "updates",
      "id": 136
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-137",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "update",
    "text": "Semrush: Keyword API v4 launched",
    "target": {
      "page": "updates",
      "id": 137
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-138",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "update",
    "text": "Siftsy: Broader email customization capabilities",
    "target": {
      "page": "updates",
      "id": 138
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-139",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "update",
    "text": "Siftsy: Improved document‑deletion responsiveness for high‑task documents",
    "target": {
      "page": "updates",
      "id": 139
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-140",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "update",
    "text": "Siftsy: Signing experience UI enhancements for multi‑screen usability",
    "target": {
      "page": "updates",
      "id": 140
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-141",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "update",
    "text": "ChatGPT: GPT‑6.2 rolls out in the Chat tab for Plus, Pro, Business and Enterprise tiers",
    "target": {
      "page": "updates",
      "id": 141
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-142",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "update",
    "text": "VwD: New filter dimensions added to Creator Discovery",
    "target": {
      "page": "updates",
      "id": 142
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-143",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "update",
    "text": "VwD: Creator Discovery supports search across 2.5M+ creators",
    "target": {
      "page": "updates",
      "id": 143
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "upd-144",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "update",
    "text": "VwD: First five Discovery searches are free",
    "target": {
      "page": "updates",
      "id": 144
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-GPT-6 protein‑design capability-2026-11-29T05:53:52.162Z",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "trending",
    "text": "GPT-6 protein‑design capability",
    "target": {
      "page": "trending",
      "name": "GPT-6 protein‑design capability"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-Astra planetary‑search tool-2026-11-29T05:53:52.162Z",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "trending",
    "text": "Astra planetary‑search tool",
    "target": {
      "page": "trending",
      "name": "Astra planetary‑search tool"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-Direct messaging app-2026-11-29T05:53:52.162Z",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "trending",
    "text": "Direct messaging app",
    "target": {
      "page": "trending",
      "name": "Direct messaging app"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-Trusted Enterprise Data integration with Microsoft Copilot, Foundry, and Fabric-2026-11-29T05:53:52.162Z",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "trending",
    "text": "Trusted Enterprise Data integration with Microsoft Copilot, Foundry, and Fabric",
    "target": {
      "page": "trending",
      "name": "Trusted Enterprise Data integration with Microsoft Copilot, Foundry, and Fabric"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-GPT-6.2 Sol and GPT-6.2 Astra in Microsoft Copilot-2026-11-29T05:53:52.162Z",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "trending",
    "text": "GPT-6.2 Sol and GPT-6.2 Astra in Microsoft Copilot",
    "target": {
      "page": "trending",
      "name": "GPT-6.2 Sol and GPT-6.2 Astra in Microsoft Copilot"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-ChatGPT merges Chat and Work modes-2026-11-29T05:53:52.162Z",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "trending",
    "text": "ChatGPT merges Chat and Work modes",
    "target": {
      "page": "trending",
      "name": "ChatGPT merges Chat and Work modes"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-Muse AI assistant in Instagram DMs-2026-11-29T05:53:52.162Z",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "trending",
    "text": "Muse AI assistant in Instagram DMs",
    "target": {
      "page": "trending",
      "name": "Muse AI assistant in Instagram DMs"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "trend-Pinterest parental AI‑content limits for teens-2026-11-29T05:53:52.162Z",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "trending",
    "text": "Pinterest parental AI‑content limits for teens",
    "target": {
      "page": "trending",
      "name": "Pinterest parental AI‑content limits for teens"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "issue-ChatGPT-Heavy ChatGPT users may hit limits sooner as OpenAI merges Chat and Work-2026-11-29T05:53:52.162Z",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "issue",
    "text": "ChatGPT: Heavy ChatGPT users may hit limits sooner as OpenAI merges Chat and Work",
    "target": {
      "page": "issues",
      "key": "ChatGPT|Heavy ChatGPT users may hit limits sooner as OpenAI merges Chat and Work"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  },
  {
    "id": "issue-Character.AI-Character.AI’s plan to auction off users’ private chats challenged by state AGs-2026-11-29T05:53:52.162Z",
    "date": "2026-11-29T05:53:52.162Z",
    "type": "issue",
    "text": "Character.AI: Character.AI’s plan to auction off users’ private chats challenged by state AGs",
    "target": {
      "page": "issues",
      "key": "Character.AI|Character.AI’s plan to auction off users’ private chats challenged by state AGs"
    },
    "source": "scan",
    "runType": "Automatic (weekly)"
  }
]; // written by scripts/scan.mjs and scripts/inbox.mjs — do not edit by hand
