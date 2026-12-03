# MubiNotFound — Muhammad Mubashir Portfolio

Official personal portfolio website for **Muhammad Mubashir** (`Mubi Not Found`), Bachelor of Software Engineering student at Sindh Madressatul Islam University (SMIU), Karachi.

- **GitHub**: https://github.com/mubinotfound
- **LinkedIn**: https://www.linkedin.com/in/mubinotfound/
- **Email**: m.mubashir9990@gmail.com

## Updating Contact Settings & Attaching Your Original CV PDF

1. **Attach Original Resume PDF**:
   Place your original CV PDF at `public/Muhammad_Mubashir_CV.pdf`. Both **Download My CV** and **Download My Resume** buttons automatically detect and download the PDF once uploaded.

2. **Optional WhatsApp Link (`src/data/portfolio.ts`)**:
   WhatsApp is kept private by default. When you want to publish a direct WhatsApp link, add your international phone number (digits only, e.g. `923001234567`) to `whatsappNumber` inside `PORTFOLIO_CONFIG` in `src/data/portfolio.ts`.

3. **Updating Content**:
   All personal details, education, work experience, skills, projects, certifications, and career interests are stored cleanly in `src/data/portfolio.ts`.

## Local Development & Production Build

```bash
npm install
npm run dev
npm run build
```

## Free Deployment (Vercel or Cloudflare Pages)

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node Version**: 20+
