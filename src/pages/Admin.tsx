import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  ExternalLink,
  Download,
  MoreVertical,
  BarChart3,
  Clock,
  GraduationCap
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '../components/ui/dropdown-menu';
import { toast } from 'sonner';
import { Student, DEPARTMENTS } from '../lib/types';

interface AdminProps {
  onNavigate: (page: string) => void;
}

const Admin: React.FC<AdminProps> = () => {
  const [registrations, setRegistrations] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('All');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('uog_registrations') || '[]');
    setRegistrations(data);
  }, []);

  const updateStatus = (id: string, status: 'Approved' | 'Rejected') => {
    const updated = registrations.map(reg => 
      reg.id === id ? { ...reg, status } : reg
    );
    setRegistrations(updated);
    localStorage.setItem('uog_registrations', JSON.stringify(updated));
    toast.success(`Student application ${status.toLowerCase()}`);
  };

  const filtered = registrations.filter(reg => {
    const matchesSearch = reg.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || reg.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = filterDept === 'All' || reg.department === filterDept;
    return matchesSearch && matchesDept;
  });

  const stats = {
    total: registrations.length,
    pending: registrations.filter(r => r.status === 'Pending').length,
    approved: registrations.filter(r => r.status === 'Approved').length,
    rejected: registrations.filter(r => r.status === 'Rejected').length,
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Admin Management</h1>
          <p className="text-muted-foreground mt-1">Review and manage student admissions for the College of Informatics.</p>
        </div>
        <Button className="flex items-center gap-2">
          <Download className="h-4 w-4" /> Export Report
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Applications', value: stats.total, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Pending Review', value: stats.pending, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Approved Students', value: stats.approved, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Rejected / Incomplete', value: stats.rejected, icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters & Table */}
      <Card className="shadow-sm">
        <CardHeader className="border-b pb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <CardTitle>Application Records</CardTitle>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search students..." 
                  className="pl-10 w-full" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Filter className="h-4 w-4" /> Dept: {filterDept}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setFilterDept('All')}>All Departments</DropdownMenuItem>
                  {DEPARTMENTS.map(d => (
                    <DropdownMenuItem key={d} onClick={() => setFilterDept(d)}>{d}</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="font-bold">Student ID</TableHead>
                  <TableHead className="font-bold">Full Name</TableHead>
                  <TableHead className="font-bold">Department</TableHead>
                  <TableHead className="font-bold">G12 Result</TableHead>
                  <TableHead className="font-bold text-center">Status</TableHead>
                  <TableHead className="font-bold text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length > 0 ? filtered.map((reg) => (
                  <TableRow key={reg.id}>
                    <TableCell className="font-mono text-xs font-bold text-primary">{reg.id}</TableCell>
                    <TableCell>
                      <div className="font-semibold">{reg.fullName}</div>
                      <div className="text-xs text-muted-foreground">{reg.email}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{reg.department}</Badge>
                    </TableCell>
                    <TableCell className="font-semibold">{reg.grade12Result}</TableCell>
                    <TableCell className="text-center">
                      <Badge className={
                        reg.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                        reg.status === 'Rejected' ? 'bg-rose-100 text-rose-700' :
                        'bg-amber-100 text-amber-700'
                      }>
                        {reg.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => updateStatus(reg.id, 'Approved')} className="text-emerald-600">
                            <CheckCircle className="mr-2 h-4 w-4" /> Approve Admission
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => updateStatus(reg.id, 'Rejected')} className="text-rose-600">
                            <XCircle className="mr-2 h-4 w-4" /> Reject Application
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <ExternalLink className="mr-2 h-4 w-4" /> View Documents
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                      No matching records found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Admin;