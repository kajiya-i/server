import { Link } from '@inertiajs/react';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

const messages: Record<number, { title: string; description: string }> = {
    403: { title: 'アクセス権限がありません', description: 'このページを表示する権限がありません。' },
    404: {
        title: 'ページが見つかりません',
        description: 'お探しのページは削除されたか、URLが間違っている可能性があります。',
    },
    419: { title: 'ページの有効期限が切れました', description: 'ページを再読み込みしてから、もう一度お試しください。' },
    429: { title: 'リクエストが多すぎます', description: 'しばらく待ってから、もう一度お試しください。' },
    500: { title: 'サーバーエラーが発生しました', description: 'しばらく待ってから、もう一度お試しください。' },
    503: { title: 'メンテナンス中です', description: 'しばらく待ってから、もう一度お試しください。' },
};

const fallback = { title: 'エラーが発生しました', description: '時間をおいて、もう一度お試しください。' };

export default function Error({ error }: Props) {
    const { title, description } = messages[error.status] ?? fallback;

    return (
        <div className="flex min-h-screen items-center justfy-center px4">
            <main className="text-center">
                <p className="text-sm font-semibold text-brand-600">{error.status}</p>
                <h1 className="mt-2 text-2xl font-bold tracking-tight">{title}</h1>
                <p className="mt-3 text-sm text-slate-500">{description}</p>
                <Link className="mt-8 inline-flex rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
                    トップへ戻る
                </Link>
            </main>
        </div>
    );
}
