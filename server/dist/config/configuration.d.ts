declare const _default: () => {
    env: string;
    port: number;
    mongoUri: string | undefined;
    jwt: {
        secret: string | undefined;
        expiresIn: string;
    };
};
export default _default;
