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

## Implementation Status

### Completed Features ✅
- User registration and login with session management
- User wallet system with automatic creation
- Deposit request submission with JazzCash/EasyPaisa
- Transaction history tracking
- Admin authentication and dashboard
- Transaction approval/rejection workflow
- Real-time balance updates after approval
- Beautiful UI with loading states and error handling
- Dark mode with casino luxury theme
- Responsive design across all devices

### Admin Credentials
- Username: `admin`
- Password: `admin123`
- (Created via `/api/admin/create` endpoint)

### Game Implementation Notes
- Casino games (Slot, Dice, Roulette) are frontend-only simulations
- Games do not currently deduct from wallet balance
- Future enhancement: Integrate game results with wallet transactions

### Production Deployment Notes
**Important**: Before deploying to production, implement these security enhancements:

1. **Session Store**: Replace in-memory session store with persistent storage
   - Use Redis or PostgreSQL-backed session store (connect-pg-simple)
   - Current in-memory store will reset sessions on server restart
   
2. **Session Security**:
   - Set strong `SESSION_SECRET` environment variable (no fallback)
   - Call `req.session.regenerate()` on login to prevent session fixation
   - Enable `secure: true` for cookies in production (HTTPS only)

3. **Additional Security**:
   - Rate limiting on login/register endpoints
   - CSRF protection
   - Input sanitization for user-generated content
   - Remove `/api/admin/create` endpoint (used only for initial setup)

Current implementation is suitable for development/testing but requires the above changes for production use.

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
