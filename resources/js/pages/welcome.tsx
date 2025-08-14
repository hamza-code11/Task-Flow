import { Head, Link, usePage } from "@inertiajs/react";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { PageProps as InertiaPageProps } from "@inertiajs/core";

export interface Auth {
    user?: {
        id: number;
        name: string;
        email: string;
    };
}

export interface PageProps extends InertiaPageProps {
    auth: Auth;
}

// Desktop Nav Link
function NavLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
    return (
        <Link
            href={href}
            className={`px-4 py-2.5 rounded-full text-sm font-medium text-gray-100 hover:text-white hover:bg-blue-600/20 transition ${className}`}
        >
            {children}
        </Link>
    );
}

// Mobile Nav Link
function MobileNavLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
    return (
        <Link
            href={href}
            className={`block px-5 py-3 rounded-lg text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium transition ${className}`}
        >
            {children}
        </Link>
    );
}

export default function Welcome() {
    const { auth } = usePage<PageProps>().props; // ✅ Typed props
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=poppins:400,500,600,700"
                    rel="stylesheet"
                />
            </Head>

            {/* Header */}
            <header
                className={`w-full fixed top-0 z-50 transition-all duration-300 font-[Poppins] ${
                    scrolled
                        ? "bg-white/90 dark:bg-gray-900/90 shadow-lg"
                        : "bg-transparent"
                } backdrop-blur-md`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 group">
                            <img
                                src="https://freelogopng.com/images/all_img/1664536987alight-motion-logo-transparent.png"
                                alt="Logo"
                                className="w-9 h-9 object-contain transition-transform group-hover:scale-110"
                            />
                            <span className="font-bold text-xl tracking-tight text-white drop-shadow-md">
                                TaskFlow
                            </span>
                        </Link>

                        {/* Desktop Menu */}
                        <nav className="hidden md:flex items-center gap-1">
                            {auth?.user ? (
                                <>
                                    <NavLink href={route("dashboard")}>Dashboard</NavLink>
                                    <NavLink href={route("tasks")}>Tasks</NavLink>
                                    <NavLink href={route("profile.edit")}>Profile</NavLink>
                                </>
                            ) : (
                                <>
                                    <NavLink href={route("login")}>Sign In</NavLink>
                                    <Link
                                        href={route("register")}
                                        className="ml-4 px-5 py-2.5 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all shadow-sm hover:shadow-md"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </nav>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 rounded-full hover:bg-white/20 transition focus:outline-none"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle menu"
                        >
                            {isOpen ? (
                                <X className="w-6 h-6 text-white" />
                            ) : (
                                <Menu className="w-6 h-6 text-white" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg px-4 py-3 space-y-1 animate-fadeIn">
                        {auth?.user ? (
                            <>
                                <MobileNavLink href={route("dashboard")}>Dashboard</MobileNavLink>
                                <MobileNavLink href={route("tasks")}>Tasks</MobileNavLink>
                                <MobileNavLink href={route("profile.edit")}>Profile</MobileNavLink>
                            </>
                        ) : (
                            <>
                                <MobileNavLink href={route("login")}>Sign In</MobileNavLink>
                                <MobileNavLink
                                    href={route("register")}
                                    className="bg-blue-600 text-white text-center hover:bg-blue-700"
                                >
                                    Get Started
                                </MobileNavLink>
                            </>
                        )}
                    </div>
                )}
            </header>

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center overflow-hidden font-[Poppins]">
                {/* Background */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
                        alt="Workplace productivity"
                        className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
                        <span className="text-blue-400">Organize</span> Your Work, <br />
                        <span className="text-blue-400">Boost</span> Your Productivity
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
                        TaskFlow helps you manage projects, track progress, and collaborate with your team in one beautiful interface.
                    </p>
                    {!auth?.user && (
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link
                                href={route("register")}
                                className="px-8 py-4 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition transform hover:scale-105 shadow-lg hover:shadow-xl"
                            >
                                Start Free Trial
                            </Link>
                            <Link
                                href={route("login")}
                                className="px-8 py-4 rounded-full bg-transparent border-2 border-white text-white font-semibold hover:bg-white/10 transition"
                            >
                                Live Demo
                            </Link>
                        </div>
                    )}
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                        <div className="w-1 h-2 bg-white mt-2 rounded-full animate-scrollIndicator"></div>
                    </div>
                </div>
            </section>
        </>
    );
}
