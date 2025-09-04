"use strict";

const express = require('express');
const { createRsbuild, loadConfig } = require('@rsbuild/core');
const { renderToString } = require('react-dom/server');
const React = require('react');

(async () => {
    try {
        const { content } = await loadConfig();
        const rsbuild = await createRsbuild({
            rsbuildConfig: content,
        });

        // Create Rsbuild DevServer instance
        const rsbuildServer = await rsbuild.createDevServer();

        const expressApp = express();

        // Add handler
        expressApp.get(/^(?!(.*\.hot-update\.|\/.well-known\/)).*$/, async (req, res) => {
            try {
                const template = await rsbuildServer.environments.csr.getTransformedHtml('index');
                const [head, tail] = template.split('<!--app-->');

                const AppModule = require('./dist/ssr/index.cjs');
                const App = AppModule && AppModule.default ? AppModule.default : AppModule;
                const appHtml = renderToString(React.createElement(App));

                res.write(head);
                res.write(appHtml);
                res.write(tail);
                res.end();
            } catch (err) {
                // fail the request gracefully
                console.error(err);
                res.status(500).send(err && err.message ? err.message : 'Internal Server Error');
            }
        });

        expressApp.use(rsbuildServer.middlewares);

        const httpServer = expressApp.listen(rsbuildServer.port, async () => {
            await rsbuildServer.afterListen();
        });

        rsbuildServer.connectWebSocket({ server: httpServer });

        process.on('SIGTERM', async () => {
            await rsbuildServer.close();
            httpServer.close();
        });
    } catch (err) {
        console.error('Failed to start server', err);
        process.exit(1);
    }
})();
