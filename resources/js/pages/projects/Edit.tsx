import { Form, Link } from '@inertiajs/react';

import TextArea from '@/components/TextArea';
import TextField from '@/components/TextField';
import AppLayout from '@/layouts/AppLayout';
import type { Project } from '@/types';

export default function Edit({ project }: { project: Project }) {
    return (
        <AppLayout>
            <div className="mx-auto max-w-xl">
                <h1 className="text-2xl font-bold tracking-tight">プロジェクトの設定</h1>
                <Form
                    action={`/projects/${project.id}`}
                    method="put"
                    className="mt-6 space-y-5 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
                >
                    {({ errors, processing }) => (
                        <>
                            <TextField
                                name="name"
                                label="プロジェクト名"
                                defaultValue={project.name}
                                maxLength={100}
                                required
                                error={errors.name}
                            />
                            <TextArea
                                name="description"
                                label="説明（任意）"
                                defaultValue={project.description ?? ''}
                                error={errors.description}
                            />
                            <div className="flex justify-end gap-3">
                                <Link
                                    href={`/projects/${project.id}`}
                                    className="rounded-md px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                                >
                                    キャンセル
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
                                >
                                    保存する
                                </button>
                            </div>
                        </>
                    )}
                </Form>

                <section className="mt-10 rounded-xl p-6 ring-1 ring-red-200">
                    <h2 className="font-semibold text-red-700">プロジェクトの削除</h2>
                    <p className="mt-1 text-sm text-slate-600">
                        削除すると、プロジェクトのすべてのデータが失われます。元に戻すことはできません。
                    </p>
                    <Link
                        href={`/projects/${project.id}`}
                        method="delete"
                        as="button"
                        onBefore={() => confirm(`「${project.name}」を削除しますか？`)}
                        className="mt-4 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                    >
                        削除する
                    </Link>
                </section>
            </div>
        </AppLayout>
    );
}
