import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function localApi() {
    return {
        name: 'local-api',
        configureServer(server) {
            server.middlewares.use('/api/comments', async (request, response) => {
                response.status = (code) => {
                    response.statusCode = code;
                    return response;
                };
                response.json = (data) => {
                    response.setHeader('Content-Type', 'application/json');
                    response.end(JSON.stringify(data));
                    return response;
                };

                try {
                    let body = '';
                    request.setEncoding('utf8');
                    for await (const chunk of request) body += chunk;
                    request.body = body ? JSON.parse(body) : {};

                    const { default: handler } = await server.ssrLoadModule('/api/comments.ts');
                    await handler(request, response);
                } catch (error) {
                    console.error(error);
                    response.status(500).json({ error: 'Request failed' });
                }
            });
        },
    };
}

export default defineConfig(({ mode }) => {
    Object.assign(process.env, loadEnv(mode, process.cwd(), ''));

    return {
        plugins: [react(), localApi()],
    };
});
