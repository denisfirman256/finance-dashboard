"use client";

import { useState, useEffect } from "react";
import { DashboardOverview } from "@/components/dashboard-overview";
import { RecentTransactions } from "@/components/recent-transactions";
import { MonthlyTrendChart } from "@/components/monthly-trend-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, RefreshCw, TrendingUp, AlertCircle } from "lucide-react";

interface DashboardData {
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
  recentTransactions: any[];
  topCategories: any[];
  monthlyTrend: any[];
}

export default function Page() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/dashboard');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const dashboardData = await response.json();
      setData(dashboardData);
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDateTime = (date: Date) => {
    return new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  };

  if (loading) {
    return (
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
          <AlertCircle className="h-8 w-8 text-red-500" />
          <p className="text-red-500 font-medium">Error loading dashboard</p>
          <p className="text-muted-foreground text-sm">{error}</p>
          <button
            onClick={fetchDashboardData}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
          <AlertCircle className="h-8 w-8 text-yellow-500" />
          <p className="text-yellow-500 font-medium">No data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      {/* Header */}
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <div className="flex items-center justify-between px-4 lg:px-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Financial overview and business metrics
            </p>
          </div>
          <div className="flex items-center gap-4">
            {lastUpdated && (
              <div className="text-sm text-muted-foreground">
                Last updated: {formatDateTime(lastUpdated)}
              </div>
            )}
            <button
              onClick={fetchDashboardData}
              className="flex items-center gap-2 px-3 py-2 border rounded-md hover:bg-accent"
              disabled={loading}
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Dashboard Overview */}
        <div className="px-4 lg:px-6">
          <DashboardOverview summary={data.summary} />
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 px-4 lg:px-6 md:grid-cols-2">
          {/* Monthly Trend Chart */}
          <MonthlyTrendChart data={data.monthlyTrend} />
          
          {/* Top Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Top Categories</CardTitle>
            </CardHeader>
            <CardContent>
              {data.topCategories.length > 0 ? (
                <div className="space-y-4">
                  {data.topCategories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-full">
                          <TrendingUp className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">
                            {category.categoryId || 'Uncategorized'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {category.transactionCount} transactions
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">
                          {formatCurrency(Number(category.totalAmount) || 0)}
                        </p>
                        <Badge variant="secondary" className="text-xs">
                          #{index + 1}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No category data available
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="px-4 lg:px-6">
          <RecentTransactions transactions={data.recentTransactions} />
        </div>
      </div>
    </div>
  );
}
