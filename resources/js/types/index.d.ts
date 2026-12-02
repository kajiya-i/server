export interface User {
    id: number;
    name: string;
    email: string;
}

export interface Project {
    id: number;
    owner_id: number;
    name: string;
    key: string;
    description: string | null;
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            status: string | null;
            auth: { user: User | null };
        };
        flashDataType: {
            toast?: string;
        };
    }
}
