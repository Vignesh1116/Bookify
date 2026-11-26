'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';
import { cn } from '@/lib/utils';
import {
    SignInButton,
    Show,
    UserButton,
    useUser,
} from '@clerk/nextjs';

const navItems = [
    { label: "Home", href: "/" },
    { label: "Add new", href: "/books/new" },
];

const Navbar = () => {
    const pathName = usePathname();
    const { user } = useUser();

    return (
        <header className="w-full fixed z-50 bg-[--bg-primary]">
            <div className="wrapper navbar-height py-4 flex justify-between items-center">
                <Link href="/" className="flex gap-0.5 items-center">
                    <Image
                        src="/assets/logo.png"
                        alt="Bookfield"
                        width={42}
                        height={26}
                    />
                    <span className="logo-text">Bookified</span>
                </Link>

                <nav className="w-fit flex gap-7.5 items-center">
                    {navItems.map(({ label, href }) => {
                        const isActive =
                            pathName === href ||
                            (href !== '/' && pathName.startsWith(href));

                        return (
                            <Link
                                href={href}
                                key={label}
                                className={cn(
                                    'nav-link-base',
                                    isActive
                                        ? 'nav-link-active'
                                        : 'text-black hover:opacity-70'
                                )}
                            >
                                {label}
                            </Link>
                        );
                    })}

                    <div className="flex gap-7.5 items-center">
                        <Suspense fallback={null}>
                            <Show when="signed-out">
                                <SignInButton mode="modal">
                                    <button className="nav-btn">
                                        Sign In
                                    </button>
                                </SignInButton>
                            </Show>
                            <Show when="signed-in">
                                <div className="nav-user-link">
                                    <UserButton />
                                    {(user?.firstName || user?.fullName || user?.username) && (
                                        <Link href="/subscriptions" className="nav-user-name">
                                            {user.firstName || user.fullName || user.username}
                                        </Link>
                                    )}
                                </div>
                            </Show>
                        </Suspense>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
