import { usePage } from '@inertiajs/react';

import AppLayout from '@/layouts/AppLayout';

export default function Dashboard() {
    const { user } = usePage().props.auth;

    return (
        <AppLayout>
            <h1 className="text-2xl font-bold tracking-tight">ダッシュボード</h1>
            <p className="mt-2 text-sm text-slate-600">ようこそ、{user?.name} さん。</p>

            <div className="mt-8 rounded-xl border border-dashed border-slate-300 px-6 py-16 text-center">
                <p className="text-sm text-slate-500">まだプロジェクトがありません。</p>
            </div>
        </AppLayout>
    );
}
