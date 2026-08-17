# 🃏 JOKER Website

A cinematic storytelling website for the JOKER project. Freedom has a price. The story continues.

## Features

- **Hero Section**: Striking introduction with call-to-action buttons
- **Story Timeline**: Cinematic timeline from 2019 to 2026
- **Philosophy**: Core messaging around rebellion, chaos, and freedom
- **Culture**: Visual breakdown of JOKER culture pillars
- **Community**: Direct engagement with the JOKER community
- **Token Info**: Clean token details and DEX integration
- **Roadmap**: Narrative roadmap divided into cinematic chapters
- **Final Section**: Powerful closing statement

## Tech Stack

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **ESLint**: Code quality

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open in browser
# Visit http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main page
├── components/
│   ├── Navigation.tsx   # Top navigation
│   ├── Hero.tsx         # Hero section
│   ├── Story.tsx        # Timeline section
│   ├── Idea.tsx         # Philosophy section
│   ├── Culture.tsx      # Culture pillars
│   ├── Community.tsx    # Community section
│   ├── Token.tsx        # Token info
│   ├── Roadmap.tsx      # Chapter roadmap
│   └── Final.tsx        # Final section
```

## Customization

### Update Token Information

Edit [src/components/Token.tsx](src/components/Token.tsx) to add real token details:
- Contract address
- Chain information
- Supply
- Liquidity details

### Update Social Links

Edit [src/components/Community.tsx](src/components/Community.tsx) to add real social media links

### Modify Colors

The primary JOKER color is defined in [tailwind.config.ts](tailwind.config.ts):
- `purple-joker`: `#8b2d8b`

You can adjust this value or add additional colors.

## Deployment

### Vercel (Recommended)

```bash
# Push to GitHub and connect to Vercel
# Automatic deployment on every push
```

### Other Platforms

The project is fully static and can be deployed to:
- Netlify
- GitHub Pages
- AWS Amplify
- Any static hosting service

```bash
npm run build
# Deploy the `.next` folder as a static site
```

## License

© 2026 JOKER Story. Built by the community. For the rebels.

---

**The story isn't over. Freedom has a price. The JOKER story continues.**
