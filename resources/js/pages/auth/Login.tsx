import { Form, Link } from '@inertiajs/react';

import TextField from '@/components/TextField';
import AuthLayout from '@/layouts/AuthLayout';

export default function Login() {
    return (
        <AuthLayout title="ログイン">
            <Form action="/login" method="post" resetOnError={['password']} className="space-y-5">
                {({ errors, processing }) => (
                    <>
                        <TextField
                            name="email"
                            type="email"
                            label="メールアドレス"
                            autoComplete="email"
                            autoFocus
                            required
                            error={errors.email}
                        />
                        <TextField
                            name="password"
                            type="password"
                            label="パスワード"
                            autoComplete="current-password"
                            required
                            error={errors.password}
                        />
                        <label className="flex items-center gap-2 text-sm text-slate-700">
                            <input type="checkbox" name="remember" value="1" className="accent-brand-600" />
                            ログイン状態を保持する
                        </label>
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
                        >
                            ログイン
                        </button>
                    </>
                )}
            </Form>
            <p className="mt-6 text-center text-sm text-slate-600">
                アカウントをお持ちでない方は{' '}
                <Link href="/register" className="font-medium text-brand-600 hover:underline">
                    新規登録
                </Link>
            </p>
        </AuthLayout>
    );
}
