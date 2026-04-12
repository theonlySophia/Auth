import Joi from 'joi';

const validator = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().alphanum().min(8).max(12).required()
})

const validateUser = (req, res, next) => {
    const {error} = validator.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }
    next();
};

export default validateUser;