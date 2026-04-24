import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Download, 
  Printer, 
  Calendar,
  BookMarked,
  CreditCard
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Student } from '../lib/types';

interface DashboardProps {
  student: Student | null;
  onNavigate: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ student, onNavigate }) => {
  if (!student) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <AlertCircle className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-bold">No Student Data Found</h2>
        <Button onClick={() => onNavigate('login')}>Please Login</Button>
      </div>
    );
  }

  const statusColors = {
    Pending: 'bg-amber-100 text-amber-700 border-amber-200',
    Approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Rejected: 'bg-rose-100 text-rose-700 border-rose-200'
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome, {student.fullName}</h1>
          <p className="text-muted-foreground mt-1">Student ID: {student.id} | Program: {student.department}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Printer className="h-4 w-4" /> Print Form
          </Button>
          <Button className="flex items-center gap-2">
            <Download className="h-4 w-4" /> ID Preview
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Status Card */}
          <Card className="overflow-hidden border-none shadow-md">
            <div className="h-2 bg-primary" />
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Registration Status</CardTitle>
                <Badge className={statusColors[student.status]}>{student.status}</Badge>
              </div>
              <CardDescription>Current status of your admission application</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50">
                <div className={`p-3 rounded-full ${student.status === 'Approved' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                  {student.status === 'Approved' ? <CheckCircle2 className="h-6 w-6" /> : <Clock className="h-6 w-6" />}
                </div>
                <div>
                  <h4 className="font-bold">{student.status === 'Approved' ? 'Admission Confirmed' : 'Under Review'}</h4>
                  <p className="text-sm text-muted-foreground">
                    {student.status === 'Approved' 
                      ? 'Congratulations! You have been accepted into the College of Informatics.' 
                      : 'The registrar office is currently verifying your documents. This usually takes 3-5 business days.'}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span>Application Progress</span>
                  <span>{student.status === 'Approved' ? '100%' : '65%'}</span>
                </div>
                <Progress value={student.status === 'Approved' ? 100 : 65} className="h-2" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Form Submitted', done: true },
                  { label: 'Document Verified', done: student.status === 'Approved' },
                  { label: 'HOD Approval', done: student.status === 'Approved' },
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    {step.done ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Clock className="h-4 w-4 text-slate-300" />}
                    <span className={step.done ? 'text-foreground font-medium' : 'text-muted-foreground'}>{step.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Academic Profile */}
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Academic Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <h4 className="text-xs font-bold uppercase text-muted-foreground mb-1">Assigned Dept</h4>
                  <p className="font-semibold text-primary">{student.department}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-muted-foreground mb-1">Grade 12 Result</h4>
                  <p className="font-semibold">{student.grade12Result}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-muted-foreground mb-1">School</h4>
                  <p className="font-semibold">{student.previousSchool}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-muted-foreground mb-1">Batch</h4>
                  <p className="font-semibold">2024/25</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-8">
          {/* Notifications */}
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" /> Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  { title: 'Orientation Day', date: 'Oct 15, 2024', tag: 'Academic' },
                  { title: 'Dorm Placement', date: 'Oct 12, 2024', tag: 'Services' },
                  { title: 'Course Add/Drop', date: 'Oct 20, 2024', tag: 'Admin' },
                ].map((event, i) => (
                  <div key={i} className="p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <h5 className="font-bold text-sm">{event.title}</h5>
                      <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded uppercase font-bold text-slate-500">{event.tag}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{event.date}</p>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full rounded-t-none border-t text-xs">View Academic Calendar</Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-24 flex flex-col gap-2 rounded-2xl bg-white shadow-sm hover:shadow-md border-primary/10">
              <BookMarked className="h-6 w-6 text-primary" />
              <span className="text-xs font-bold">Curriculum</span>
            </Button>
            <Button variant="outline" className="h-24 flex flex-col gap-2 rounded-2xl bg-white shadow-sm hover:shadow-md border-primary/10">
              <CreditCard className="h-6 w-6 text-primary" />
              <span className="text-xs font-bold">Payments</span>
            </Button>
          </div>

          <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10 text-center">
            <h4 className="font-bold text-primary mb-2">Need Help?</h4>
            <p className="text-xs text-muted-foreground mb-4">Contact the Registrar's Office for assistance with your registration.</p>
            <Button size="sm" variant="outline" className="w-full">Support Ticket</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;