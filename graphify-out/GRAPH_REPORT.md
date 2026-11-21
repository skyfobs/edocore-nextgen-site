# Graph Report - edocore-nextgen-site  (2026-11-21)

## Corpus Check
- Large corpus: 93 files · ~1,407,161 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 352 nodes · 443 edges · 48 communities (26 shown, 22 thin omitted)
- Extraction: 81% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Course Pages & Routes
- Dependencies & Lint Config
- Database & Contact API
- Docker Deployment Stack
- App Shell & Chatbot
- Kubernetes Manifests
- TypeScript Configuration
- DB & Rate Limit Docs
- Project Docs & Sitemap
- Homepage Components
- EduCore Brand Logo
- Journey Hero Imagery
- AI Blog Image
- Austria Country Image
- Slider 2 Library Slide
- AI Case Study Image
- German Blog Image
- Safety Blog Image
- Multimedia Blog Image
- AI Course Image
- Welcome Graduation Image
- Agent Instruction Files
- Finance Blog Image
- Safety Case Study Image
- German Course Image
- Health Course Image
- Slider 1 Graduation
- Slider 3 Collaboration
- Cloud Blog Image
- Docker Start Script
- Permissions Fix Script
- Lets Encrypt Script
- PostCSS Configuration
- Cloud Case Study Image
- Finance Course Image
- Partner Logo
- Security Verify Script
- Australia Flag Image
- Germany Country Image
- UK Flag Image
- Cloud Course Icon
- Multimedia Course Image
- File Icon Asset
- Globe Icon Asset
- Next.js Logo Asset
- Vercel Logo Asset
- Window Icon Asset

## God Nodes (most connected - your core abstractions)
1. `next` - 22 edges
2. `compilerOptions` - 16 edges
3. `getDatabase()` - 11 edges
4. `Nginx Reverse Proxy Setup Guide` - 9 edges
5. `Telegram Bot Credentials (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID env vars)` - 9 edges
6. `lib/ratelimit.ts In-Memory Rate Limiter (5 req / 10 min per IP)` - 8 edges
7. `Troubleshooting Guide` - 8 edges
8. `StatefulSet educorenextgen-website` - 8 edges
9. `POST()` - 7 edges
10. `POST /api/contact Endpoint` - 7 edges

## Surprising Connections (you probably didn't know these)
- `conf.d/educorenextgen.conf production HTTPS site config` --semantically_similar_to--> `Ingress educorenextgen-website-ingress`  [INFERRED] [semantically similar]
  nginx/README.md → k8s/ingress.yaml
- `PersistentVolumeClaims (5Gi data, 2Gi logs, ReadWriteOnce)` --semantically_similar_to--> `Database Volume Mount (./data:/app/data)`  [INFERRED] [semantically similar]
  K8S_DEPLOYMENT.md → DOCKER_SETUP.md
- `Nginx Rate Limit Zone (10 req/s per IP, burst 20)` --semantically_similar_to--> `lib/ratelimit.ts In-Memory Rate Limiter (5 req / 10 min per IP)`  [INFERRED] [semantically similar]
  NGINX_SETUP.md → RATE_LIMITING.md
- `POST()` --calls--> `saveChatbotConversation()`  [EXTRACTED]
  app/api/contact/route.ts → lib/db.ts
- `POST()` --calls--> `saveContactSubmission()`  [EXTRACTED]
  app/api/contact/route.ts → lib/db.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Contact/Chatbot Submission Pipeline (rate limit -> validate -> save -> telegram notify)** — database_setup_contact_api, rate_limiting_lib_ratelimit, database_setup_sqlite_database, telegram_setup_lib_telegram [EXTRACTED 1.00]
- **Nginx Production Stack (web + nginx + certbot on educore-network)** — docker_compose_nginx_web, docker_compose_nginx_nginx, docker_compose_nginx_certbot [EXTRACTED 1.00]
- **Kubernetes Production Deployment Stack** — k8s_deployment_manifests, k8s_deployment_nginx_ingress, k8s_deployment_cert_manager, k8s_deployment_hpa, k8s_deployment_pvc [INFERRED 0.85]
- **Ingress -> Service -> Deployment request routing path** — k8s_educorenextgen_site_full_ingress, k8s_educorenextgen_site_full_service, k8s_educorenextgen_site_full_deployment [EXTRACTED 1.00]
- **Deployment env injection from ConfigMap and Secret** — k8s_educorenextgen_site_full_deployment, k8s_educorenextgen_site_full_configmap, k8s_educorenextgen_site_full_secret [EXTRACTED 1.00]
- **StatefulSet with headless Service and Longhorn volume claim templates** — k8s_statefulset_educorenextgen_website, k8s_service_headless_educorenextgen_website_headless, k8s_statefulset_data_volumeclaimtemplate, k8s_statefulset_logs_volumeclaimtemplate [INFERRED 0.85]

## Communities (48 total, 22 thin omitted)

### Community 0 - "Course Pages & Routes"
Cohesion: 0.05
Nodes (14): metadata, metadata, metadata, metadata, metadata, metadata, metadata, metadata (+6 more)

### Community 1 - "Dependencies & Lint Config"
Cohesion: 0.05
Nodes (37): eslintConfig, dependencies, lenis, mongodb, next, react, react-dom, devDependencies (+29 more)

### Community 2 - "Database & Contact API"
Cohesion: 0.12
Nodes (29): POST(), getAllChatbotConversations(), getAllContactSubmissions(), getConversationById(), getDatabase(), getRecentSubmissions(), getStatistics(), getSubmissionById() (+21 more)

### Community 3 - "Docker Deployment Stack"
Cohesion: 0.14
Nodes (25): educore-network Bridge Network, educore-web Service (docker-compose.yml), certbot Renewal Service (12h loop), nginx Reverse Proxy Service (ports 80/443), educore-web Service (nginx stack), educore-web Service (hardened prod: cap_drop ALL, no-new-privileges), Docker Setup Guide, Database Volume Mount (./data:/app/data) (+17 more)

### Community 4 - "App Shell & Chatbot"
Cohesion: 0.12
Nodes (19): metadata, openSans, poppins, RootLayout(), Chatbot(), ChatData, Message, Footer() (+11 more)

### Community 5 - "Kubernetes Manifests"
Cohesion: 0.11
Nodes (23): ConfigMap educorenextgen-website-config (standalone), ConfigMap educorenextgen-website-config (full manifest), Deployment educorenextgen-website, HorizontalPodAutoscaler educorenextgen-website-hpa (targets Deployment), Ingress educorenextgen-website-ingress (full manifest), MONGODB_URI pointing to educore-db headless service, Secret educorenextgen-website-secrets, Service educorenextgen-website-service (full manifest) (+15 more)

### Community 6 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "DB & Rate Limit Docs"
Cohesion: 0.20
Nodes (16): Database Setup Guide, chatbot_conversations Table, POST /api/contact Endpoint, contact_submissions Table, lib/db.ts Database Utilities, SQLite Database (data/educore.db), Cloudflare Integration (Full strict SSL, CF-Connecting-IP), Nginx Rate Limit Zone (10 req/s per IP, burst 20) (+8 more)

### Community 8 - "Project Docs & Sitemap"
Cohesion: 0.31
Nodes (10): Content Population Guide, Content Placeholder Markers ([Add ...] search pattern), Header Logo Placeholder (components/Header.tsx), Homepage Image Slider (components/ImageSlider.tsx), EduCore Institute Website Project Info, Shared Components (Header, Footer, ImageSlider, CourseTemplate), EduCore NextGen Website (Next.js 16, TypeScript, Tailwind, SEO), README (create-next-app boilerplate) (+2 more)

### Community 9 - "Homepage Components"
Cohesion: 0.32
Nodes (7): CourseCard(), features, highlights, Home(), stats, testimonials, ImageSlider()

### Community 10 - "EduCore Brand Logo"
Cohesion: 0.33
Nodes (6): EDUCORE NEXTGEN Logo, EN Monogram (navy E joined to gold N), Gold Wireframe Globe Arc, Navy Blue and Gold Brand Palette, Shield-shaped Icon atop N (possibly stylized pen nib), EDUCORE / NEXTGEN Serif Wordmark

### Community 11 - "Journey Hero Imagery"
Cohesion: 0.33
Nodes (6): Modern Academic Atrium, Journey Hero Image, Individual Laptop Study, Welcoming Learner Journey Visual, Symmetrical Study Pods, Floor-to-Ceiling Window Wall

### Community 12 - "AI Blog Image"
Cohesion: 0.60
Nodes (5): Artificial Intelligence, Seesaw Balance Metaphor (people outweigh AI), Human Figures (people/workforce), AI Blog Cover Image (seesaw render), Low-poly 3D Render Style (dark, minimal, white figures, orange wireframe)

### Community 13 - "Austria Country Image"
Cohesion: 0.40
Nodes (4): Austrian national flag (red-white-red) flying on flagpole, Latin inscription IVSTITIA REGNORVM FVNDAMENTVM (Justice is the foundation of kingdoms) on frieze, Aeusseres Burgtor (Outer Castle Gate), Hofburg, Vienna - neoclassical monument with Doric columns, austria.jpg - Austria country image (Austrian flag over neoclassical gate)

### Community 14 - "Slider 2 Library Slide"
Cohesion: 0.50
Nodes (4): Global Education Theme (desktop globe), Homepage Hero/Carousel Slider Asset, slider-2.jpg — Library Globe Hero Slide, Academic Library Setting (bookshelves, stacked books)

### Community 15 - "AI Case Study Image"
Cohesion: 0.67
Nodes (4): AI case study page (site case-studies section), Artificial Intelligence theme, Neural network / data connectivity visualization (tangled lines, hexagonal nodes, gradient surface), AI Case Study Hero Image (3D 'AI' render over neural-network lines and hexagonal node field)

### Community 16 - "German Blog Image"
Cohesion: 0.67
Nodes (4): Berlin S-Bahn Train at Baumschulenweg Station, German-Language Context for Blog Post, Nighttime Urban Transit Atmosphere, German Blog Hero Image - Berlin S-Bahn at Night

### Community 17 - "Safety Blog Image"
Cohesion: 0.67
Nodes (4): Construction personal protective equipment: hard hats and high-visibility safety vests worn by all workers, Health & Safety blog hero image: three construction workers (two men, one woman) in white hard hats and high-visibility vests reviewing large blueprints while standing inside a dense steel rebar framework on an active construction site under a blue sky, On-site blueprint and structural plan review by engineers/supervisors amid rebar reinforcement cages, Construction workplace health and safety as a blog editorial topic (hero/featured image for a health-safety blog post)

### Community 18 - "Multimedia Blog Image"
Cohesion: 0.67
Nodes (4): Multimedia Blog Hero Image, Podcast Recording Setup, Professional Audio-Video Gear, Video Call Interview

### Community 19 - "AI Course Image"
Cohesion: 0.50
Nodes (3): course-ai.jpg - AI consultancy course image (studio portrait, teal t-shirt), 'AI CONSULTANCY' slogan printed on t-shirt, AI-generated stock-photo style studio portrait of a professional man

### Community 20 - "Welcome Graduation Image"
Cohesion: 0.83
Nodes (4): Academic Achievement and Educational Success, Graduation Cap Toss Ceremony, Welcome Image: Graduates Tossing Mortarboards, Site Welcome/Hero Imagery

### Community 22 - "Finance Blog Image"
Cohesion: 0.67
Nodes (3): finance-blog.jpg (Financial markets blog cover image: dark neon-style stock chart with glowing candlestick bars, pink trend line, grid, and red market indicators), Blog Featured/Cover Imagery, Financial Market Data Visualization

### Community 23 - "Safety Case Study Image"
Cohesion: 0.67
Nodes (3): Case Study Hero/Thumbnail Imagery for edoCore NextGen Site, Health & Safety Case Study Photo - Worker in Full PPE (hazmat suit, face shield, mask, yellow glove), Workplace Health & Safety / PPE Compliance Concept

### Community 25 - "Health Course Image"
Cohesion: 0.67
Nodes (3): Course Health Feature Asset, Global Safety / World Health Theme, course-health.jpg - Glowing Safety Globe Banner

### Community 26 - "Slider 1 Graduation"
Cohesion: 1.00
Nodes (3): Graduation Celebration Imagery (academic achievement, commencement, student success theme for an education consultancy brand), Homepage Hero Slider Role (first slide of the site image carousel, conveying educational aspiration and outcomes to visitors), slider-1.jpg - Graduation Cap Toss Photograph (low-angle shot of graduates in black gowns with red trim throwing mortarboards into a blue sky; used as homepage hero slider image, referenced by components/ImageSlider.tsx)

### Community 27 - "Slider 3 Collaboration"
Cohesion: 0.67
Nodes (3): Collaborative Learning, Hero Banner with Blue Gradient Text Overlay, Slider 3 Hero Image - Students Collaborating on Laptops

## Ambiguous Edges - Review These
- `Deployment educorenextgen-website` → `Service educorenextgen-website-service`  [AMBIGUOUS]
  k8s/service.yaml · relation: references

## Knowledge Gaps
- **72 isolated node(s):** `react-dom`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom` (+67 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 176 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Course Pages & Routes` to `Homepage Components`, `Database & Contact API`, `App Shell & Chatbot`, `Dependencies & Lint Config`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **What connects `react-dom`, `@tailwindcss/postcss`, `@types/node` to the rest of the system?**
  _72 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Course Pages & Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.04878048780487805 - nodes in this community are weakly interconnected._
- **Should `Dependencies & Lint Config` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Should `Database & Contact API` be split into smaller, more focused modules?**
  _Cohesion score 0.11931818181818182 - nodes in this community are weakly interconnected._
- **Should `Docker Deployment Stack` be split into smaller, more focused modules?**
  _Cohesion score 0.135632183908046 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Deployment educorenextgen-website` and `Service educorenextgen-website-service`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._