"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, TrendingUp, TrendingDown, DollarSign } from "lucide-react";

interface Investment {
  id: string;
  name: string;
  type: "stock" | "bond" | "mutual_fund" | "real_estate" | "crypto";
  symbol: string;
  description: string;
  categoryId: string;
  initialInvestment: number;
  currentValue: number;
  acquisitionDate: string;
  quantity: number;
  currency: string;
  riskLevel: "low" | "medium" | "high";
  status: "active" | "sold" | "matured";
}

export default function InvestmentsPage() {
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [filteredInvestments, setFilteredInvestments] = useState<Investment[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");

  // Fetch investments from API
  useEffect(() => {
    const fetchInvestments = async () => {
      try {
        const response = await fetch('/api/investments');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        // Transform API data to match Investment interface
        const transformedData = data.map((item: any) => ({
          id: item.id,
          name: item.name,
          type: item.type,
          symbol: item.symbol,
          description: item.description,
          categoryId: item.categoryId,
          initialInvestment: parseFloat(item.initialInvestment),
          currentValue: parseFloat(item.currentValue),
          acquisitionDate: item.acquisitionDate,
          quantity: parseFloat(item.quantity),
          currency: item.currency,
          riskLevel: item.riskLevel,
          status: item.status,
        }));
        
        setInvestments(transformedData);
        setFilteredInvestments(transformedData);
      } catch (error) {
        console.error("Error fetching investments:", error);
        // Fallback to empty array on error
        setInvestments([]);
        setFilteredInvestments([]);
      }
    };

    fetchInvestments();
  }, []);

  // Filter investments
  useEffect(() => {
    let filtered = investments;

    if (searchTerm) {
      filtered = filtered.filter(i => 
        i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter(i => i.type === typeFilter);
    }

    if (riskFilter !== "all") {
      filtered = filtered.filter(i => i.riskLevel === riskFilter);
    }

    setFilteredInvestments(filtered);
  }, [investments, searchTerm, typeFilter, riskFilter]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'sold':
        return 'bg-blue-100 text-blue-800';
      case 'matured':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateReturn = (initial: number, current: number) => {
    return ((current - initial) / initial) * 100;
  };

  const getReturnIcon = (returnPercentage: number) => {
    return returnPercentage >= 0 ? 
      <TrendingUp className="h-4 w-4 text-green-600" /> : 
      <TrendingDown className="h-4 w-4 text-red-600" />;
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Investments</h1>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Investment
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Investment Portfolio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search investments..."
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
                <SelectItem value="stock">Stock</SelectItem>
                <SelectItem value="bond">Bond</SelectItem>
                <SelectItem value="mutual_fund">Mutual Fund</SelectItem>
                <SelectItem value="real_estate">Real Estate</SelectItem>
                <SelectItem value="crypto">Crypto</SelectItem>
              </SelectContent>
            </Select>
            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Risk Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk Levels</SelectItem>
                <SelectItem value="low">Low Risk</SelectItem>
                <SelectItem value="medium">Medium Risk</SelectItem>
                <SelectItem value="high">High Risk</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {filteredInvestments.map((investment) => {
              const returnPercentage = calculateReturn(investment.initialInvestment, investment.currentValue);
              const isPositive = returnPercentage >= 0;
              
              return (
                <div key={investment.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign className="h-4 w-4 text-gray-500" />
                      <span className="font-medium">{investment.name}</span>
                      <span className="text-sm text-gray-500">({investment.symbol})</span>
                      <Badge className={getRiskColor(investment.riskLevel)}>
                        {investment.riskLevel} risk
                      </Badge>
                      <Badge className={getStatusColor(investment.status)}>
                        {investment.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{investment.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>Type: {investment.type.replace('_', ' ')}</span>
                      <span>• Category: {investment.categoryId}</span>
                      <span>• Quantity: {investment.quantity}</span>
                      <span>• Acquired: {investment.acquisitionDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Initial Investment</div>
                      <div className="font-semibold">{formatCurrency(investment.initialInvestment)}</div>
                      <div className="text-sm text-gray-500">Current Value</div>
                      <div className="font-semibold text-green-600">{formatCurrency(investment.currentValue)}</div>
                      <div className="flex items-center gap-1 text-sm">
                        {getReturnIcon(returnPercentage)}
                        <span className={isPositive ? 'text-green-600' : 'text-red-600'}>
                          {isPositive ? '+' : ''}{returnPercentage.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">View</Button>
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Trade</Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
