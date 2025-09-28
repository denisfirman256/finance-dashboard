"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Shield, User, Calendar, Eye } from "lucide-react";

interface AuditLog {
  id: number;
  action: string;
  entityType: string;
  entityId: string;
  user: string;
  timestamp: string;
  ipAddress: string;
  userAgent: string;
  oldValues?: Record<string, unknown>;
  newValues?: Record<string, unknown>;
}

export default function AuditLogsPage() {
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<AuditLog[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [entityFilter, setEntityFilter] = useState("all");

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const mockAuditLogs: AuditLog[] = [
      {
        id: 1,
        action: "CREATE",
        entityType: "transaction",
        entityId: "TXN-001",
        user: "John Doe",
        timestamp: "2024-01-15 10:30:00",
        ipAddress: "192.168.1.100",
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        newValues: { amount: 1500000, type: "expense" },
      },
      {
        id: 2,
        action: "UPDATE",
        entityType: "transaction",
        entityId: "TXN-001",
        user: "Jane Smith",
        timestamp: "2024-01-15 11:15:00",
        ipAddress: "192.168.1.101",
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
        oldValues: { status: "pending" },
        newValues: { status: "approved" },
      },
      {
        id: 3,
        action: "CREATE",
        entityType: "asset",
        entityId: "AST-001",
        user: "Mike Johnson",
        timestamp: "2024-01-16 09:20:00",
        ipAddress: "192.168.1.102",
        userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36",
        newValues: { name: "MacBook Pro", value: 25000000 },
      },
      {
        id: 4,
        action: "DELETE",
        entityType: "category",
        entityId: "CAT-005",
        user: "Sarah Wilson",
        timestamp: "2024-01-16 14:45:00",
        ipAddress: "192.168.1.103",
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        oldValues: { name: "Old Category", isActive: true },
      },
      {
        id: 5,
        action: "UPDATE",
        entityType: "investment",
        entityId: "INV-001",
        user: "David Brown",
        timestamp: "2024-01-17 16:30:00",
        ipAddress: "192.168.1.104",
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
        oldValues: { currentValue: 10000000 },
        newValues: { currentValue: 12500000 },
      },
    ];
    
    setAuditLogs(mockAuditLogs);
    setFilteredLogs(mockAuditLogs);
  }, []);

  // Filter audit logs
  useEffect(() => {
    let filtered = auditLogs;

    if (searchTerm) {
      filtered = filtered.filter(log => 
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.entityType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.entityId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.user.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (actionFilter !== "all") {
      filtered = filtered.filter(log => log.action === actionFilter);
    }

    if (entityFilter !== "all") {
      filtered = filtered.filter(log => log.entityType === entityFilter);
    }

    setFilteredLogs(filtered);
  }, [auditLogs, searchTerm, actionFilter, entityFilter]);

  const getActionColor = (action: string) => {
    switch (action) {
      case 'CREATE':
        return 'bg-green-100 text-green-800';
      case 'UPDATE':
        return 'bg-blue-100 text-blue-800';
      case 'DELETE':
        return 'bg-red-100 text-red-800';
      case 'LOGIN':
        return 'bg-purple-100 text-purple-800';
      case 'LOGOUT':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getEntityColor = (entityType: string) => {
    switch (entityType) {
      case 'transaction':
        return 'bg-blue-100 text-blue-800';
      case 'asset':
        return 'bg-green-100 text-green-800';
      case 'investment':
        return 'bg-yellow-100 text-yellow-800';
      case 'category':
        return 'bg-purple-100 text-purple-800';
      case 'user':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Audit Logs</h1>
        <Button variant="outline">
          <Shield className="h-4 w-4 mr-2" />
          Export Logs
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>System Audit Trail</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search audit logs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="CREATE">Create</SelectItem>
                <SelectItem value="UPDATE">Update</SelectItem>
                <SelectItem value="DELETE">Delete</SelectItem>
                <SelectItem value="LOGIN">Login</SelectItem>
                <SelectItem value="LOGOUT">Logout</SelectItem>
              </SelectContent>
            </Select>
            <Select value={entityFilter} onValueChange={setEntityFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Entity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Entities</SelectItem>
                <SelectItem value="transaction">Transaction</SelectItem>
                <SelectItem value="asset">Asset</SelectItem>
                <SelectItem value="investment">Investment</SelectItem>
                <SelectItem value="category">Category</SelectItem>
                <SelectItem value="user">User</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {filteredLogs.map((log) => (
              <div key={log.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="h-4 w-4 text-gray-500" />
                    <Badge className={getActionColor(log.action)}>
                      {log.action}
                    </Badge>
                    <Badge className={getEntityColor(log.entityType)}>
                      {log.entityType}
                    </Badge>
                    <span className="font-medium">{log.entityId}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-1">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {log.user}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {log.timestamp}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    IP: {log.ipAddress} • {log.userAgent.substring(0, 50)}...
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
