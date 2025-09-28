# Financial Management Dashboard

A comprehensive full-stack financial management application built with Next.js, Tailwind CSS, shadcn/ui, Drizzle ORM, PostgreSQL, and Docker. This application helps businesses manage their financial operations including expenses, income, assets, and investments.

## Features

### 🏠 Dashboard
- Financial overview with key metrics
- Monthly income vs expense charts
- Recent transactions display
- Asset allocation overview
- Investment performance summary

### 💰 Transaction Management
- Record income and expenses
- Categorize transactions
- Track transaction status (pending, approved, completed, rejected)
- Vendor and customer management
- Receipt attachment support

### 🏢 Asset Management
- Fixed asset register
- Depreciation calculation
- Maintenance tracking
- Asset categorization
- Location tracking

### 📈 Investment Management
- Investment portfolio tracking
- Performance analytics
- Dividend/interest tracking
- Risk assessment
- Market value updates

### 📊 Reporting & Analytics
- Profit & Loss statements
- Balance sheets
- Cash flow statements
- Tax reporting
- Custom date range reports

### 🔐 Authentication & Security
- User registration and login
- Role-based access control (Admin, Manager, User)
- Session management
- Audit logging for all changes

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Better Auth
- **Charts**: Recharts
- **Deployment**: Docker

## Getting Started

### Prerequisites

- Node.js 18+ 
- Docker and Docker Compose
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd finance-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Update the `.env` file with your database credentials and other configuration.

4. Start the database:
```bash
npm run db:up
```

5. Run database migrations:
```bash
npm run db:push
```

6. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Docker Setup

To run the entire application with Docker:

```bash
# Build and start all services
docker compose up -d

# View logs
docker compose logs -f

# Stop services
docker compose down
```

## Database Schema

The application uses a comprehensive database schema with the following main entities:

- **Users**: User accounts with role-based access
- **Companies**: Multi-tenant company management
- **Transactions**: Financial transactions (income/expense)
- **Assets**: Fixed assets with depreciation tracking
- **Investments**: Investment portfolio management
- **Categories**: Transaction and asset categorization
- **Vendors & Customers**: Business relationship management
- **Audit Logs**: Complete audit trail

## API Endpoints

- `GET/POST /api/transactions` - Transaction management
- `GET/POST /api/assets` - Asset management
- `GET/POST /api/investments` - Investment management
- `GET/POST /api/categories` - Category management
- `GET/POST /api/companies` - Company management
- `GET/POST /api/vendors` - Vendor management
- `GET/POST /api/customers` - Customer management

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate database migrations
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Drizzle Studio

### Database Management

```bash
# Generate new migration
npm run db:generate

# Apply migrations
npm run db:push

# Open database studio
npm run db:studio

# Reset database
npm run db:reset
```

## Project Structure

```
finance-dashboard/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard pages
│   ├── transactions/      # Transaction management
│   ├── assets/           # Asset management
│   ├── investments/      # Investment management
│   └── ...
├── components/           # React components
│   ├── ui/              # shadcn/ui components
│   └── ...
├── db/                  # Database configuration
│   ├── schema/          # Drizzle schemas
│   └── index.ts         # Database connection
├── lib/                 # Utility functions
├── public/              # Static assets
└── ...
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.