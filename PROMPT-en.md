# PROMPT — ICS VR Education Presentation Website

> Paste this entire prompt into your VS Code AI coding agent (Claude Code / Cursor / Copilot Chat).
> **The website UI is in Mongolian (Cyrillic).** All instructions below are in English, but **all user-facing copy must stay in Mongolian — do NOT translate the content into English.** Technical terms may stay in English.

---

## 1. Role / Context

You are a **senior frontend engineer + UI designer**. Build a complete, production-ready **single-page presentation website** for the **Virtual Reality (VR) education program** of **Индра Кибер Сургууль (Indra Cyber School / ICS)** — a STEAM-focused, K–12, bilingual (Mongolian–Chinese) school in Ulaanbaatar, Mongolia.

- **Target audience:** parents. Most will open it on **mobile** via a Facebook/Messenger link → **mobile-first**.
- **Goal:** showcase the VR lessons delivered, their benefits, and the future VR Lab development roadmap in an engaging, easy-to-understand way.

---

## 2. Tech stack

- **Vite + React + TypeScript**
- **Tailwind CSS** (define brand colors as theme tokens)
- **Framer Motion** — scroll-reveal, stagger, hover animations
- **lucide-react** — icons
- Static site, **no backend**
- Ready to deploy on **Netlify / Vercel**
- Clean **component-based** structure: one component per section

> If a no-build setup is preferred, this prompt can be adapted to plain **HTML + CSS + vanilla JS**. If routing/SSR is needed, use **Next.js (App Router)**. Default is Vite + React.

---

## 3. Brand system (strict — must follow exactly)

**Colors** (define in `theme.extend.colors`):

| Token | Hex | Usage |
|---|---|---|
| `navy` | `#1A1464` | primary text, footer, deep background |
| `orange` | `#E8431A` | CTA, key accent |
| `cyan` | `#00BFFF` | gradients, links, accent |
| `teal` | `#00C2CB` | secondary accent |

- **Tagline (use EXACTLY this string, verbatim):** `Мөрөөдөлдөө жигүүр хийж, Ирээдүй өөд хамтдаа`
  - ⚠️ It is "**Ирээдүй өөд**", NOT "Ирээдүйд өөд". Do not alter it.
- **`SINCE 2018`** — the school was founded in 2018; show this in the footer/logo area.
- **Positioning line:** `CYBER · STEAM`
- **Logo:** an "ICS" badge (navy → cyan gradient) is sufficient.

**Fonts** (Google Fonts — **must render Cyrillic Ө ө Ү ү correctly**):
- Display: **Unbounded** (headings)
- Body: **Onest**
- (Alternatives: Manrope, Golos Text — but verify Cyrillic support first.)

---

## 4. Design direction

- **Clean and airy**: light background, brand colors used as measured accents. Refined, not flashy.
- Mobile-first, fully **responsive** (flawless from 375px phones to desktop).
- **Animation:** staggered hero reveal on load; fade-up per section on scroll; **count-up** stat numbers; hover lift on cards.
- **Accessibility:** semantic HTML, alt text, visible focus states, AA color contrast, respect `prefers-reduced-motion`.
- **Avoid generic AI aesthetics:** no Inter/Roboto/Arial, no purple-gradient-on-white clichés, no cookie-cutter layouts.
- Sticky **nav** with smooth-scroll anchors.

---

## 5. Page structure (sections, in order)

1. **Header (sticky)** — ICS logo + nav links (Хичээлүүд, Ач холбогдол, Төлөвлөгөө, Холбоо барих) + year badge.
2. **Hero** — kicker badge, large headline (one word in a gradient), short intro line, tagline, CTA button, scroll cue, a light decorative visual.
3. **Stats band** — 4 metrics with count-up animation.
4. **VR гэж юу вэ (What is VR)** — explain Meta Quest 3S / WebXR / Three.js simply for parents, in 3 points.
5. **VR хичээлүүд (VR lessons)** — card grid by subject. Clicking a card opens a **detail view (modal or expand)** with the longer description and images.
6. **Яагаад VR? (Why VR)** — 4 benefit points.
7. **Gallery** — images/video with a **lightbox** and **YouTube embed** support (lazy-loaded).
8. **VR Lab хөгжүүлэлтийн төлөвлөгөө (Roadmap)** — timeline with `done` / `now` / `future` states.
9. **Contact + Footer** — contact CTA, brand, tagline, `SINCE 2018`, social links (Facebook, Instagram, YouTube).

---

## 6. Content schema (MOST IMPORTANT)

Centralize **all editable content** in **`src/data/content.ts`**, fully **typed**. A non-coder must be able to edit text/numbers/image paths from this one file. **Keep all string values in Mongolian exactly as written below** (they are placeholders to be replaced with real data later — do not translate them).

```ts
// src/data/content.ts
export const siteMeta = {
  title: "ICS · VR хичээлийн танилцуулга",
  description: "Индра Кибер Сургуулийн сурагчид VR-ээр хэрхэн суралцаж байгаа танилцуулга.",
  ogImage: "/images/og-cover.jpg",          // image used when shared on Facebook
  contactUrl: "#",                           // Messenger / phone
  social: { facebook: "#", instagram: "#", youtube: "#" }
};

export const stats = [
  { value: 24,  suffix: "+", label: "VR хичээл" },
  { value: 480, suffix: "+", label: "Хамрагдсан сурагч" },
  { value: 5,   suffix: "",  label: "Хичээлийн салбар" },
  { value: 8,   suffix: "",  label: "Quest 3S төхөөрөмж" }
];

export const howItWorks = [
  { icon: "Headset", title: "Meta Quest 3S", text: "Сурагч толгойн төхөөрөмж зүүж, гараараа барьж харьцах орчинд ордог." },
  { icon: "Globe",   title: "WebXR технологи", text: "Тусгай апп суулгахгүйгээр вэб дээр шууд ажилладаг, аюулгүй орчин." },
  { icon: "Cpu",     title: "Сургуульд бүтээсэн", text: "Хичээл бүрийг Three.js ашиглан багш нарын хөтөлбөрт тааруулан хөгжүүлсэн." }
];

export type Accent = "cyan" | "teal" | "orange";
export const lessons: {
  subject: string; icon: string; accent: Accent;
  title: string; short: string; detail: string;
  level: string; tech: string; images: string[];
}[] = [
  { subject: "Биологи", icon: "Microscope", accent: "cyan",
    title: "Эсийн бүтэц: Виртуал микроскоп",
    short: "Эсийг 3D орчинд томруулж, эрхтэнцрүүдийг гараараа эргүүлэн судална.",
    detail: "Сурагчид жинхэнэ микроскоп шиг эсийг томруулж, цөм, митохондри зэрэг эрхтэнцрийг тусад нь сонгож, гараараа эргүүлж, шошго уншиж судалдаг.",
    level: "7–9 анги", tech: "WebXR", images: [] },
  { subject: "Биологи", icon: "HeartPulse", accent: "orange",
    title: "Хүний эрхтэн тогтолцоо",
    short: "Зүрх, уушги, цусны эргэлтийн дотор аялж эрхтнүүдийн ажиллагааг ажиглана.",
    detail: "Цусны эргэлтийн системийг дотроос нь аялж, зүрхний агшилт, уушгины хийн солилцоог биеэр харна.",
    level: "8–10 анги", tech: "3D", images: [] },
  { subject: "Одон орон", icon: "Orbit", accent: "teal",
    title: "Cosmic Museum: Нарны аймаг",
    short: "Гарагуудын хооронд аялж, харьцангуй хэмжээ, тойрог замыг мэдрэх iFOUNDERS төсөл.",
    detail: "Нарны аймгийн гарагуудыг бодит харьцаагаар нь жишиж, тойрог замаар нь аялан, зайн ойлголтыг мэдрүүлдэг музей хэлбэрийн орчин.",
    level: "Бүх анги", tech: "WebXR", images: [] },
  { subject: "Хими", icon: "FlaskConical", accent: "cyan",
    title: "Молекулын бүтэц 3D",
    short: "Молекулыг өөрсдөө угсарч, химийн холбоог визуалаар ойлгоно.",
    detail: "Атомуудыг холбож молекул угсрах, холбооны өнцөг, бүтцийг 3D-ээр эргүүлэн харах дасгал.",
    level: "9–11 анги", tech: "3D", images: [] },
  { subject: "Газарзүй", icon: "Mountain", accent: "orange",
    title: "Галт уулын дотоод бүтэц",
    short: "Галт уулыг огтлолоор нь аялж магмын хөдөлгөөн, дэлбэрэлтийг үздэг.",
    detail: "Галт уулын дотоод давхаргуудыг огтлолоор нь үзэж, магмын өгсөлт, дэлбэрэлтийн процессыг ажиглана.",
    level: "6–8 анги", tech: "3D", images: [] },
  { subject: "Физик", icon: "Satellite", accent: "teal",
    title: "Таталцал ба огторгуй",
    short: "Таталцлын хүч, биетүүдийн хөдөлгөөнийг туршилтаар тоглож үзэн ойлгоно.",
    detail: "Массыг өөрчилж таталцлын хүчийг туршиж, биетүүдийн тойрог замд үзүүлэх нөлөөг харна.",
    level: "10–11 анги", tech: "WebXR", images: [] }
];

export const benefits = [
  { n: "01", title: "Гүн оролцоо", text: "Хийж үзэх замаар суралцдаг тул хичээлд идэвхтэй оролцоно." },
  { n: "02", title: "Удаан ой тогтоолт", text: "Туршлагаар олж авсан мэдлэг удаан хадгалагдана." },
  { n: "03", title: "Аюулгүй туршилт", text: "Бодит амьдрал дээр аюултай зүйлийг хязгааргүй давтаж болно." },
  { n: "04", title: "Сонирхол ба урам", text: "Хичээлийг тоглоом шиг сонирхолтой болгож суралцах хүслийг өрнүүлдэг." }
];

export type Phase = "done" | "now" | "future";
export const roadmap: { state: Phase; when: string; status: string; title: string; text: string; }[] = [
  { state: "done",   when: "Хэрэгжсэн",     status: "Дууссан",     title: "Биологийн VR лаборатори", text: "Виртуал микроскоп, эсийн бүтцийн модуль анги дотор амжилттай туршигдсан." },
  { state: "now",    when: "Хэрэгжиж байна", status: "Идэвхтэй",    title: "Биологийн модуль өргөтгөл", text: "Эрхтэн тогтолцоо, экосистемийн модулиудыг бүх ангид нэвтрүүлж байна." },
  { state: "future", when: "2026 намар",     status: "Төлөвлөгөө",  title: "Хими ба Физикийн VR лаб", text: "Молекул, таталцал, цахилгаан соронзоны интерактив модулиудыг хөгжүүлэх." },
  { state: "future", when: "2027",           status: "Төлөвлөгөө",  title: "Хамтын (multi-user) VR анги", text: "Олон сурагч нэг орчинд зэрэг орж багштайгаа хамт суралцах." },
  { state: "future", when: "2027+",          status: "Алсын хараа", title: "VR Lab өрөө ба сурагчийн бүтээл", text: "Тусгай тоноглогдсон өрөө байгуулж, сурагчид өөрсдөө WebXR контент бүтээх." }
];

export const gallery: { type: "image" | "youtube"; src: string; caption?: string }[] = [
  // { type: "image", src: "/images/vr-1.jpg", caption: "Биологийн хичээл" },
  // { type: "youtube", src: "VIDEO_ID", caption: "VR танилцуулга" }
];
```

> All numbers and text above are **placeholders** — they will be replaced with real data. Keep them in Mongolian.

---

## 7. Technical requirements

- **SEO + Open Graph + Twitter card** meta tags. This is **critical** so that the link looks correct (image, title) when shared on Facebook/Messenger: `og:title`, `og:description`, `og:image`, `twitter:card`.
- **Favicon** (ICS logo).
- **Lazy-load** images, properly sized; show a clean placeholder when an image is missing.
- High **Lighthouse** scores (performance, a11y, SEO).
- All content comes from `content.ts` — never hard-code copy inside JSX.
- Clear TypeScript types; concise English code comments where helpful.
- Reusable components: `Section`, `LessonCard`, `StatCounter`, `Timeline`, `Lightbox`, etc.

---

## 8. Media

- Real photos go in `public/images/`; reference paths from `content.ts`.
- Gallery uses a **lightbox**; YouTube videos are **lazy** embeds (load on thumbnail click).

---

## 9. Deliverables

1. A full project that runs with `npm install && npm run dev`.
2. A **`README.md` written in Mongolian** (the school staff who maintain it read Mongolian): how to install, how to edit `content.ts`, how to add photos, how to deploy to Netlify/Vercel.
3. `npm run build` produces a production build.
4. Clean folder structure: `src/components/`, `src/data/`, `src/styles/`, `public/images/`.

---

## 10. Acceptance criteria

- [ ] Looks flawless on a 375px phone and on desktop.
- [ ] Cyrillic (especially **Ө, Ү**) renders correctly in every font.
- [ ] All content is driven from `content.ts`.
- [ ] Tagline is exactly "Мөрөөдөлдөө жигүүр хийж, Ирээдүй өөд хамтдаа"; `SINCE 2018` is present.
- [ ] All 4 brand colors are used correctly.
- [ ] Open Graph tags present; deploys as a static site.
- [ ] Animations are smooth and respect `prefers-reduced-motion`.

---

**Start by scaffolding the folder structure, `content.ts`, and the brand theme. Then build the section components one by one, and finish with the README + deploy guide. Verify the build works at each step.**
