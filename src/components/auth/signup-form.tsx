
"use client";

import { useState } from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { handleSignup } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { z } from "zod";

const technologies = [
  "Next.js", "TypeScript", "Tailwind CSS", "Stripe", 
  "React Native", "Firebase", "TensorFlow.js",
  "Node.js", "WebSockets", "React", "Monaco Editor",
  "HTML", "CSS", "JavaScript", "API", "Vue.js"
];
const uniqueTechnologies = [...new Set(technologies)];


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button className="w-full" disabled={pending}>
      {pending ? "Creating account..." : "Create an account"}
    </Button>
  );
}

const signupSchema = z.object({
  displayName: z.string().min(2, 'Display name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});


export function SignupForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    displayName: "",
    email: "",
    password: "",
    skills: [] as string[],
  });
  const [state, formAction] = useActionState(handleSignup, null);

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = signupSchema.safeParse(formData);
    if(validation.success) {
      setStep(2);
    } else {
        // This is a basic way to show errors.
        // A real app might integrate this with the action state.
        const errors = validation.error.flatten().fieldErrors;
        alert(Object.values(errors).flat().join('\n'));
    }
  }

  const handleSkillChange = (skill: string) => {
    setFormData(prev => {
        const newSkills = prev.skills.includes(skill) 
            ? prev.skills.filter(s => s !== skill)
            : [...prev.skills, skill];
        return {...prev, skills: newSkills};
    });
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({...prev, [name]: value}));
  }

  const extendedFormAction = (payload: FormData) => {
      formData.skills.forEach(skill => {
          payload.append('skills[]', skill);
      });
      formAction(payload);
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl">
            {step === 1 ? 'Sign Up' : 'Tell us what you like'}
          </CardTitle>
          <CardDescription>
            {step === 1 
              ? 'Enter your information to create an account' 
              : 'This will help us recommend the best projects for you. (Optional)'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={extendedFormAction}>
            {state?.error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
              </Alert>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input id="displayName" name="displayName" placeholder="John Doe" required value={formData.displayName} onChange={handleFormChange} />
                  {state?.errors?.displayName && <p className="text-sm font-medium text-destructive">{state.errors.displayName[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    value={formData.email} onChange={handleFormChange}
                  />
                  {state?.errors?.email && <p className="text-sm font-medium text-destructive">{state.errors.email[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" name="password" type="password" required value={formData.password} onChange={handleFormChange} />
                  {state?.errors?.password && <p className="text-sm font-medium text-destructive">{state.errors.password[0]}</p>}
                </div>
                <Button onClick={handleNextStep} className="w-full">Next</Button>
              </div>
            )}
            
            {step === 2 && (
              <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Select your interested tech areas:</Label>
                    <div className="grid grid-cols-2 gap-2 max-h-60 overflow-auto p-2 border rounded-md">
                        {uniqueTechnologies.map(tech => (
                            <div key={tech} className="flex items-center space-x-2">
                                <Checkbox 
                                    id={tech} 
                                    checked={formData.skills.includes(tech)}
                                    onCheckedChange={() => handleSkillChange(tech)}
                                />
                                <Label htmlFor={tech} className="text-sm font-normal">{tech}</Label>
                            </div>
                        ))}
                    </div>
                  </div>

                  <input type="hidden" name="displayName" value={formData.displayName} />
                  <input type="hidden" name="email" value={formData.email} />
                  <input type="hidden" name="password" value={formData.password} />
                  
                  <SubmitButton />
                   <Button variant="outline" className="w-full" onClick={() => setStep(1)}>Back</Button>
              </div>
            )}
          </form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline">
              Login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
