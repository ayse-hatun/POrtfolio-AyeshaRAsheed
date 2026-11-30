<div align="center">

# Ayesha Rasheed

### Applied AI &amp; Full-Stack Engineer

An interactive portfolio showcasing applied AI systems, machine learning applications, computer vision prototypes, and full-stack web software.

[View the live portfolio](https://ayesha-rasheed.vercel.app/) · [Explore the projects](https://ayesha-rasheed.vercel.app/projects)

<br />

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-f7df1e?logo=javascript&logoColor=222)

<br />

<img width="953" height="436" alt="Ayesha Rasheed Portfolio Preview" src="https://github.com/user-attachments/assets/58c01a01-9a8b-483a-857f-8a7bca99cb34" />

</div>

---

## About

This portfolio brings together Ayesha Rasheed's engineering work, academic honors (BS Computer Science, CGPA 3.59/4.00, 1st Position Holder &amp; Gold Medalist), IT instruction experience (273+ learners trained), and 11 selected projects across dedicated Home, Projects, About, and Contact pages.

## Projects (11)

| Project | What It Does | Key Tech |
|---|---|---|
| [SmartHire AI](https://github.com/ayse-hatun/AI-Smart-Hiring-System) | AI-assisted resume screening and candidate evaluation with multi-provider LLM fallback ([Live](https://smarthire-rust.vercel.app)) | React, Node.js, Express, MongoDB, Groq, Gemini, OpenRouter |
| [Python Buddy](https://github.com/ayse-hatun/Python_Buddy-python-gaming-tutor) | Gamified Python learning platform with AI tutoring, quizzes, debugging, quests, XP, and streaks ([Live](https://pythonbuddy.vercel.app)) | FastAPI, Python, Gemini, OpenRouter, HTML/CSS/JS |
| [Nexus IT Support Assistant](https://github.com/ayse-hatun/Nexus-IT-Support-Assistant) | Retrieval-based IT support chatbot using hybrid TF-IDF and cosine similarity with low-confidence clarification | FastAPI, Python, TF-IDF, Scikit-learn |
| [Pigment — Vitiligo ViT](https://github.com/ayse-hatun/pigment-vitiligo-vit) | Non-diagnostic binary skin vs. vitiligo research prototype with self-attention visualization | PyTorch, ViT-B/16, Hugging Face Transformers, Flask |
| [LeafCheck](https://github.com/ayse-hatun/LeafCheck) | Potato leaf disease classification (early blight, late blight, healthy) served via web UI | ViT-B/16, Hugging Face Transformers, Flask, Python |
| [SignIQ](https://github.com/ayse-hatun/signIQ) | Two-stage signature detection and similarity verification pipeline | FastAPI, Celery, Redis, LibreYOLO9m, ConvNeXt-Tiny, PostgreSQL |
| [MallIQ](https://github.com/ayse-hatun/malliq-customer-insights) | Customer segmentation into five groups using annual income and spending score | Python, Scikit-learn, Decision Tree, Flask, Joblib |
| [Lahore Air Quality Classifier](https://github.com/ayse-hatun/Lahore_AirQuality_Classifer_Online) | Binary Good/Poor air quality classification from 9 environmental inputs | Python, Random Forest, Scikit-learn, Flask, Joblib |
| [ThyroSense](https://github.com/ayse-hatun/ThyroSense-AI-Powered-Thyroid-Disease-Classification-Lab-OCR) | Thyroid classification using a custom Perceptron from scratch with lab report OCR extraction | Python, Custom Perceptron, Tesseract OCR, Flask |
| [Oral Cancer Detector](https://github.com/ayse-hatun/Oral-Cancer-Detector) | Non-diagnostic oral lesion classification prototype with image quality checks and PDF reporting | Python, Swin Transformer, Flask |
| [Unmask — Deepfake Detection API](https://github.com/ayse-hatun/Deepfake) | Photo and video deepfake detection service with face cropping and Grad-CAM++ heatmaps | Python, FastAPI, PyTorch, ViT, MTCNN, Grad-CAM++ |

## Highlights

- **Project explorer** — category filtering (`All`, `AI & LLMs`, `Computer Vision`, `Machine Learning`, `Full Stack`) and keyboard-accessible detail drawer (`Escape` + focus trap).
- **Motion & smooth scrolling** — Framer Motion route transitions, Locomotive Scroll (v5 / Lenis), and `prefers-reduced-motion` support.
- **Responsive navigation** — desktop and mobile drawer navigation with dark/light theme switcher.
- **Accessible contact form** — EmailJS integration with client-side validation and accessible status feedback.
- **SEO & sharing metadata** — canonical URL, Open Graph, Twitter cards, `robots.txt`, and `sitemap.xml` configured for `https://ayesha-rasheed.vercel.app/`.

## Built with

- React 19 &amp; React Router 7
- Vite 8
- Framer Motion
- Locomotive Scroll (v5 / Lenis)
- Lucide React
- EmailJS
- Fontsource

## Run locally

**Requirements:** Node.js 20.19+ or 22.12+ and npm.

```bash
git clone https://github.com/ayse-hatun/Portfolio-AyeshaRasheed.git
cd Portfolio-AyeshaRasheed
npm install
npm run dev
```

Vite prints the local development URL after startup.

## Build and checks

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run preview
```

The production build is written to `dist/`.

## Deploy

The project is configured for Vercel. Import the GitHub repository into Vercel; the included `vercel.json` sets `dist` as the output directory.

## Project layout

```text
src/
  components/   Shared UI components (Navbar, Footer, ThemeToggle, CustomCursor, Elias Hero)
  pages/        Home, Projects, About, and Contact pages
  utils/        Shared motion presets
public/
  assets/       Portfolio artwork, OG preview, and project screenshots
  uploads/      Downloadable CV PDF
```

## Connect

- [GitHub](https://github.com/ayse-hatun)
- [LinkedIn](https://www.linkedin.com/in/ayesha-rasheed-khan/)
- [Portfolio](https://ayesha-rasheed.vercel.app/)
