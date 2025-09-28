"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Tag, Edit, Trash2 } from "lucide-react";

interface Category {
  id: number;
  name: string;
  type: "income" | "expense" | "asset" | "investment";
  description: string;
  color: string;
  isActive: boolean;
  parentId?: number;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const mockCategories: Category[] = [
      {
        id: 1,
        name: "Office Supplies",
        type: "expense",
        description: "Stationery and office materials",
        color: "#3B82F6",
        isActive: true,
      },
      {
        id: 2,
        name: "Project Revenue",
        type: "income",
        description: "Income from client projects",
        color: "#10B981",
        isActive: true,
      },
      {
        id: 3,
        name: "Computer Equipment",
        type: "asset",
        description: "Computers, laptops, and IT equipment",
        color: "#8B5CF6",
        isActive: true,
      },
      {
        id: 4,
        name: "Stocks",
        type: "investment",
        description: "Stock market investments",
        color: "#F59E0B",
        isActive: true,
      },
      {
        id: 5,
        name: "Salaries",
        type: "expense",
        description: "Employee salaries and benefits",
        color: "#EF4444",
        isActive: true,
      },
      {
        id: 6,
        name: "Utilities",
        type: "expense",
        description: "Electricity, water, internet bills",
        color: "#6B7280",
        isActive: true,
      },
      {
        id: 7,
        name: "Consulting",
        type: "income",
        description: "Consulting services income",
        color: "#10B981",
        isActive: true,
      },
      {
        id: 8,
        name: "Real Estate",
        type: "investment",
        description: "Property investments",
        color: "#F59E0B",
        isActive: true,
      },
    ];
    
    setCategories(mockCategories);
    setFilteredCategories(mockCategories);
  }, []);

  // Filter categories
  useEffect(() => {
    let filtered = categories;

    if (searchTerm) {
      filtered = filtered.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter(c => c.type === typeFilter);
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter(c => statusFilter === "active" ? c.isActive : !c.isActive);
    }

    setFilteredCategories(filtered);
  }, [categories, searchTerm, typeFilter, statusFilter]);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'income':
        return 'bg-green-100 text-green-800';
      case 'expense':
        return 'bg-red-100 text-red-800';
      case 'asset':
        return 'bg-blue-100 text-blue-800';
      case 'investment':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Categories</h1>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Category
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Category Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search categories..."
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
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
                <SelectItem value="asset">Asset</SelectItem>
                <SelectItem value="investment">Investment</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((category) => (
              <div key={category.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <Badge className={getTypeColor(category.type)}>
                    {category.type}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{category.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Tag className="h-4 w-4 text-gray-400" />
                    <span className="text-xs text-gray-500">
                      {category.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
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
