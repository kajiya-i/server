import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import FlashMessage from '@/components/FlashMessage';
import Logo from '@/components/Logo';

export default function AppLayout({ children }: { children: ReactNode }) {
    const { user } = usePage().props.auth;

    return (
        <div className="min-h-screen">
            <FlashMessage />
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
                    <Link href="/dashboard">
                        <Logo />
                    </Link>
                    <div className="flex items-center gap-4 text-sm">
                        <span className="text-slate-600">{user?.name}</span>
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className="rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        >
                            ログアウト
                        </Link>
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </div>
    );
}
