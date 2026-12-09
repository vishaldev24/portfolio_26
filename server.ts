import express from "express";
import path from "path";
import nodemailer from "nodemailer";
import cors from "cors";
import bodyParser from "body-parser";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

const PORTFOLIO_KNOWLEDGE_CONTEXT = `
NAME: Vishal Rathod
POSITIONING: Product Designer (UI/UX) designing structured, scalable digital experiences.
IDENTITY: From Quality Systems to Digital Products.
TARGET ROLES: Associate Product Designer / Junior Product Designer / Product Designer / UI/UX Designer.
LOCATION & AVAILABILITY: Hyderabad, India (Open to Onsite, Hybrid, Remote). Available Immediately.
CONTACT: Email vishaldev2401@gmail.com | Phone +91 63032 04956 | LinkedIn linkedin.com/in/vishal-rathod-productdesigner | Portfolio portfolio-26-azure-five.vercel.app

PROJECTS (VERIFIED):
1. Tarang (2025, B2C Social, Full Design System, Documented Pivot): Ethical and intentional social networking concept platform putting user wellbeing ahead of algorithmic engagement. Built the Shield feature (content filtering, time limits, feed preferences), Calm Mode, and Eco Mode across a 20+ screen, 80+ reusable component mobile-first design system with spacing and motion guidelines. Case study: https://tarang-case-study.vercel.app | Prototype: https://revamp-shush-22720965.figma.site/
2. Aurakshan (2026, Safety Ecosystem, 32 High-Stress Screens, 8 Informal Interviews): Personal safety ecosystem for urban Indian women without surveillance. Informal conversations raised privacy concerns about always-on AI monitoring, prompting a redesign around consent-gated, tiered interactions, an instant-alert button with a 12-second cancel window, and guided digital abuse reporting. 98/100 Lighthouse accessibility score on live prototype. Associated digital abuse / deepfake reporting module: Drishti. Case study: https://aurakshan-cs-safe.lovable.app/ | Prototype: https://memory-vary-27909173.figma.site/
3. Repairo (2026, B2B SaaS, 85 Screens, Complete Design System): Low-literacy job management workflow for local repair workers featuring photo-first job documentation, numpad cost entry, and icon-based navigation so technicians with limited reading ability can record jobs without typing. Built with a token-based Figma design system (62 variables, 175+ reusable assets, 2,244+ token-referenced fill bindings) structured for Figma Dev Mode handoff. Case study: https://repairo-case-showcase.lovable.app | Prototype: https://action-flee-78878932.figma.site/
4. Meridian (2026, Rapid Fintech Prototype, v0 -> Vercel, 15-Min Sprint): Personal finance dashboard exploring daily spend tracking, category budgets, and transaction history built to test design-to-code velocity. Lighthouse: 98 Performance, 94 Accessibility, 100 Best Practices, 100 SEO. Live Demo: https://meridian-sage-six.vercel.app/

EXPERIENCE & EDUCATION (VERIFIED):
- QA Inspector and Sub-Leader, Radiant Appliances & Electronics Pvt. Ltd., Shamshabad, Telangana (Jan 2020 – Mar 2023): Supervised 35+ inspectors on a TV manufacturing line; worked across golden samples, production testing, rework, and dispatch for Samsung, Xiaomi, OnePlus, Nokia, Motorola, Panasonic, Itel, and Lloyd; brought defect rate down from ~30% to ~10% (2021–2022) with team; trained 40+ inspectors.
- Career Transition & Self-Study (Mar 2023 – Dec 2025): Completed UX/UI and frontend certifications while building end-to-end product design case studies.
- Certifications & Education:
  * Intermediate to Advanced: Professional Figma UI/UX Design (Skillshare, Oct 2025)
  * Google UX Design Professional Certificate (Coursera, June 2025)
  * Front End Development Libraries (freeCodeCamp, Sept 2024)
  * Responsive Web Design (freeCodeCamp, July 2024)
  * JavaScript Algorithms and Data Structures (freeCodeCamp, June 2024)
  * Diploma in Civil Engineering, Ratnapuri Institutions of Technology (RIT-COP), First Class with Distinction (80%, Feb 2019).

AI WORKFLOW: Uses Figma AI, Claude, Lovable, Google AI Studio, and Stitch to accelerate production while checking outputs against primary sources and recalculating numbers manually.
`;

function buildDeterministicIndexAnswer(question: string): {
  answer: string;
  sectionLinks: Array<{ label: string; href: string }>;
} {
  const q = question.toLowerCase();
  if (q.includes('tarang') || q.includes('social') || q.includes('shield') || q.includes('calm')) {
    return {
      answer:
        'Tarang (2025) is Vishal’s ethical, intent-first social networking concept. After pivoting away from passive engagement cards, he designed the Shield layer (content filtering, time limits, feed preferences), Calm Mode, and Eco Mode across a 20+ screen, 80+ component mobile-first design system.',
      sectionLinks: [
        { label: 'Experience Tarang Live', href: '#tarang-experience' },
        { label: 'Selected Work · Tarang', href: '#work' },
      ],
    };
  }
  if (q.includes('aurakshan') || q.includes('drishti') || q.includes('safety') || q.includes('deepfake')) {
    return {
      answer:
        'Aurakshan (2026) is a 32-screen personal safety ecosystem for urban Indian women designed after 8 informal user conversations surfaced privacy concerns about always-on AI tracking. Vishal redesigned it around consent-gated interactions, a 12-second cancel SOS window, and the Drishti guided digital abuse / deepfake reporting module (98/100 Lighthouse accessibility on prototype).',
      sectionLinks: [
        { label: 'Selected Work · Aurakshan & Drishti', href: '#work' },
        { label: 'Failure Museum Pivot', href: '#failure-museum' },
      ],
    };
  }
  if (q.includes('repairo') || q.includes('literacy') || q.includes('token') || q.includes('system')) {
    return {
      answer:
        'Repairo (2026) is an 85-screen B2B job-management workflow built for local repair workers with limited reading comfort—using photo-first capture, icon navigation, and numpad cost entry. Its Figma system includes 62 variables, 175+ reusable assets, and 2,244+ token-referenced fill bindings ready for Dev Mode.',
      sectionLinks: [
        { label: 'Inspect Design System Tokens', href: '#system-inspector' },
        { label: 'Before / After Comparison', href: '#comparison-lab' },
      ],
    };
  }
  if (q.includes('meridian') || q.includes('fintech') || q.includes('vercel')) {
    return {
      answer:
        'Meridian (2026) is a rapid fintech prototype built in a 15-minute v0 → Vercel sprint exploring daily spend tracking, category budgets, and transaction history (Lighthouse: 98 Performance, 94 Accessibility, 100 Best Practices, 100 SEO).',
      sectionLinks: [{ label: 'Selected Work · Meridian', href: '#work' }],
    };
  }
  if (q.includes('qa') || q.includes('experience') || q.includes('radiant') || q.includes('background') || q.includes('samsung')) {
    return {
      answer:
        'Before transitioning to Product Design, Vishal worked 3+ years (Jan 2020 – Mar 2023) as QA Inspector & Sub-Leader at Radiant Appliances & Electronics, supervising 35+ inspectors across TV lines for Samsung, OnePlus, Nokia, Xiaomi, Motorola, Panasonic, Itel, and Lloyd, helping reduce defect rates from ~30% to ~10% and training 40+ inspectors.',
      sectionLinks: [
        { label: 'Career Timeline', href: '#about' },
        { label: 'Design Thinking Simulator', href: '#thinking' },
      ],
    };
  }
  if (q.includes('contact') || q.includes('hire') || q.includes('resume') || q.includes('available') || q.includes('role')) {
    return {
      answer:
        'Vishal Rathod is based in Hyderabad, India, available immediately for Associate or Junior Product Designer / UI-UX roles (Onsite, Hybrid, or Remote). Reach him at vishaldev2401@gmail.com or +91 63032 04956, or inspect his PDF resume directly in this portfolio.',
      sectionLinks: [
        { label: 'Contact & Links', href: '#contact' },
        { label: 'Tools & Skills', href: '#skills' },
      ],
    };
  }
  return {
    answer:
      'Vishal Rathod is a Product Designer (UI/UX) bringing 3+ years of TV manufacturing QA leadership to digital product design. His verified portfolio covers Tarang (ethical social platform & 80+ component system), Aurakshan & Drishti (32-screen consent-gated safety ecosystem, 98/100 Lighthouse Accessibility), Repairo (85-screen low-literacy SaaS with 2,244+ token bindings), and Meridian (98 Perf fintech sprint).',
    sectionLinks: [
      { label: 'Selected Work', href: '#work' },
      { label: 'Career Timeline', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(bodyParser.json());

  // Email route
  app.post("/api/contact", async (req, res) => {
    const { name, email, message } = req.body;
    
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    try {
      await transporter.sendMail({
        from: `"${name}" <${email}>`,
        to: "vishaldev2401@gmail.com",
        subject: `New contact from ${name}`,
        text: message,
      });
      res.status(200).json({ message: "Email sent successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to send email" });
    }
  });

  // Grounded Portfolio Assistant Route
  app.post("/api/ask-portfolio", async (req, res) => {
    const rawQuestion = typeof req.body?.question === "string" ? req.body.question.trim() : "";
    if (!rawQuestion) {
      return res.status(400).json({ error: "Please provide a question." });
    }
    const question = rawQuestion.slice(0, 500);
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      const indexResult = buildDeterministicIndexAnswer(question);
      return res.status(200).json({
        mode: "knowledge-index",
        answer: indexResult.answer,
        sectionLinks: indexResult.sectionLinks,
      });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Answer the visitor's question about Vishal Rathod's portfolio concisely (3-4 crisp sentences max) using ONLY the verified facts below. Never fabricate metrics, employers, certifications, or claims not listed here. If asked something outside the portfolio, clearly say it is not listed in his verified portfolio.\n\nVERIFIED FACTS:\n${PORTFOLIO_KNOWLEDGE_CONTEXT}\n\nVISITOR QUESTION: ${question}`,
        config: {
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build",
            },
          },
          temperature: 0.2,
        },
      });

      const indexLinks = buildDeterministicIndexAnswer(question).sectionLinks;
      return res.status(200).json({
        mode: "gemini-live",
        answer: response.text || buildDeterministicIndexAnswer(question).answer,
        sectionLinks: indexLinks,
      });
    } catch (err) {
      console.error("Ask portfolio Gemini error:", err);
      const indexResult = buildDeterministicIndexAnswer(question);
      return res.status(200).json({
        mode: "knowledge-index",
        answer: indexResult.answer,
        sectionLinks: indexResult.sectionLinks,
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
