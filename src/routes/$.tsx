import React from 'react';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/$')({
    // eslint-disable-next-line @typescript-eslint/no-use-before-define
    component: PageRenderer,
    loader: async (data) => {
        const path = `/${data.params._splat}`;

        return {
            path
        }
    },
});

function PageRenderer() {
    const data = Route.useLoaderData();

    return (
        <pre>{JSON.stringify(data)}</pre>
    );
}
