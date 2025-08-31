"use client"
import { MobileDrawer, MobileMenuButton } from "./mobile-drawer";
import { useState } from "react";
import LoginButton from "./auth/login-button";
import { useAuth } from "@/hooks/auth/use-auth";
import HeaderUserDropdown from "./header-user-dropdown";

export default function Header(): React.ReactNode {

    const { data, isLoading } = useAuth();

    const [isDrawerOpen, setIsDrawerOpen] = useState(false)

    return (
        <div>
            <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />

            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:px-6">

                    {/* Left: Logo + Mobile Menu */}
                    <div className="flex items-center gap-3">
                        <MobileMenuButton onClick={() => setIsDrawerOpen(true)} />
                        <a href="/" className="flex items-center gap-2">
                            <span className="text-2xl font-bold tracking-tight text-gray-900">
                                Afri<span className="text-primary">Muya</span>
                            </span>
                        </a>
                    </div>

                    {/* Center: Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <a
                            href="#"
                            className="text-gray-700 font-medium hover:text-primary transition-colors"
                        >
                            Post a Job
                        </a>
                        <a
                            href="#"
                            className="text-gray-700 font-medium hover:text-primary transition-colors"
                        >
                            Register as a Pro
                        </a>
                        <a
                            href="#"
                            className="text-gray-700 font-medium hover:text-primary transition-colors"
                        >
                            Advice Centre
                        </a>

                    </nav>

                    {/* Right: User Dropdown */}
                    {data?.loggedIn && <HeaderUserDropdown />}
                    {!data?.loggedIn && <LoginButton />}

                </div>
            </header>
        </div>
    )
}