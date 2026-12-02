import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function FlashMessage() {
    const { flash, props } = usePage();
    const message = flash.toast ?? props.status;
    const [hidden, setHidden] = useState<string | null>(null);

    useEffect(() => {
        if (!message) return;

        const timer = setTimeout(() => setHidden(message), 4000);

        return () => clearTimeout(timer);
    }, [message]);

    if (!message || hidden === message) return null;

    return (
        <div
            role="status"
            className="fixed top-4 right-4 z-50 rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg"
        >
            {message}
        </div>
    );
}
