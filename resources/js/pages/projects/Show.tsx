import { Form, Link } from '@inertiajs/react';

import TextField from '@/components/TextField';
import AppLayout from '@/layouts/AppLayout';
import type { Project, User } from '@/types';

interface Props {
    project: Project;
    members: User[];
    canManage: boolean;
}

export default function Show({ project, members, canManage }: Props) {
    return (
        <AppLayout>
            <div className="flex items-start justify-between gap-4">
                <div>
                    <span className="rounded bg-brand-50 px-1.5 py-0.5 font-mono text-xs font-semibold text-brand-700">
                        {project.key}
                    </span>
                    <h1 className="mt-2 text-2xl font-bold tracking-tight">{project.name}</h1>
                    {project.description && (
                        <p className="mt-2 text-sm whitespace-pre-line text-slate-600">{project.description}</p>
                    )}
                </div>
                {canManage && (
                    <Link
                        href={`/projects/${project.id}/edit`}
                        className="shrink-0 rounded-md px-3 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100"
                    >
                        設定
                    </Link>
                )}
            </div>

            <section className="mt-10">
                <h2 className="font-semibold">メンバー（{members.length} 人）</h2>
                <ul className="mt-3 divide-y divide-slate-200 rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
                    {members.map((member) => (
                        <li key={member.id} className="flex items-center justify-between gap-4 px-4 py-3">
                            <div className="min-w-0">
                                <p className="flex items-center gap-2 text-sm font-medium">
                                    {member.name}
                                    {member.id === project.owner_id && (
                                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">
                                            オーナー
                                        </span>
                                    )}
                                </p>
                                <p className="truncate text-xs text-slate-500">{member.email}</p>
                            </div>
                            {canManage && member.id !== project.owner_id && (
                                <Link
                                    href={`/projects/${project.id}/members/${member.id}`}
                                    method="delete"
                                    as="button"
                                    preserveScroll
                                    onBefore={() => confirm(`${member.name} さんをメンバーから外しますか？`)}
                                    className="shrink-0 text-sm text-red-600 hover:underline"
                                >
                                    外す
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>

                {canManage && (
                    <Form
                        action={`/projects/${project.id}/members`}
                        method="post"
                        resetOnSuccess
                        options={{ preserveScroll: true }}
                        className="mt-4 flex items-start gap-3"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="flex-1">
                                    <TextField
                                        name="email"
                                        type="email"
                                        label="メンバーを追加"
                                        placeholder="登録済みユーザーのメールアドレス"
                                        required
                                        error={errors.email}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="mt-6 rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
                                >
                                    追加
                                </button>
                            </>
                        )}
                    </Form>
                )}
            </section>
        </AppLayout>
    );
}
