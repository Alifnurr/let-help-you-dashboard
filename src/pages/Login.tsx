import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, User, ShieldCheck, Mail, Lock, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';
import { UserRole, Student } from '../lib/types';

interface LoginProps {
  onNavigate: (page: string) => void;
  setUserRole: (role: UserRole) => void;
  setCurrentUser: (student: Student | null) => void;
}

const Login: React.FC<LoginProps> = ({ onNavigate, setUserRole, setCurrentUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (role: 'Student' | 'Admin') => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (role === 'Admin') {
        if (email === 'admin@uog.edu' && password === 'admin123') {
          setUserRole('Admin');
          localStorage.setItem('uog_user', JSON.stringify({ role: 'Admin' }));
          toast.success("Welcome back, Administrator");
          onNavigate('admin');
        } else {
          toast.error("Invalid admin credentials (Hint: admin@uog.edu / admin123)");
        }
      } else {
        // Find in local storage
        const registrations = JSON.parse(localStorage.getItem('uog_registrations') || '[]');
        const student = registrations.find((s: Student) => s.email === email);
        
        if (student) {
          setUserRole('Student');
          setCurrentUser(student);
          localStorage.setItem('uog_user', JSON.stringify({ role: 'Student', student }));
          toast.success(`Welcome back, ${student.fullName}`);
          onNavigate('dashboard');
        } else {
          toast.error("No student record found with this email. Please register first.");
        }
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="container mx-auto flex items-center justify-center min-h-[calc(100vh-8rem)] px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-xl border-primary/10">
          <CardHeader className="text-center space-y-1">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
              <LogIn className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight">University Login</CardTitle>
            <CardDescription>
              Enter your credentials to access your portal
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="student" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="student" className="flex items-center gap-2">
                  <User className="h-4 w-4" /> Student
                </TabsTrigger>
                <TabsTrigger value="admin" className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> Staff
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="student" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="s-email">Registration Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="s-email" 
                      placeholder="name@example.com" 
                      className="pl-10" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="s-pass">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="s-pass" 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-10"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
                <Button 
                  className="w-full h-11 font-bold" 
                  onClick={() => handleLogin('Student')}
                  disabled={loading}
                >
                  {loading ? 'Authenticating...' : 'Sign In as Student'}
                </Button>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    Don't have an account? <button onClick={() => onNavigate('register')} className="text-primary font-bold hover:underline">Apply Now</button>
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="admin" className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 p-3 rounded-md mb-4 flex gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 shrink-0" />
                  <p className="text-xs text-amber-800">
                    Restricted access. Use staff email and unique security token for authentication.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="a-email">Staff Email</Label>
                  <Input 
                    id="a-email" 
                    placeholder="admin@uog.edu.et" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="a-pass">Security Key</Label>
                  <Input 
                    id="a-pass" 
                    type="password" 
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button 
                  className="w-full h-11 font-bold" 
                  variant="secondary"
                  onClick={() => handleLogin('Admin')}
                  disabled={loading}
                >
                  {loading ? 'Authenticating...' : 'Admin Secure Login'}
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="flex flex-col border-t bg-slate-50 p-4">
            <button className="text-xs text-muted-foreground hover:text-primary transition-colors">Forgot password or having issues?</button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
};

export default Login;