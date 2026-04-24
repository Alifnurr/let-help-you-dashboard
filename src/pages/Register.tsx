import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  User, 
  BookOpen, 
  GraduationCap, 
  Upload,
  ClipboardList
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '../components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { toast } from 'sonner';
import { DEPARTMENTS, Student } from '../lib/types';

interface RegisterProps {
  onNavigate: (page: string) => void;
}

const Register: React.FC<RegisterProps> = ({ onNavigate }) => {
  const [step, setStep] = useState(1);
  const totalSteps = 4;
  
  const [formData, setFormData] = useState<Partial<Student>>({
    fullName: '',
    email: '',
    phone: '',
    gender: 'Male',
    birthDate: '',
    department: '',
    previousSchool: '',
    grade12Result: 0,
  });

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final validation
    if (!formData.fullName || !formData.email || !formData.department) {
      toast.error("Please fill all required fields");
      return;
    }

    // Mock registration save
    const newStudent: Student = {
      ...(formData as any),
      id: `STU-${Math.floor(Math.random() * 10000)}`,
      status: 'Pending',
      registeredAt: new Date().toISOString()
    };

    // Save mock data
    const existing = JSON.parse(localStorage.getItem('uog_registrations') || '[]');
    localStorage.setItem('uog_registrations', JSON.stringify([...existing, newStudent]));
    
    toast.success("Registration Submitted Successfully!");
    
    // Auto login as guest student for demo
    localStorage.setItem('uog_user', JSON.stringify({
      role: 'Student',
      student: newStudent
    }));

    setTimeout(() => onNavigate('dashboard'), 1500);
  };

  const updateField = (field: keyof Student, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-primary">Student Registration</h1>
        <p className="text-muted-foreground mt-2">Complete the steps below to apply for the 2024/25 academic year.</p>
      </div>

      {/* Progress Bar */}
      <div className="relative mb-12 flex justify-between items-center px-4">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 -translate-y-1/2" />
        <div 
          className="absolute top-1/2 left-0 h-0.5 bg-primary transition-all duration-300 -z-10 -translate-y-1/2" 
          style={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }}
        />
        
        {[
          { icon: User, label: 'Personal' },
          { icon: BookOpen, label: 'Academic' },
          { icon: GraduationCap, label: 'Program' },
          { icon: ClipboardList, label: 'Review' }
        ].map((s, i) => (
          <div key={i} className="flex flex-col items-center">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 bg-background transition-colors duration-300 ${
                step > i + 1 ? 'border-primary bg-primary text-white' : 
                step === i + 1 ? 'border-primary text-primary shadow-md' : 'border-slate-300 text-slate-400'
              }`}
            >
              {step > i + 1 ? <Check className="w-5 h-5" /> : <s.icon className="w-5 h-5" />}
            </div>
            <span className={`text-xs font-bold mt-2 uppercase tracking-tighter ${step >= i + 1 ? 'text-primary' : 'text-slate-400'}`}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      <Card className="shadow-lg border-primary/10 overflow-hidden">
        <CardHeader className="bg-primary/5 border-b">
          <CardTitle>Step {step}: {
            step === 1 ? 'Personal Information' : 
            step === 2 ? 'Academic History' : 
            step === 3 ? 'Program Selection' : 'Review & Submit'
          }</CardTitle>
          <CardDescription>
            {step === 4 ? 'Please double check your information before final submission.' : 'Fill in the details accurately as they appear on your legal documents.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input 
                      id="fullName" 
                      placeholder="Enter your full name" 
                      value={formData.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@example.com" 
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      placeholder="+251 9XX XXX XXX" 
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select onValueChange={(v) => updateField('gender', v)} defaultValue={formData.gender}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input 
                      id="dob" 
                      type="date" 
                      value={formData.birthDate}
                      onChange={(e) => updateField('birthDate', e.target.value)}
                      required
                    />
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <Label htmlFor="school">Previous School / Preparatory School</Label>
                    <Input 
                      id="school" 
                      placeholder="e.g., Fassilo High School" 
                      value={formData.previousSchool}
                      onChange={(e) => updateField('previousSchool', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="result">Grade 12 Result / GPA</Label>
                    <Input 
                      id="result" 
                      type="number" 
                      step="0.01"
                      placeholder="0.00" 
                      value={formData.grade12Result || ''}
                      onChange={(e) => updateField('grade12Result', parseFloat(e.target.value))}
                      required
                    />
                  </div>
                  <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center space-y-4">
                    <div className="bg-primary/5 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                      <Upload className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold">Upload Transcript (PDF/Image)</h4>
                      <p className="text-sm text-muted-foreground">Max file size 5MB</p>
                    </div>
                    <Button variant="outline" type="button">Select File</Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <Label>Desired Department</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {DEPARTMENTS.map((dept) => (
                        <div 
                          key={dept}
                          onClick={() => updateField('department', dept)}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            formData.department === dept 
                              ? 'border-primary bg-primary/5 shadow-sm' 
                              : 'border-slate-100 hover:border-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              formData.department === dept ? 'border-primary bg-primary' : 'border-slate-300'
                            }`}>
                              {formData.department === dept && <Check className="w-3 h-3 text-white" />}
                            </div>
                            <span className="font-semibold">{dept}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg text-sm text-muted-foreground">
                    <p className="font-bold mb-1">Note:</p>
                    Admission is competitive and based on your Grade 12 results and the number of slots available in each department.
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl border">
                    <div>
                      <h4 className="text-xs uppercase font-bold text-muted-foreground mb-1">Full Name</h4>
                      <p className="font-semibold">{formData.fullName}</p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold text-muted-foreground mb-1">Email</h4>
                      <p className="font-semibold">{formData.email}</p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold text-muted-foreground mb-1">Department</h4>
                      <p className="font-semibold text-primary">{formData.department}</p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold text-muted-foreground mb-1">Grade 12 Result</h4>
                      <p className="font-semibold">{formData.grade12Result}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-4 border rounded-lg bg-yellow-50/50">
                    <input type="checkbox" className="mt-1" id="agree" required />
                    <Label htmlFor="agree" className="text-xs leading-relaxed">
                      I hereby certify that the information provided above is true and complete to the best of my knowledge. I understand that any false information may lead to disqualification.
                    </Label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-12 flex justify-between border-t pt-8">
              <Button 
                type="button" 
                variant="ghost" 
                onClick={prevStep} 
                disabled={step === 1}
              >
                <ChevronLeft className="mr-2 h-4 w-4" /> Previous
              </Button>
              
              {step < totalSteps ? (
                <Button type="button" onClick={nextStep} className="px-8">
                  Continue <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button type="submit" className="bg-primary hover:bg-primary/90 px-10">
                  Complete Registration
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;