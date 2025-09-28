# Financial Management Application - Product Requirements Document (PRD)

## Application Overview
A comprehensive full-stack financial management application built with Next.js, Tailwind CSS, shadcn/ui, Drizzle ORM, PostgreSQL, and Docker. The application helps businesses manage their financial operations including expenses, income, assets, and investments.

## Core Features

### 1. Authentication & Authorization
- User registration and login
- Role-based access control (Admin, Manager, User)
- Session management
- Password reset functionality

### 2. Dashboard
- Financial overview with key metrics
- Monthly income vs expense charts
- Recent transactions
- Asset allocation overview
- Investment performance summary

### 3. Expense Management
- Categorize expenses (Office Supplies, Salaries, Utilities, etc.)
- Receipt upload and attachment
- Recurring expense tracking
- Expense approval workflow
- Vendor management

### 4. Income Management
- Income source tracking
- Invoice management
- Recurring income tracking
- Client/customer management
- Payment status tracking

### 5. Asset Management
- Fixed asset register
- Depreciation calculation
- Maintenance tracking
- Asset categorization
- Location tracking

### 6. Investment Management
- Investment portfolio tracking
- Performance analytics
- Dividend/interest tracking
- Risk assessment
- Market value updates

### 7. Reporting & Analytics
- Profit & Loss statements
- Balance sheets
- Cash flow statements
- Tax reporting
- Custom date range reports

## Database Schema

### 1. Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'manager', 'user')),
    company_id UUID REFERENCES companies(id),
    avatar_url VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    last_login_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Companies Table
```sql
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    legal_name VARCHAR(255),
    tax_id VARCHAR(100),
    address TEXT,
    phone VARCHAR(50),
    email VARCHAR(255),
    website VARCHAR(255),
    currency VARCHAR(10) DEFAULT 'IDR',
    fiscal_year_start DATE DEFAULT '2024-01-01',
    logo_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Categories Table
```sql
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('income', 'expense', 'asset', 'investment')),
    description TEXT,
    color VARCHAR(7) DEFAULT '#000000',
    is_active BOOLEAN DEFAULT true,
    parent_id UUID REFERENCES categories(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Accounts Table (Chart of Accounts)
```sql
CREATE TABLE accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    code VARCHAR(50) NOT NULL,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN (
        'asset', 'liability', 'equity', 'income', 'expense'
    )),
    sub_type VARCHAR(100),
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    balance DECIMAL(15,2) DEFAULT 0.00,
    currency VARCHAR(10) DEFAULT 'IDR',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(company_id, code)
);
```

### 5. Transactions Table
```sql
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    reference_number VARCHAR(100) UNIQUE,
    type VARCHAR(50) NOT NULL CHECK (type IN ('income', 'expense', 'transfer')),
    amount DECIMAL(15,2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'IDR',
    transaction_date DATE NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'completed')),
    
    -- Foreign keys
    from_account_id UUID REFERENCES accounts(id),
    to_account_id UUID REFERENCES accounts(id),
    category_id UUID REFERENCES categories(id),
    vendor_id UUID REFERENCES vendors(id),
    customer_id UUID REFERENCES customers(id),
    
    -- Audit fields
    created_by UUID REFERENCES users(id),
    approved_by UUID REFERENCES users(id),
    approved_at TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 6. Transaction Items Table
```sql
CREATE TABLE transaction_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id UUID NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
    account_id UUID NOT NULL REFERENCES accounts(id),
    amount DECIMAL(15,2) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('debit', 'credit')),
    description TEXT,
    tax_amount DECIMAL(15,2) DEFAULT 0.00,
    tax_rate DECIMAL(5,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 7. Assets Table
```sql
CREATE TABLE assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category_id UUID REFERENCES categories(id),
    acquisition_date DATE NOT NULL,
    acquisition_cost DECIMAL(15,2) NOT NULL,
    current_value DECIMAL(15,2) NOT NULL,
    depreciation_method VARCHAR(50) DEFAULT 'straight_line' CHECK (depreciation_method IN ('straight_line', 'declining_balance')),
    useful_life_years INTEGER,
    salvage_value DECIMAL(15,2) DEFAULT 0.00,
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'sold', 'disposed', 'maintenance')),
    location VARCHAR(255),
    serial_number VARCHAR(100),
    barcode VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 8. Asset Depreciation Table
```sql
CREATE TABLE asset_depreciations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    depreciation_date DATE NOT NULL,
    depreciation_amount DECIMAL(15,2) NOT NULL,
    accumulated_depreciation DECIMAL(15,2) NOT NULL,
    remaining_value DECIMAL(15,2) NOT NULL,
    fiscal_year INTEGER NOT NULL,
    fiscal_month INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 9. Investments Table
```sql
CREATE TABLE investments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('stock', 'bond', 'mutual_fund', 'real_estate', 'crypto')),
    symbol VARCHAR(50),
    description TEXT,
    category_id UUID REFERENCES categories(id),
    initial_investment DECIMAL(15,2) NOT NULL,
    current_value DECIMAL(15,2) NOT NULL,
    acquisition_date DATE NOT NULL,
    quantity DECIMAL(15,6) DEFAULT 1.00,
    currency VARCHAR(10) DEFAULT 'IDR',
    risk_level VARCHAR(50) CHECK (risk_level IN ('low', 'medium', 'high')),
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'sold', 'matured')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 10. Investment Transactions Table
```sql
CREATE TABLE investment_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    investment_id UUID NOT NULL REFERENCES investments(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL CHECK (type IN ('buy', 'sell', 'dividend', 'interest', 'fee')),
    transaction_date DATE NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    quantity DECIMAL(15,6),
    price_per_unit DECIMAL(15,6),
    fees DECIMAL(15,2) DEFAULT 0.00,
    taxes DECIMAL(15,2) DEFAULT 0.00,
    description TEXT,
    related_transaction_id UUID REFERENCES transactions(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 11. Vendors Table
```sql
CREATE TABLE vendors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    address TEXT,
    tax_id VARCHAR(100),
    payment_terms INTEGER DEFAULT 30,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 12. Customers Table
```sql
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    address TEXT,
    tax_id VARCHAR(100),
    credit_limit DECIMAL(15,2) DEFAULT 0.00,
    payment_terms INTEGER DEFAULT 30,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 13. Attachments Table
```sql
CREATE TABLE attachments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_size INTEGER,
    mime_type VARCHAR(100),
    entity_type VARCHAR(50) NOT NULL CHECK (entity_type IN ('transaction', 'asset', 'investment')),
    entity_id UUID NOT NULL,
    uploaded_by UUID REFERENCES users(id),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 14. Audit Logs Table
```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    action VARCHAR(50) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id UUID NOT NULL,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Application Flow

### 1. User Onboarding
- Company registration
- Initial account setup (chart of accounts)
- User invitation and role assignment
- Default categories creation

### 2. Daily Operations
- Transaction recording (income/expense)
- Receipt/document attachment
- Transaction categorization
- Approval workflow for significant transactions

### 3. Asset Management
- Asset registration with depreciation parameters
- Automatic depreciation calculations
- Maintenance scheduling and tracking
- Asset disposal/sale recording

### 4. Investment Tracking
- Investment portfolio setup
- Transaction recording (buy/sell/dividends)
- Market value updates
- Performance analysis

### 5. Reporting & Analysis
- Automated financial statements
- Custom report generation
- Tax preparation support
- Budget vs actual analysis

## Technical Specifications

### Backend API Endpoints
- RESTful API with Next.js API routes
- Authentication: `/api/auth/*`
- Transactions: `/api/transactions/*`
- Assets: `/api/assets/*`
- Investments: `/api/investments/*`
- Reports: `/api/reports/*`

### Security Features
- JWT-based authentication
- Data encryption at rest
- Role-based access control
- Audit logging for all changes
- Input validation and sanitization

### Docker Configuration
- Multi-stage Dockerfile for optimized builds
- PostgreSQL container
- Redis for session storage (optional)
- Volume mounts for file storage

This PRD provides a comprehensive foundation for building the financial management application. The schema is designed to be extensible while maintaining data integrity and supporting complex financial operations.