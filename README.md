# SubSnap - Subscription Tracker

A modern Next.js application built with Shadcn UI to track and manage your recurring subscriptions.

## Features

- 📊 **Dashboard Overview**: View all your subscriptions at a glance with comprehensive metrics
- 💰 **Financial Insights**: Track total monthly costs, yearly projections, and total spent
- 📅 **Renewal Tracking**: Get notified 1 day before subscriptions renew
- ➕ **Easy Management**: Add, edit, and delete subscriptions with a beautiful form interface
- 💾 **Data Persistence**: All data is stored locally in your browser
- 📤 **Export/Import**: Export your subscriptions as JSON or import from a backup
- 🌍 **Multi-Currency Support**: Support for USD, EUR, GBP, JPY, and CAD

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Usage

### Adding a Subscription

1. Click the "+ Add Subscription" button
2. Fill in the required fields:
   - **Title**: Name of the subscription (e.g., "Netflix", "Spotify")
   - **Price**: The subscription cost
   - **Currency**: Select your preferred currency
   - **Recurring Duration**: Choose Monthly, Yearly, Weekly, or Daily
   - **Start Date**: When the subscription started
3. Optionally add:
   - Description
   - Website URL
   - Multiple charges per billing cycle (for SIPs, etc.)
4. Click "Add Subscription"

### Managing Subscriptions

- **Edit**: Click the three-dot menu on any subscription card and select "Edit"
- **Delete**: Click the three-dot menu and select "Delete"
- **View Details**: Each subscription card shows start date, next renewal, and recurring duration

### Export/Import

- **Export**: Click the "Export" button to download your subscriptions as a JSON file
- **Import**: Click the "Import" button and select a previously exported JSON file

### Notifications

The app automatically checks for subscriptions renewing in 1 day and displays a notification. Make sure to keep the browser tab open for notifications to work.

## Technologies Used

- **Next.js 14**: React framework
- **TypeScript**: Type safety
- **Shadcn UI**: Beautiful, accessible component library
- **Tailwind CSS**: Utility-first CSS framework
- **date-fns**: Date manipulation utilities
- **Radix UI**: Accessible component primitives

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main dashboard page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   ├── dashboard.tsx     # Main dashboard component
│   ├── header.tsx        # Header with logo and currency selector
│   ├── summary-cards.tsx # Metrics summary cards
│   └── ...
├── lib/                   # Utility functions
│   ├── subscription-storage.ts      # LocalStorage operations
│   ├── subscription-calculations.ts # Metrics calculations
│   └── format-currency.ts           # Currency formatting
├── types/                 # TypeScript type definitions
└── hooks/                 # Custom React hooks
```

## License

See LICENSE file for details.

