import type { TextareaHTMLAttributes } from 'react';

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    name: string;
    label: string;
    error?: string;
}

export default function TextArea({ name, label, error, ...props }: Props) {
    return (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-slate-700">
                {label}
            </label>
            <textarea
                id={name}
                name={name}
                rows={4}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${name}-error` : undefined}
                className="mt-1 block w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-slate-300 outline-none ring-inset focus:ring-2 focus:ring-brand-600 aria-invalid:ring-red-500"
                {...props}
            />
            {error && (
                <p id={`${name}-error`} className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
