
"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Languages, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleLogin = async () => {
        setIsLoading(true);
        setError(null);
        // Placeholder for login logic
        console.log("Logging in with:", email, password);
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
        setIsLoading(false);
        router.push('/');
    };
    
    const handleSignUp = async () => {
        setIsLoading(true);
        setError(null);
        // Placeholder for signup logic
        console.log("Signing up with:", email, password);
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
        setIsLoading(false);
        router.push('/');
    };


    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-md mx-4">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="bg-primary p-3 rounded-lg inline-block">
                            <Languages className="size-8 text-primary-foreground" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl font-headline">Welcome to GLEN</CardTitle>
                    <CardDescription>Global Language Exchange Network</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input 
                                id="email" 
                                type="email" 
                                placeholder="name@example.com" 
                                required 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input 
                                id="password" 
                                type="password" 
                                placeholder="••••••••"
                                required 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>
                        {error && (
                            <p className="text-sm text-center text-destructive">{error}</p>
                        )}
                        <div className="flex flex-col sm:flex-row gap-2">
                            <Button 
                                type="button" 
                                className="w-full" 
                                disabled={isLoading || !email || !password} 
                                onClick={handleLogin}
                            >
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Log In
                            </Button>
                            <Button 
                                type="button" 
                                variant="outline" 
                                className="w-full" 
                                disabled={isLoading || !email || !password}
                                onClick={handleSignUp}
                            >
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Sign Up
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
