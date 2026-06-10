# ICS · VR хичээлийн танилцуулга вэбсайт

Индра Кибер Сургуулийн (ICS) **Виртуал бодит байдлын (VR) боловсролын хөтөлбөр**-ийн
танилцуулга — эцэг эхэд зориулсан, гар утсанд тохирсон нэг хуудас вэбсайт.

> **Технологи:** Vite + React + TypeScript + Tailwind CSS + Framer Motion,
> Lenis (зөөлөн гүйлгэлт), Three.js + React-Three-Fiber + drei (3D hero).
> Backend ашиглахгүй, бүхэлдээ статик сайт тул Netlify/Vercel дээр шууд тавьж болно.
>
> 🎨 **Дизайн:** «Immersive Futurism» — харанхуй, гүн орон зайн (VR) сэдэвт,
> гэрэлт accent, glass гадаргуу, баялаг хөдөлгөөнтэй.

---

## 1. Шаардлага

- **Node.js 18 ба түүнээс дээш** хувилбар суусан байх ёстой.
  Шалгах: терминал дээр `node -v` гэж бичнэ.
- Node суулгаагүй бол [nodejs.org](https://nodejs.org) хаягаас татаж суулгана.

---

## 2. Эхлүүлэх (компьютер дээрээ ажиллуулах)

Төслийн хавтас дотор терминал нээгээд дараах командуудыг бичнэ:

```bash
# 1) Хэрэгтэй сангуудыг суулгах (анх нэг удаа)
npm install

# 2) Хөгжүүлэлтийн горимд ажиллуулах
npm run dev
```

Дараа нь браузер дээрээ **http://localhost:5173** хаягийг нээнэ.
Файл засах бүрт хуудас автоматаар шинэчлэгдэнэ.

Бусад командууд:

```bash
npm run build     # Production хувилбар (dist/ хавтас үүснэ)
npm run preview   # Build хийсэн хувилбарыг шалгах
```

---

## 3. ⭐ Текст, тоо, зураг засах — `src/data/content.ts`

**Сайтын бүх агуулга ганц файлд төвлөрсөн:** [`src/data/content.ts`](src/data/content.ts).
Кодчилол мэдэхгүй ч энэ файлын **хашилт (`"..."`) доторх текстийг** солиход л
сайт дээрх агуулга өөрчлөгдөнө. Бусад файлд гар хүрэх шаардлагагүй.

Файл доторх үндсэн хэсгүүд:

| Хувьсагч | Юу засах вэ |
|---|---|
| `siteMeta` | Сайтын гарчиг, тайлбар, холбоо барих линк, сошиал хаягууд |
| `brand` | Сургуулийн нэр, уриа (tagline), `SINCE 2018` |
| `nav` | Дээд талын цэсний линкүүд |
| `hero` | Нүүр хэсгийн гарчиг, танилцуулга өгүүлбэр, товчлуурын текст |
| `stats` | 4 тоон үзүүлэлт (count-up анимацтай) |
| `howItWorks` | "VR гэж юу вэ" — 3 тайлбар цэг |
| `lessons` | VR хичээлүүдийн жагсаалт (карт бүр) |
| `benefits` | "Яагаад VR?" — 4 ач холбогдол |
| `gallery` | Зураг, YouTube видеоны жагсаалт |
| `roadmap` | VR Lab хөгжүүлэлтийн төлөвлөгөө (timeline) |
| `contact` | Холбоо барих хэсгийн текст, утас, хаяг |
| `footer` | Хөлийн тайлбар, зохиогчийн эрхийн мөр |

### Жишээ: уриаг (tagline) солих

`content.ts` доторх `brand` хэсгээс:

```ts
tagline: "Мөрөөдөлдөө жигүүр хийж, Ирээдүй өөд хамтдаа",
```

> ⚠️ Уриаг яг хэвээр нь үлдээнэ үү: **"Ирээдүй өөд"** (NOT "Ирээдүйд өөд").

### Жишээ: тоон үзүүлэлт солих

```ts
export const stats = [
  { value: 24,  suffix: "+", label: "VR хичээл" },          // 24+ → тоог нь солино
  { value: 480, suffix: "+", label: "Хамрагдсан сурагч" },
  ...
];
```

### Жишээ: шинэ VR хичээл нэмэх

`lessons` жагсаалтад шинэ блок хуулж нэмнэ:

```ts
{
  subject: "Хими",                    // салбар
  icon: "FlaskConical",               // дүрс (доорх жагсаалтаас сонгоно)
  accent: "cyan",                     // өнгө: "cyan" | "teal" | "orange"
  title: "Хичээлийн нэр",
  short: "Картан дээр харагдах богино тайлбар.",
  detail: "Дэлгэрэнгүй цонхонд харагдах урт тайлбар.",
  level: "9–11 анги",
  tech: "WebXR",
  // Зураг/видео нэмэх (заавал биш) — дэлгэрэнгүйг §4-өөс үзнэ үү:
  media: [
    { kind: "image", publicId: "ics-vr/himi/cls-01", alt: "Химийн VR хичээл" },
    { kind: "video", youtubeId: "AbCdEfGhIjK", title: "Молекул угсрах VR" },
  ],
},
```

**Боломжтой дүрсний нэрс** (`icon`): `Headset`, `Globe`, `Cpu`, `Microscope`,
`HeartPulse`, `Orbit`, `FlaskConical`, `Mountain`, `Satellite`, `Atom`.
Шинэ дүрс нэмэх бол [`src/lib/icons.ts`](src/lib/icons.ts) файлд бүртгэнэ
(дүрсний бүх нэрийг [lucide.dev/icons](https://lucide.dev/icons) дээрээс үзнэ).

---

## 4. 📷🎬 Зураг ба видео нэмэх (Cloudinary + YouTube)

Хичээл тус бүрийн `media` талбарт нэмнэ; галерей хэсэг хичээлээр нь бүлэглэн
автоматаар харуулна.
- **Зураг → Cloudinary** (AVIF/WebP, responsive, blur-up — гацалтгүй).
- **Видео → YouTube эсвэл Cloudinary** (видео тус бүр сонгоно). Хоёул рестээ
  **цэвэр** (өөрийн poster + брэнд play товч); зөвхөн **дарсны дараа** player
  ачаалагдана. YouTube = үнэгүй/хязгааргүй; Cloudinary = embed хязгаарлалтгүй,
  бүрэн цэвэр.

### 4.0 Эхлэх — Cloudinary "cloud name" (нэг удаа)

1. [cloudinary.com](https://cloudinary.com) дээр **үнэгүй** бүртгэл нээнэ.
2. Dashboard дээрх **Cloud name**-ээ хуулна.
3. [`src/lib/cld.ts`](src/lib/cld.ts) доторх `CLOUD`-д бичнэ:
   ```ts
   export const CLOUD: string = "tани-cloud-name";
   ```
> Cloud name тохируулаагүй бол сайт зургийн оронд цэвэрхэн орлуулагч
> (placeholder) харуулна — хэзээ ч эвдэрсэн зураг гарахгүй.

### 4.1 📷 Зураг нэмэх

1. Зургаа Cloudinary руу байршуулна (Dashboard → **Media Library** → Upload).
2. Зургийн **Public ID**-г хуулна (жишээ: `ics-vr/geo-7-2/cls-01`).
3. Тухайн хичээлийн `media`-д нэмнэ:
   ```ts
   { kind: "image", publicId: "ics-vr/geo-7-2/cls-01", alt: "Богино тайлбар (монголоор)" },
   ```
> **Дахин build хийх шаардлагагүй** — Public ID-г тавихад л харагдана.
> `alt` нь дэлгэц уншигчид болон SEO-д зориулсан тайлбар, монголоор бичнэ.

### 4.2 🎬 Видео нэмэх (2 сонголт — `provider`-ээр сонгоно)

Видео бүр аль үйлчилгээг ашиглахаа `provider`-ээр сонгоно. Хоёул сайт дээр рестээ
**цэвэр** (poster + брэнд play товч) харагдаж, дарж байж тоглоно.

**A) YouTube** — олон/урт видеонд **үнэгүй, хязгааргүй** (зөвлөмж):
1. [studio.youtube.com](https://studio.youtube.com) руу байршуулна.
2. Visibility → **「Unlisted」** (Private БИШ).
3. Details → Show more → **「Allow embedding」** асаах ✅.
4. **Audience → 「No, it's not made for kids」** (эс бөгөөс embed дээр **Error 153**
   гарч тоглохгүй).
5. 11 тэмдэгт ID-г хуулж нэмнэ:
   ```ts
   { kind: "video", provider: "youtube", youtubeId: "AbCdEfGhIjK", title: "Нэр" },
   ```

**B) Cloudinary native** — **цэвэр, embed хязгаарлалтгүй** (онцгой видео, эсвэл
YouTube embed ажиллахгүй бол):
1. Видео файлаа Cloudinary → **Media Library → Upload**.
2. Видеоны **Public ID**-г хуулж нэмнэ:
   ```ts
   { kind: "video", provider: "cloudinary", publicId: "ics-vr/geo-7-2/video", title: "Нэр" },
   ```
> Cloudinary видеог **1280px-д** хүртэл хязгаарлаж дата хэмнэдэг. Их урт/олон
> видеог **YouTube** дээр тавих нь зардал багатай.

**poster (заавал биш, хоёуланд):** thumbnail-аа өөрийн зургаар тавихыг хүсвэл
Cloudinary **ЗУРГИЙН** public ID нэмнэ:
```ts
{ ..., poster: "ics-vr/geo-7-2/cls-01" },
```
> Видео хоёул зөвхөн **дарсны дараа** ачаалагдана (хуудас хурдан); автоматаар
> тоглохгүй. poster заагаагүй бол: YouTube → өөрийн зураг; Cloudinary → эхний кадр.

### 4.3 ⚠️ Хүүхдийн зураг/видео — заавал дагах дүрэм

- **Эцэг эхийн зөвшөөрөлгүйгээр** сурагчийн зураг/видеог нийтлэхгүй. Татгалзвал
  тухайн медиаг `media`-аас хасна.
- Видеог YouTube дээр **Unlisted** хэвээр үлдээнэ (хайлтад гарахгүй, зөвхөн
  линктэй хүн үзнэ). Зураг Cloudinary дээр, хайлтад индексжихгүй (`noimageindex`).
- Сурагчийн **бүтэн нэрийг** царай таних зургийн хажууд бичихгүй.
- Сурагчийн зургийг хайлтын системд индексжүүлэхгүй тохиргоо асаалттай:
  [`content.ts`](src/data/content.ts) доторх `studentMedia.noindexImages = true`.
  (Маркетингийн хуудас өөрөө индексжсэн хэвээр; зөвхөн зураг индексжихгүй.)
- VR апп (жишээ: National Geographic Explore VR) **дотор** авсан бичлэг тухайн
  аппын дүрэмд захирагдана — сургуулийн **өөрийн ангийн** зураг/бичлэгийг
  голчлон ашиглана.

---

## 5. 🔗 Facebook дээр хуваалцахад харагдах зураг (OG image)

Линкийг Facebook/Messenger дээр хуваалцахад харагдах нүүр зураг.

> **Бэлэн зураг хийгдсэн** — [`public/images/og-cover.jpg`](public/images/) (1200×630)
> аль хэдийн орсон тул линк хуваалцахад шууд харагдана. Доорх алхмууд нь
> зөвхөн **өөрийн зургаар солихыг** хүсвэл хэрэгтэй.

1. **1200 × 630 px** хэмжээтэй зураг бэлдэнэ.
2. Нэрийг нь `og-cover.jpg` болгож [`public/images/`](public/images/) хавтсанд
   хуучин файл дээр нь дарж бичнэ.
3. Загвар болгож [`public/images/og-cover.svg`](public/images/og-cover.svg)-г
   ашиглаж болно (үүнийг JPG болгон экспортолно).

> Мета шошгууд (`og:title`, `og:image` гэх мэт) нь
> [`index.html`](index.html) файлд байрладаг. Гарчиг/тайлбарыг өөрчилбөл
> `index.html` доторх `<meta>` мөрүүдийг мөн шинэчлээрэй.

---

## 6. 🎨 Өнгө, фонт өөрчлөх

- **Брэнд өнгөнүүд:** [`tailwind.config.js`](tailwind.config.js) → `colors`
  (`navy`, `orange`, `cyan`, `teal`).
- **Фонтууд:** гарчигт **Unbounded**, текстэд **Onest** (хоёулаа Кирилл
  Ө, Ү үсгийг зөв харуулдаг). Фонтыг [`index.html`](index.html) доторх
  Google Fonts линкээр ачаалдаг.

---

## 7. 🚀 Интернэтэд байршуулах (Deploy)

Сайт нь статик тул аль ч hosting дээр амархан тавина.

### Netlify (хамгийн хялбар)

1. [netlify.com](https://www.netlify.com) дээр бүртгүүлнэ.
2. **Add new site → Import / Deploy** дарна.
3. Тохиргоо:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Эсвэл `npm run build` хийгээд үүссэн **`dist`** хавтсыг Netlify
   цонх руу чирч (drag & drop) тавьчихад л болно.

### Vercel

1. [vercel.com](https://vercel.com) дээр бүртгүүлнэ.
2. **Add New → Project** → энэ төслийг сонгоно.
3. Vercel нь Vite-г автоматаар таньж тохируулна (Build: `npm run build`,
   Output: `dist`). **Deploy** дарна.

---

## 8. Хавтасны бүтэц

```
.
├─ index.html              # SEO + Open Graph мета шошгууд, фонт
├─ public/
│  ├─ favicon.svg          # ICS лого (browser tab)
│  └─ images/              # ← зургуудаа энд хийнэ
│     └─ og-cover.svg      # хуваалцах нүүр зургийн загвар
├─ src/
│  ├─ data/
│  │  └─ content.ts        # ⭐ БҮХ агуулга энд (текст, тоо, медиа, тохиргоо)
│  ├─ components/          # Хэсэг тус бүрийн компонент
│  │  ├─ Ambient.tsx       # дэвсгэрийн orb/од/grain давхрага
│  │  ├─ SmoothScroll.tsx  # Lenis зөөлөн гүйлгэлт
│  │  ├─ HeroPortal.tsx    # 3D эсвэл fallback сонголт
│  │  ├─ PortalFallback.tsx# хөнгөн CSS/SVG портал
│  │  ├─ three/VrPortal.tsx# WebGL (R3F) портал — lazy
│  │  └─ media/            # ResponsiveImage, LazyVideo, MediaGallery, PhotoLightbox
│  ├─ lib/                 # cld (Cloudinary), дүрс, өнгө, motion, capability, lenis
│  ├─ hooks/               # useTilt, useMagnetic, useAllow3D ...
│  ├─ App.tsx              # Хэсгүүдийн дараалал
│  └─ index.css            # Үндсэн загвар (Tailwind + motion tokens)
├─ tailwind.config.js      # Брэнд өнгө, фонт, shadow/gradient
└─ package.json
```

---

## 9. Түгээмэл асуулт

**Хэсгүүдийн дарааллыг өөрчлөх?**
[`src/App.tsx`](src/App.tsx) доторх компонентуудын дарааллыг солино.

**Шинэ хэсэг нэмэх?**
`src/components/` дотор шинэ компонент үүсгэж, `App.tsx`-д нэмнэ. Агуулгыг нь
`content.ts`-д хадгална.

**Командыг хаанаас бичих вэ?**
Төслийн хавтас (энэ README байгаа газар) дотор терминал/PowerShell нээж бичнэ.

---

## 10. Хөдөлгөөн ба хүртээмж (motion / reduced-motion)

Сайт нь баялаг хөдөлгөөнтэй ч **хэрэглэгчийн төхөөрөмж, тохиргоог хүндэтгэдэг:**

- **Зөөлөн гүйлгэлт (Lenis):** хуудас жигд гүйлгэгдэнэ. Хэрэглэгч системдээ
  *«хөдөлгөөн багасгах» (reduced motion)* асаасан бол энэ унтарч, энгийн хурдан
  гүйлгэлт болно.
- **3D hero (WebGL):** зөвхөн **чадвартай компьютер** дээр (desktop, WebGL дэмждэг,
  reduced-motion унтраалттай) ачаалагдана. Гар утас, сул төхөөрөмж дээр **хөнгөн
  CSS/SVG портал** автоматаар орлоно — Three.js гар утсанд **огт татагдахгүй** тул
  хурд хэвээр.
- **Карт хазайлт + cursor glow, соронзон товч:** зөвхөн хулгана/desktop дээр.
  Хүрэлцэх дэлгэц (гар утас) дээр унтарна.
- **`prefers-reduced-motion`:** энэ тохиргоотой хэрэглэгчид бүх анимаци намдаж,
  зөвхөн чимээгүй fade хэлбэрээр харагдана (timeline-ийн зураас шууд бүтэн,
  тоонууд шууд эцсийн утгаараа).

> Хөдөлгөөнийг туршихдаа: Windows → *Settings → Accessibility → Visual effects →
> Animation effects* унтраагаад хуудсыг дахин ачаална.

**Перформанс:** үндсэн JS ≈ 111 KB (gzip); Three.js (≈222 KB gzip) тусдаа chunk
болж зөвхөн desktop дээр ачаалагддаг тул гар утасны Lighthouse оноо өндөр хэвээр.

---

## 11. Дизайны өөрчлөлтийн түүх (Elevation pass)

Анхны цэвэр, цайвар хувилбараас **«Immersive Futurism»** харанхуй дизайн руу
шилжүүлэв (контент, бүтэц, брэнд, монгол текст хэвээр):

- **Харанхуй орон зайн өнгөний систем:** navy суурь (50–900 хүртэл shade),
  cyan→teal гэрэлт градиент, orange-ийг зөвхөн CTA-д; glass гадаргуу, гэрэлт
  ирмэг (`lumi-border`), гүний сүүдэр, radial glow.
- **Дэвсгэрийн уур амьсгал:** хөвөгч өнгөт orb-ууд, оддын талбай, нарийн grain.
- **Kinetic гарчиг:** үг тус бүр маск дороос дээш гарч ирэх reveal.
- **Signature 3D hero:** аажуу эргэлдэх WebGL «VR портал» (particle + орбит),
  fallback-тай.
- **Карт:** glass + 3D tilt + заагч дагасан glow; хичээлийн модал руу `layoutId`
  shared-layout морф.
- **Roadmap:** timeline-ийн зураас гүйлгэх үед өөрөө зурагдана (Framer `useScroll`).
- **CTA:** соронзон hover + gradient sheen.
- **Хэрэгслүүд:** `lenis`, `three`, `@react-three/fiber`, `@react-three/drei`
  нэмсэн. (GSAP-ийг туршаад, Framer Motion-оор адил үр дүнд хүрч bundle-ийг
  хөнгөлсөн тул хассан.)

---

© Индра Кибер Сургууль · CYBER · STEAM · SINCE 2018
**Мөрөөдөлдөө жигүүр хийж, Ирээдүй өөд хамтдаа**
