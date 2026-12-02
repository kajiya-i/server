import { Form, Link } from '@inertiajs/react';

import TextArea from '@/components/TextArea';
import TextField from '@/components/TextField';
import AppLayout from '@/layouts/AppLayout';

export default function Create() {
    return (
        <AppLayout>
            <div className="mx-auto max-w-xl">
                <h1 className="text-2xl font-bold tracking-tight">新しいプロジェクト</h1>
                <Form
                    action="/projects"
                    method="post"
                    className="mt-6 space-y-5 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
                >
                    {({ errors, processing }) => (
                        <>
                            <TextField
                                name="name"
                                label="プロジェクト名"
                                maxLength={100}
                                autoFocus
                                required
                                error={errors.name}
                            />
                            <TextField
                                name="key"
                                label="プロジェクトキー"
                                placeholder="例: PORTAL"
                                hint="課題番号（例: PORTAL-12）に使います。英字で始まる 2〜10 文字の英数字で、あとから変更できません。"
                                maxLength={10}
                                className="uppercase"
                                required
                                error={errors.key}
                            />
                            <TextArea name="description" label="説明（任意）" error={errors.description} />
                            <div className="flex justify-end gap-3">
                                <Link
                                    href="/projects"
                                    className="rounded-md px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                                >
                                    キャンセル
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
                                >
                                    作成する
                                </button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </AppLayout>
    );
}
