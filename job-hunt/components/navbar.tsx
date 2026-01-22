import { Briefcase, LogInIcon, UserRoundPlus } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export default function Navbar(){
    return (
        <nav className="border-b border-gray-200 bg-white">
            <div className="container mx-auto flex h-16 items-center px-4 justify-between">
                <Link 
                    href={'/'} 
                    className="flex gap-2 items-center text-xl font-extrabold text-primary">
                    <Briefcase />Job Hunt
                </Link>
                <div className="flex items-center gap-4">
                    <Link href={'/sign-in'}>
                        <Button variant={'ghost'} className="text-gray-700 hover:text-black">
                           <LogInIcon className="mr-1"/>Log in
                        </Button>
                    </Link>
                    <Link href={'/sign-up'}>
                        <Button className="bg-primary hover:bg-primary/90">
                           <UserRoundPlus className="mr-1"/>Start for free
                        </Button>
                    </Link>
                </div>
            </div>
           
        </nav>
    );
}