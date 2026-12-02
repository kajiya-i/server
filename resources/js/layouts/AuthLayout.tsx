import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

import FlashMessage from '@/components/FlashMessage';
import Logo from '@/components/Logo';

interface Props {
    title: string;
    children: ReactNode;
}

export default function AuthLayout({ title, children }: Props) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
            <FlashMessage />
            <Link href="/">
                <Logo />
            </Link>
            <main className="mt-8 w-full max-w-sm rounded-xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h1 className="text-xl font-bold tracking-tight">{title}</h1>
                <div className="mt-6">{children}</div>
            </main>
        </div>
    );
}
