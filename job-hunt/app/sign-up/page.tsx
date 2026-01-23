"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useState } from "react";
import { signUp } from "@/lib/auth/auth-client";
import { useRouter } from "next/navigation";

export default function SignUp(){
    const [name, setName] = useState("");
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
            const result = await signUp.email({
                                name,
                                email,
                                password
                            });
            if(result.error){
                setError(result.error.message ?? "Failed to Sign up");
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
                    <CardTitle className="text-2xl font-bold text-black">Sign Up</CardTitle>
                    <CardDescription className="text-gray-600">Create your free account to track you job applications</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <CardContent className="space-y-4">
                        {error && (
                        <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                            {error}
                        </div>
                        )}
                        <div className="space-y-2">
                            <Label className="text-gray-700" htmlFor="name">Name: </Label>
                            <Input className="border-gray-300 focus:border-primary focus:ring-primary" id="name" type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required/>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-gray-700" htmlFor="email">Email address: </Label>
                            <Input className="border-gray-300 focus:border-primary focus:ring-primary" id="email" type="email" placeholder="johnDoe@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required/>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-gray-700" htmlFor="password">Password: </Label>
                            <Input className="border-gray-300 focus:border-primary focus:ring-primary" id="password" type="password" placeholder="Pass@123" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required/>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-4">
                        <Button className="w-full bg-primary hover:bg-primary/90" type="submit" disabled={loading}>
                            {loading ? "Creating account..." : "Sign Up"}
                        </Button>
                        <p className="text-center text-sm text-gray-600">
                            Already having account? <Link className="font-medium text-primary hover:underline" href={'/sign-in'}>Sign in</Link>
                        </p>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}