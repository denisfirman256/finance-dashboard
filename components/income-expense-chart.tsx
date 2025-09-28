"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { month: "Jan", income: 125000000, expenses: 45000000 },
  { month: "Feb", income: 150000000, expenses: 52000000 },
  { month: "Mar", income: 180000000, expenses: 48000000 },
  { month: "Apr", income: 200000000, expenses: 55000000 },
  { month: "May", income: 175000000, expenses: 60000000 },
  { month: "Jun", income: 220000000, expenses: 58000000 },
  { month: "Jul", income: 250000000, expenses: 65000000 },
  { month: "Aug", income: 280000000, expenses: 70000000 },
  { month: "Sep", income: 300000000, expenses: 75000000 },
  { month: "Oct", income: 320000000, expenses: 80000000 },
  { month: "Nov", income: 350000000, expenses: 85000000 },
  { month: "Dec", income: 400000000, expenses: 90000000 },
];

export function IncomeExpenseChart() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Income vs Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis 
              tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
            />
            <Tooltip 
              formatter={(value: number, name: string) => [
                formatCurrency(value),
                name === 'income' ? 'Income' : 'Expenses'
              ]}
            />
            <Area
              type="monotone"
              dataKey="income"
              stackId="1"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.6}
            />
            <Area
              type="monotone"
              dataKey="expenses"
              stackId="2"
              stroke="#ef4444"
              fill="#ef4444"
              fillOpacity={0.6}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
