// @ts-ignore: allow importing CSS without explicit type declarations
import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';

const appName = (import.meta as any).env?.VITE_APP_NAME;

createInertiaApp({
    title: (title) => `${title}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.tsx`,
            import.meta.glob('./Pages/**/*.tsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<>
            <App {...props} />
            <Toaster
                richColors
                position="top-right"
                closeButton
                toastOptions={{
                    classNames: {
                        toast: 'dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700',
                    },
                }}
            />
        </>);
    },
    progress: {
        color: '#4B5563',
    },
});
