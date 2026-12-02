import { Form, Link } from '@inertiajs/react';

import TextField from '@/components/TextField';
import AuthLayout from '@/layouts/AuthLayout';

export default function Register() {
    return (
        <AuthLayout title="新規登録">
            <Form
                action="/register"
                method="post"
                resetOnError={['password', 'password_confirmation']}
                className="space-y-5"
            >
                {({ errors, processing }) => (
                    <>
                        <TextField
                            name="name"
                            label="名前"
                            autoComplete="name"
                            autoFocus
                            required
                            error={errors.name}
                        />
                        <TextField
                            name="email"
                            type="email"
                            label="メールアドレス"
                            autoComplete="email"
                            required
                            error={errors.email}
                        />
                        <TextField
                            name="password"
                            type="password"
                            label="パスワード"
                            autoComplete="new-password"
                            minLength={8}
                            required
                            error={errors.password}
                        />
                        <TextField
                            name="password_confirmation"
                            type="password"
                            label="パスワード（確認）"
                            autoComplete="new-password"
                            required
                        />
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
                        >
                            登録する
                        </button>
                    </>
                )}
            </Form>
            <p className="mt-6 text-center text-sm text-slate-600">
                アカウントをお持ちの方は{' '}
                <Link href="/login" className="font-medium text-brand-600 hover:underline">
                    ログイン
                </Link>
            </p>
        </AuthLayout>
    );
}
