"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    env: process.env.NODE_ENV ?? 'development',
    port: parseInt(process.env.PORT ?? process.env.API_PORT ?? '5000', 10),
    mongoUri: process.env.MONGO_URI,
    jwt: {
        secret: process.env.TOKEN_KEY,
        expiresIn: process.env.TOKEN_EXPIRES_IN ?? '2h',
    },
});
//# sourceMappingURL=configuration.js.map