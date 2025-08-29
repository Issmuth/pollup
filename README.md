# PollUp - Modern Polling Platform

A modern, responsive polling application built with Next.js 15, TypeScript, and Tailwind CSS. Create and participate in polls with a beautiful, intuitive interface.

## Features

### 🗳️ Poll Management
- **Create Polls**: Build custom polls with multiple options and descriptions
- **View Polls**: Browse all available polls with real-time statistics
- **Vote**: Participate in polls with one-click voting
- **Results**: See live results with progress bars and percentages

### 🔐 Authentication
- **User Registration**: Create new accounts with email and password
- **User Login**: Secure authentication system
- **User Profiles**: Manage your account and created polls

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark Mode Support**: Built-in dark/light theme support
- **Shadcn/ui Components**: Beautiful, accessible UI components
- **Real-time Updates**: Live voting results and statistics

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Form Handling**: React controlled components

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication pages
│   │   ├── login/         # Login page
│   │   └── register/      # Registration page
│   ├── polls/             # Poll-related pages
│   │   ├── create/        # Create poll page
│   │   ├── [id]/          # Individual poll view
│   │   └── page.tsx       # Polls listing page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── auth/              # Authentication components
│   │   ├── login-form.tsx
│   │   └── register-form.tsx
│   ├── layout/            # Layout components
│   │   └── navbar.tsx
│   ├── polls/             # Poll-related components
│   │   ├── create-poll-button.tsx
│   │   ├── create-poll-form.tsx
│   │   ├── poll-view.tsx
│   │   └── polls-list.tsx
│   └── ui/                # Shadcn/ui components
│       ├── alert.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── progress.tsx
│       └── textarea.tsx
├── lib/                   # Utility functions
│   └── utils.ts           # Class name utility
├── types/                 # TypeScript type definitions
│   ├── auth.ts            # Authentication types
│   └── poll.ts            # Poll-related types
└── hooks/                 # Custom React hooks (future)
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pollup
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production with Turbopack
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Key Features Implementation

### Poll Creation
- Dynamic form with add/remove options
- Real-time validation
- Responsive design for all screen sizes

### Poll Voting
- Interactive voting interface
- Real-time result updates
- Progress bars for visual feedback

### Authentication
- Form validation and error handling
- Loading states and user feedback
- Secure password handling

## Future Enhancements

- [ ] Real-time updates with WebSockets
- [ ] User profile management
- [ ] Poll categories and tags
- [ ] Advanced analytics and charts
- [ ] Social sharing features
- [ ] Email notifications
- [ ] API rate limiting
- [ ] Database integration
- [ ] Image uploads for polls
- [ ] Poll expiration dates

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository or contact the development team.
