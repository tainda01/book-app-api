import Joi from 'joi';

export const registerSchema = Joi.object({
    username: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    confirmPassword: Joi.string().required().valid(Joi.ref('password')),
    address: Joi.string().required(),
    phone: Joi.number().required(),
})

export const loginSchema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().min(6).required()
})