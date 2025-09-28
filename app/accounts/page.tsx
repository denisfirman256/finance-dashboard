"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Database, Edit, Trash2, DollarSign } from "lucide-react";

interface Account {
  id: number;
  code: string;
  name: string;
  type: "asset" | "liability" | "equity" | "income" | "expense";
  subType: string;
  description: string;
  isActive: boolean;
  balance: number;
  currency: string;
}

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [filteredAccounts, setFilteredAccounts] = useState<Account[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const mockAccounts: Account[] = [
      {
        id: 1,
        code: "1001",
        name: "Cash",
        type: "asset",
        subType: "Current Asset",
        description: "Cash on hand and in bank",
        isActive: true,
        balance: 50000000,
        currency: "IDR",
      },
      {
        id: 2,
        code: "1002",
        name: "Accounts Receivable",
        type: "asset",
        subType: "Current Asset",
        description: "Money owed by customers",
        isActive: true,
        balance: 25000000,
        currency: "IDR",
      },
      {
        id: 3,
        code: "1501",
        name: "Office Equipment",
        type: "asset",
        subType: "Fixed Asset",
        description: "Computers, furniture, etc.",
        isActive: true,
        balance: 100000000,
        currency: "IDR",
      },
      {
        id: 4,
        code: "2001",
        name: "Accounts Payable",
        type: "liability",
        subType: "Current Liability",
        description: "Money owed to suppliers",
        isActive: true,
        balance: 15000000,
        currency: "IDR",
      },
      {
        id: 5,
        code: "3001",
        name: "Owner's Equity",
        type: "equity",
        subType: "Capital",
        description: "Owner's investment in the business",
        isActive: true,
        balance: 200000000,
        currency: "IDR",
      },
      {
        id: 6,
        code: "4001",
        name: "Service Revenue",
        type: "income",
        subType: "Operating Revenue",
        description: "Income from services",
        isActive: true,
        balance: 500000000,
        currency: "IDR",
      },
      {
        id: 7,
        code: "5001",
        name: "Office Supplies",
        type: "expense",
        subType: "Operating Expense",
        description: "Office supplies and materials",
        isActive: true,
        balance: 5000000,
        currency: "IDR",
      },
      {
        id: 8,
        code: "5002",
        name: "Salaries",
        type: "expense",
        subType: "Operating Expense",
        description: "Employee salaries",
        isActive: true,
        balance: 100000000,
        currency: "IDR",
      },
    ];
    
    setAccounts(mockAccounts);
    setFilteredAccounts(mockAccounts);
  }, []);

  // Filter accounts
  useEffect(() => {
    let filtered = accounts;

    if (searchTerm) {
      filtered = filtered.filter(a => 
        a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter(a => a.type === typeFilter);
    }

    setFilteredAccounts(filtered);
  }, [accounts, searchTerm, typeFilter]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'asset':
        return 'bg-blue-100 text-blue-800';
      case 'liability':
        return 'bg-red-100 text-red-800';
      case 'equity':
        return 'bg-green-100 text-green-800';
      case 'income':
        return 'bg-purple-100 text-purple-800';
      case 'expense':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getBalanceColor = (type: string, balance: number) => {
    if (type === 'asset' || type === 'expense') {
      return balance > 0 ? 'text-green-600' : 'text-red-600';
    } else {
      return balance > 0 ? 'text-red-600' : 'text-green-600';
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Chart of Accounts</h1>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Account
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search accounts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="asset">Asset</SelectItem>
                <SelectItem value="liability">Liability</SelectItem>
                <SelectItem value="equity">Equity</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            {filteredAccounts.map((account) => (
              <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Database className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">{account.code}</span>
                    <span className="font-medium">{account.name}</span>
                    <Badge className={getTypeColor(account.type)}>
                      {account.type}
                    </Badge>
                    <Badge variant="outline">
                      {account.subType}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{account.description}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>Currency: {account.currency}</span>
                    <span>• Status: {account.isActive ? 'Active' : 'Inactive'}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm text-gray-500">Balance</div>
                    <div className={`font-semibold ${getBalanceColor(account.type, account.balance)}`}>
                      {formatCurrency(account.balance)}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View</Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
