# Casino Game Application - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium casino gaming platforms like Stake.com, Rollbit, and PokerStars, combined with modern payment app aesthetics. The design emphasizes excitement, trust, and sophisticated gaming experience with a vibrant casino aesthetic.

## Core Design Elements

### A. Color Palette

**Dark Mode Primary** (Casino Luxury Theme):
- Background Base: 10 5% 8% (Deep charcoal)
- Surface: 10 8% 12% (Elevated dark)
- Primary Red: 0 85% 55% (Casino red for CTAs, wins)
- Gold Accent: 45 95% 58% (Luxury gold for highlights, jackpots)
- Success Green: 142 76% 45% (Deposit confirmations)
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 65%
- Border: 10 10% 20%

**Light Mode** (Admin Panel):
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 0 72% 48%
- Text: 0 0% 15%

### B. Typography
- **Primary Font**: 'Inter' via Google Fonts - clean, modern for UI elements
- **Display Font**: 'Orbitron' or 'Rajdhani' via Google Fonts - bold, futuristic for game titles and big wins
- **Hierarchy**:
  - Hero/Game Titles: 3xl-5xl, bold, display font
  - Section Headers: xl-2xl, semibold
  - Body Text: base-lg, regular
  - Casino Stats/Numbers: 2xl-4xl, bold, display font with gold color

### C. Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16 for consistent rhythm
- Tight spacing (2-4): Form elements, card padding
- Medium spacing (6-8): Section gaps, component margins  
- Large spacing (12-16): Major section dividers
- Container max-width: max-w-7xl for main content

### D. Component Library

**Navigation & Header**:
- Sticky dark header with glass morphism effect (backdrop-blur-lg bg-black/80)
- Logo with gold accent, user balance display prominently
- "Deposit Now" CTA button in primary red with gold glow effect
- User avatar/profile dropdown

**Game Cards**:
- Glass-morphism cards (backdrop-blur-md bg-white/5 border border-white/10)
- Game thumbnails with overlay gradient (from transparent to black/80)
- Play button with red-to-gold gradient, pulsing animation on hover
- Game title in display font, RTP/payout info in gold

**Deposit Interface**:
- Two-column layout: Payment method selection | Transaction form
- Large payment provider logos (JazzCash, EasyPaisa) as selectable cards
- Account numbers displayed in monospace font with copy button
- Gold "Verify" icon when phone number copied
- Transaction ID input with live validation indicator
- Confirmation modal with animated checkmark

**Admin Dashboard**:
- Sidebar navigation with icons (from Heroicons)
- Stats cards with gradient backgrounds (pending: orange, approved: green, rejected: red)
- Data table with sortable columns, search, filters
- Transaction row actions: Approve (green), Reject (red), View Details (blue)
- User detail modal with transaction history timeline

**Wallet/Balance Display**:
- Large balance number in display font with gold color
- Mini chart showing balance history
- Quick actions: Deposit, Withdraw (disabled with tooltip), Transaction History

**Casino Games**:
- Full-screen game modals with dark overlay backdrop
- Game controls at bottom with glass-morphism bar
- Bet amount slider with gold thumb, red track fill
- "Spin/Roll/Play" button: large, red-to-gold gradient, pulsing when ready
- Win animations: gold coin explosion particles, big number reveal

### E. Visual Effects & Animations
Use sparingly but strategically:
- Card hover: Subtle lift (translateY(-4px)) with glow shadow
- Button interactions: Scale transform on active (scale-95)
- Win celebrations: Confetti burst (canvas-confetti library)
- Loading states: Shimmer effect for cards, pulse for buttons
- Transaction status: Color transition animations (pending → approved)

## Images & Visual Assets

**Hero Section**: 
- Large hero image: Casino chips, roulette wheel, or playing cards with dark overlay gradient
- Position: Full-width, 60vh height, with centered content overlay
- Treatment: Blur bottom edge, darken with gradient overlay (from transparent to black/70)

**Game Thumbnails**:
- Use placeholder images initially: Unsplash casino/gaming images
- Each game card needs vibrant thumbnail (slot machines, roulette table, dice)
- Aspect ratio: 16:9 for consistency

**Payment Provider Logos**:
- JazzCash and EasyPaisa official logos (search online, use high-res PNGs)
- Display at 120px width for prominence

**Background Elements**:
- Subtle geometric pattern overlay (repeating diamond/chip shapes at 5% opacity)
- Radial gradient spotlight effects behind major CTAs

## Page-Specific Layouts

**Landing/Game Selection**: Hero with big jackpot number → Featured Games grid (3 columns) → Popular Games section → How to Deposit CTA section → Footer

**Deposit Page**: Split screen - Left: Payment method cards with account details, Right: Transaction submission form with user info and transaction ID input

**Admin Dashboard**: Left sidebar navigation → Top stats bar (4 columns) → Main content area with tabs (Pending, Approved, All Transactions) → Transaction table with inline actions

**User Profile**: Top wallet card → Recent transactions list → Deposit history → Settings accordion

## Critical Design Principles
1. **Trust Through Design**: Clean layouts, clear transaction flows, professional admin interface
2. **Excitement Without Chaos**: Vibrant colors used strategically, not everywhere
3. **Mobile-First Responsive**: All games and forms work seamlessly on mobile (stack columns, larger touch targets)
4. **Performance**: Lazy load game images, optimize animations for 60fps
5. **Accessibility**: Maintain WCAG AA contrast ratios despite dark theme, provide text alternatives for icons