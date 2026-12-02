import { Link } from '@inertiajs/react';

import FlashMessage from '@/components/FlashMessage';
import Logo from '@/components/Logo';

const columns = [
    { name: '未対応', tone: 'bg-slate-400', cards: ['ログイン画面のデザイン', 'API 仕様の確認'] },
    { name: '処理中', tone: 'bg-amber-400', cards: ['課題一覧の絞り込み'] },
    { name: '完了', tone: 'bg-emerald-400', cards: ['開発環境の構築', 'DB 設計'] },
];

export default function Home() {
    return (
        <div className="min-h-screen">
            <FlashMessage />
            <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
                <Logo />
                <nav className="flex items-center gap-2 text-sm font-medium">
                    <Link href="/login" className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100">
                        ログイン
                    </Link>
                    <Link href="/register" className="rounded-md bg-brand-600 px-3 py-2 text-white hover:bg-brand-700">
                        新規登録
                    </Link>
                </nav>
            </header>

            <main className="mx-auto max-w-5xl px-4 pt-12 pb-24 text-center">
                <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">チームの課題を、ひとつのボードで。</h1>
                <p className="mx-auto mt-6 max-w-xl text-slate-600">
                    プロジェクトごとに課題を登録し、担当者・期限・状態をまとめて管理。カンバンボードで進み具合がひと目でわかります。
                </p>
                <Link
                    href="/register"
                    className="mt-8 inline-flex rounded-md bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
                >
                    無料で始める
                </Link>

                <div className="mt-16 grid gap-4 text-left sm:grid-cols-3" aria-hidden>
                    {columns.map((column) => (
                        <div key={column.name} className="rounded-xl bg-slate-100 p-3">
                            <p className="flex items-center gap-2 px-1 text-sm font-semibold text-slate-700">
                                <span className={`size-2 rounded-full ${column.tone}`} />
                                {column.name}
                            </p>
                            <ul className="mt-3 space-y-2">
                                {column.cards.map((card) => (
                                    <li
                                        key={card}
                                        className="rounded-lg bg-white px-3 py-2.5 text-sm shadow-sm ring-1 ring-slate-200"
                                    >
                                        {card}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
