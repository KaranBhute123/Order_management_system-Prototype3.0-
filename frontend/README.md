# Order Management System - Frontend

A modern, responsive React dashboard for managing multi-channel food delivery orders with real-time updates.

## Features

- 📊 **Dashboard** - Unified order overview with real-time statistics
- 👨‍🍳 **Kitchen View** - Kanban-style board for order preparation tracking
- 💳 **Billing** - Invoice and commission management
- 📈 **Analytics** - Revenue trends and platform performance insights
- 🚚 **Delivery Management** - Track deliveries across all platforms
- 🎨 **Beautiful UI** - Modern Tailwind CSS design with smooth animations
- ⚡ **Real-time** - Live order updates and status changes

## Tech Stack

- **React 18.2** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **React Router** - Navigation
- **Lucide Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js 16+ or npm 7+
- Backend API running on `localhost:8001`

### Installation

1. Install dependencies:

```bash
npm install
```

2. Configure environment:

```bash
cp .env.example .env
# Edit .env if your backend is on a different URL
```

3. Start development server:

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Project Structure

```
src/
├── components/      # Reusable UI components
├── pages/          # Page components (Dashboard, Kitchen, etc.)
├── stores/         # Zustand store for state management
├── hooks/          # Custom React hooks
├── services/       # API service and utilities
├── types/          # TypeScript type definitions
├── utils/          # Helper functions and formatters
└── App.tsx         # Main app component
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: `http://localhost:8001/api`)
- `VITE_APP_NAME` - Application name
- `VITE_APP_VERSION` - Application version

## Features in Detail

### Dashboard
- Overview of all orders from all channels
- Real-time statistics and KPIs
- Filter by platform, status, or search
- Quick order status updates

### Kitchen View
- Three-column Kanban board
- New Orders → In Progress → Ready for Billing
- Quick order details with special instructions
- One-click status transitions

### Billing
- Financial summary and metrics
- Revenue by platform breakdown
- Recent invoices list
- Export reports to CSV/PDF

### Analytics
- Orders by platform (pie chart)
- Orders by status distribution
- Revenue trends (last 7 days)
- Platform performance comparison

### Delivery Management
- Platform-specific order management
- Delivery address and contact info
- Mark orders as delivered
- Pending and delivered counts

## Demo Credentials

- **Email**: Any email
- **Password**: Any password

(Demo mode - login validation is simplified for testing)

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

### Serve Production Build

```bash
npm run preview
```

## API Integration

The frontend connects to the backend API at `localhost:8001`. The API base URL can be configured in `.env`:

```
VITE_API_URL=http://localhost:8001/api
```

### Available Endpoints

- `GET /orders` - Get all orders
- `GET /orders/{id}` - Get order details
- `POST /orders` - Create new order
- `PATCH /orders/{id}` - Update order
- `GET /test/data` - Test data endpoint

## Performance Optimizations

- Lazy loading with React.lazy()
- Optimized re-renders with Zustand
- Code splitting with Vite
- Minified CSS and JavaScript builds
- Image optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

© 2024 OrderHub. All rights reserved.

## Support

For issues or questions, contact the development team.
