import { Link } from '@inertiajs/react';

import AppLayout from '@/layouts/AppLayout';
import type { Project } from '@/types';

interface Props {
    projects: (Project & { members_count: number })[];
}

export default function Index({ projects }: Props) {
    return (
        <AppLayout>
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight">プロジェクト</h1>
                <Link
                    href="/projects/create"
                    className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
                >
                    新しいプロジェクト
                </Link>
            </div>

            {projects.length === 0 ? (
                <div className="mt-8 rounded-xl border border-dashed border-slate-300 px-6 py-16 text-center">
                    <p className="text-sm text-slate-500">まだプロジェクトがありません。</p>
                    <Link
                        href="/projects/create"
                        className="mt-4 inline-flex text-sm font-medium text-brand-600 hover:underline"
                    >
                        最初のプロジェクトを作成する
                    </Link>
                </div>
            ) : (
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <li key={project.id}>
                            <Link
                                href={`/projects/${project.id}`}
                                className="block h-full rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 hover:ring-brand-500"
                            >
                                <span className="rounded bg-brand-50 px-1.5 py-0.5 font-mono text-xs font-semibold text-brand-700">
                                    {project.key}
                                </span>
                                <p className="mt-2 font-semibold">{project.name}</p>
                                {project.description && (
                                    <p className="mt-1 line-clamp-2 text-sm text-slate-500">{project.description}</p>
                                )}
                                <p className="mt-4 text-xs text-slate-500">メンバー {project.members_count} 人</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </AppLayout>
    );
}
