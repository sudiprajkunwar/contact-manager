"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationSchema = void 0;
const Joi = require("joi");
exports.validationSchema = Joi.object({
    NODE_ENV: Joi.string()
        .valid('development', 'production', 'test')
        .default('development'),
    PORT: Joi.number().optional(),
    API_PORT: Joi.number().optional(),
    MONGO_URI: Joi.string().required(),
    TOKEN_KEY: Joi.string().min(16).required(),
    TOKEN_EXPIRES_IN: Joi.string().default('2h'),
});
//# sourceMappingURL=validation.js.map