"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signIn } from "@/lib/auth/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignIn(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    async function handleSubmit(e: React.FormEvent){
        e.preventDefault();

        setError("");
        setLoading(true);

        try{
            const result = await signIn.email({
                                email,
                                password
                            });
            if(result.error){
                setError(result.error.message ?? "Failed to Sign in");
            }else{
                router.push("/dashboard");
            }
        }catch(err){
            setError("An unexpected error occurred!");
        }finally{
            setLoading(false);
        }
    }
    return (
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-white p-4">
            <Card className="w-full max-w-md border-gray-200 shadow-lg">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold text-black">Sign In</CardTitle>
                    <CardDescription className="text-gray-600">Enter your credentials to access your account</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <CardContent className="space-y-4">
                        {error && (
                        <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                            {error}
                        </div>
                        )}
                        <div className="space-y-2">
                            <Label className="text-gray-700" htmlFor="email">Email address: </Label>
                            <Input className="border-gray-300 focus:border-primary focus:ring-primary" value={email} onChange={(e) => setEmail(e.target.value)} id="email" type="email" placeholder="johnDoe@email.com" required/>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-gray-700" htmlFor="password">Password: </Label>
                            <Input className="border-gray-300 focus:border-primary focus:ring-primary" id="password" type="password" placeholder="Pass@123" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required/>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-4">
                        <Button className="w-full bg-primary hover:bg-primary/90" type="submit" disabled={loading}>
                            {loading ? "Authenticating..." : "Sign In"}
                        </Button>
                        <p className="text-center text-sm text-gray-600">
                            New User? <Link className="font-medium text-primary hover:underline" href={'/sign-up'}>Sign up</Link>
                        </p>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}