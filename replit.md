# Casino Game Application

## Overview
A full-stack casino gaming platform with admin panel and deposit management system. Players can enjoy slot machines, dice games, and roulette while making deposits through JazzCash (03008810592) and EasyPaisa (03496892344) payment methods.

## Recent Changes (October 15, 2025)
- Initial project setup with PostgreSQL database
- Complete data schema defined for users, wallets, transactions, and admins
- All frontend components built with stunning casino-themed UI
- Dark mode by default with vibrant red/gold color scheme
- Responsive design for mobile and desktop

## Tech Stack
- **Frontend**: React, TypeScript, Wouter (routing), TanStack Query, Shadcn UI, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL (Neon-backed)
- **ORM**: Drizzle
- **Styling**: Rajdhani display font, Inter sans-serif, casino red/gold theme

## Project Architecture

### Database Schema
- **users**: User accounts with username, phone number, password
- **wallets**: User balances linked to user accounts
- **transactions**: Deposit requests with payment method, transaction ID, sender details, and approval status
- **admins**: Admin accounts for managing deposits

### Frontend Pages
1. **Home** (`/`) - Game selection, hero section, featured games
2. **Login** (`/login`) - User authentication
3. **Register** (`/register`) - New user signup
4. **Profile** (`/profile`) - User wallet and transaction history
5. **Admin** (`/admin`) - Admin dashboard for deposit management

### Components
- **Header**: Navigation with wallet balance, deposit button, user menu
- **GameCard**: Reusable card for displaying casino games
- **DepositModal**: Payment method selection and transaction submission
- **SlotMachine**: Slot game with 5 symbol types and multipliers
- **DiceGame**: Two dice with 2x payout for rolling 7+
- **RouletteGame**: Color betting (red/black 2x, green 14x)
- **ThemeProvider**: Dark/light mode toggle

### Payment Integration
- **JazzCash Account**: 03008810592
- **EasyPaisa Account**: 03496892344
- Manual verification through transaction ID submission
- Admin approval workflow

## Features Implemented (Frontend)
✅ User registration with username and phone number
✅ User login/logout functionality
✅ Beautiful game cards with hover effects
✅ Three casino games (Slot Machine, Dice, Roulette)
✅ Deposit modal with payment account display
✅ User wallet with balance display
✅ Transaction history with status badges
✅ Admin login portal
✅ Admin dashboard with pending/approved/rejected tabs
✅ Responsive design across all pages
✅ Dark mode with casino luxury theme
✅ Gold accent colors for wins and important elements

## Pending Implementation
- Backend API endpoints (auth, deposits, wallet, admin)
- Database integration with Drizzle ORM
- Session management
- Real-time balance updates
- Game logic with actual wallet deduction
- Transaction approval workflow

## Design Guidelines
- **Primary Color**: Casino Red (0 85% 55%)
- **Accent Color**: Luxury Gold (45 95% 58%)
- **Background**: Deep charcoal (10 5% 8% in dark mode)
- **Font Display**: Rajdhani for headings and game titles
- **Font Sans**: Inter for body text
- **Border Radius**: Medium (6px) for cards and buttons
- **Spacing**: Consistent 4/6/8 units for padding and margins

## Running the Project
```bash
npm run dev  # Starts Express backend + Vite frontend on same port
```

## Next Steps
1. Implement backend API routes
2. Set up database with Drizzle migrations
3. Connect frontend to backend APIs
4. Test deposit workflow end-to-end
5. Add error handling and loading states
