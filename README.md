# Ayan Biswas - Professional Portfolio

Clean, professional portfolio website for Ayan Biswas - Founder & CEO of Infiltrix, Co-Founder of WeCare.

## Overview

A modern, minimalist portfolio showcasing:
- **Infiltrix** - AI-driven cybersecurity intelligence platform
- **WeCare** - Preventive health ML platform
- Research contributions (ACAR KIIT 2025, DAE Symposium 2025)
- Technical project portfolio
- Professional background and expertise

## Design Philosophy

- **Clean & Professional** - CEO-level presentation
- **Minimalist** - Focus on content, not gimmicks
- **Performance First** - Fast loading, smooth animations
- **Accessible** - Keyboard navigation, semantic HTML
- **Responsive** - Works perfectly on all devices

## Features

### Sections

1. **Hero** - Impactful introduction with clear positioning
2. **About** - Background, expertise, and key metrics
3. **Ventures** - Detailed company information (Infiltrix & WeCare)
4. **Research** - Academic contributions and publications
5. **Projects** - Technical portfolio with GitHub links
6. **Contact** - Professional networking links

### Technical Highlights

- Smooth scroll animations with Framer Motion
- Intersection Observer for scroll-triggered animations
- Responsive navigation with scroll detection
- Clean typography and spacing
- Subtle hover effects and transitions
- Professional color palette (black, white, grays)

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Animation**: Framer Motion
- **Styling**: Tailwind CSS 4
- **Fonts**: Geist Sans, Geist Mono

## Project Structure

```
├── app/
│   ├── page.tsx              # Main page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── src/
│   ├── components/
│   │   └── Navigation.tsx    # Fixed navigation bar
│   └── sections/
│       ├── Hero.tsx          # Hero section
│       ├── About.tsx         # About section
│       ├── Ventures.tsx      # Companies section
│       ├── Research.tsx      # Research section
│       ├── Projects.tsx      # Projects section
│       └── Contact.tsx       # Contact & footer
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view.

## Customization

### Update Content

All content is in the section files:
- `src/sections/Hero.tsx` - Name, titles, tagline
- `src/sections/About.tsx` - Bio and metrics
- `src/sections/Ventures.tsx` - Company details
- `src/sections/Research.tsx` - Publications
- `src/sections/Projects.tsx` - Project list
- `src/sections/Contact.tsx` - Contact info

### Modify Styling

- Colors: Update Tailwind classes in components
- Typography: Adjust text sizes in sections
- Spacing: Modify padding/margin values
- Animations: Edit Framer Motion props

## Navigation

- Smooth scroll to sections
- Fixed navigation bar
- Responsive mobile menu (if needed)
- Social links in header and footer

## Performance

- Static site generation
- Optimized images
- Minimal JavaScript
- Fast page loads
- Lighthouse score: 95+

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repository on Vercel
3. Deploy automatically

### Other Platforms

- Netlify
- AWS Amplify
- Cloudflare Pages
- Self-hosted

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## Links

- **LinkedIn**: [Ayan Biswas](https://www.linkedin.com/in/ayan-biswas-929082322/)
- **GitHub**: [AyanBis](https://github.com/AyanBis)
- **Google Scholar**: [Research Publications](https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&as_ylo=2025&q=Shell-Driven+Features+in+the+β⁻-Decay+of+Neutron-Rich+Iodine+Isotopes&btnG=)

## License

Private portfolio - All rights reserved.

---

**Built for impact. Designed for clarity.**
