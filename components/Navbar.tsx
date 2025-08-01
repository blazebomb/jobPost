"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { logout } from "@/auth";

export default function NavBar() {
    const {data: session} = useSession()
    return (
        <nav className="bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-16">

                    <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-orange-600 transition-colors duration-200" > JobPost </Link>

                    <div className="flex items-center space-x-6 text-gray-600 text-sm font-medium">
                        <Link href="/jobs" className="hover:text-orange-600 transition-colors"> Browse Jobs </Link>

                        {session ? (
                            <>
                                <Link href="/jobs/post" className="hover:text-orange-600 transition-colors"> Post a Job </Link>
                        <Link href="/dashboard" className="hover:text-orange-600 transition-colors"> Dashboard </Link>
                            <button onClick={logout} className="px-4 py-2 rounded-md bg-gray-600 text-white font-medium hover:bg-orange-700 transition" > Sign Out</button>                    

                            </>
                        ) : 
                        
                        (
                        <Link href="/auth/signin" className="px-4 py-2 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-700 transition" > Sign In </Link>                    

                        )}
                        
                    </div>
                </div>
            </div>
        </nav>
    );
}

