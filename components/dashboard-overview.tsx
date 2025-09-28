"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, Users, Building, TrendingUp as InvestmentIcon, Package } from "lucide-react";

interface DashboardOverviewProps {
  summary: {
    financial: {
      totalIncome: number;
      totalExpenses: number;
      netProfit: number;
      profitMargin: number;
      pendingTransactions: number;
      completedTransactions: number;
      totalTransactions: number;
    };
    customers: {
      totalCustomers: number;
      activeCustomers: number;
    };
    vendors: {
      totalVendors: number;
      activeVendors: number;
    };
    investments: {
      totalInvestments: number;
      activeInvestments: number;
      totalInvestmentValue: number;
      totalInitialInvestment: number;
      investmentGrowth: number;
    };
    assets: {
      totalAssets: number;
      activeAssets: number;
      totalAssetValue: number;
      totalAcquisitionCost: number;
      assetDepreciation: number;
    };
    accounts: {
      totalAccounts: number;
      activeAccounts: number;
      totalBalance: number;
    };
  };
}

export function DashboardOverview({ summary }: DashboardOverviewProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {/* Financial Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(summary.financial.netProfit)}</div>
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            {summary.financial.profitMargin >= 0 ? (
              <TrendingUp className="h-3 w-3 text-green-600" />
            ) : (
              <TrendingDown className="h-3 w-3 text-red-600" />
            )}
            <span className={summary.financial.profitMargin >= 0 ? "text-green-600" : "text-red-600"}>
              {formatPercentage(summary.financial.profitMargin)}
            </span>
            <span>profit margin</span>
          </div>
          <div className="mt-2 space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-green-600">Income:</span>
              <span>{formatCurrency(summary.financial.totalIncome)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-red-600">Expenses:</span>
              <span>{formatCurrency(summary.financial.totalExpenses)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Customers Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Customers</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summary.customers.totalCustomers}</div>
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Badge variant="secondary" className="text-green-600">
              {summary.customers.activeCustomers} active
            </Badge>
            <span>total customers</span>
          </div>
          <div className="mt-2">
            <div className="flex justify-between text-xs">
              <span>Active rate:</span>
              <span>
                {summary.customers.totalCustomers > 0 
                  ? ((summary.customers.activeCustomers / summary.customers.totalCustomers) * 100).toFixed(1)
                  : 0}%
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Investments Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Investments</CardTitle>
          <InvestmentIcon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(summary.investments.totalInvestmentValue)}</div>
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            {summary.investments.investmentGrowth >= 0 ? (
              <TrendingUp className="h-3 w-3 text-green-600" />
            ) : (
              <TrendingDown className="h-3 w-3 text-red-600" />
            )}
            <span className={summary.investments.investmentGrowth >= 0 ? "text-green-600" : "text-red-600"}>
              {formatPercentage(summary.investments.investmentGrowth)}
            </span>
            <span>growth</span>
          </div>
          <div className="mt-2 space-y-1">
            <div className="flex justify-between text-xs">
              <span>Active:</span>
              <span>{summary.investments.activeInvestments}/{summary.investments.totalInvestments}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span>Initial:</span>
              <span>{formatCurrency(summary.investments.totalInitialInvestment)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Assets Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Assets</CardTitle>
          <Package className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(summary.assets.totalAssetValue)}</div>
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Badge variant="secondary">
              {summary.assets.activeAssets} active
            </Badge>
            <span>of {summary.assets.totalAssets} total</span>
          </div>
          <div className="mt-2 space-y-1">
            <div className="flex justify-between text-xs">
              <span>Depreciation:</span>
              <span className="text-red-600">
                {formatPercentage(summary.assets.assetDepreciation)}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span>Acquisition:</span>
              <span>{formatCurrency(summary.assets.totalAcquisitionCost)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Metrics */}
      <Card className="md:col-span-2 lg:col-span-4">
        <CardHeader>
          <CardTitle className="text-lg">Additional Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Vendors</span>
                <Building className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{summary.vendors.totalVendors}</div>
              <div className="text-xs text-muted-foreground">
                {summary.vendors.activeVendors} active vendors
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Transactions</span>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{summary.financial.totalTransactions}</div>
              <div className="text-xs text-muted-foreground">
                {summary.financial.pendingTransactions} pending, {summary.financial.completedTransactions} completed
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Accounts</span>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{summary.accounts.totalAccounts}</div>
              <div className="text-xs text-muted-foreground">
                {summary.accounts.activeAccounts} active accounts
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Total Balance</span>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{formatCurrency(summary.accounts.totalBalance)}</div>
              <div className="text-xs text-muted-foreground">
                Across all accounts
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
