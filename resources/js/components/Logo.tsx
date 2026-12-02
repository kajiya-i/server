import { usePage } from '@inertiajs/react';

export default function Logo() {
    const { name } = usePage().props;

    return (
        <span className="flex items-center gap-2 text-lg font-bold">
            <span className="size-6 rounded-md bg-brand-600" aria-hidden />
            {name}
        </span>
    );
}
