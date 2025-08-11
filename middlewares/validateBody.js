import Joi from "joi";

export const urlSchema = Joi.object({
  originalUrl: Joi.string().uri().required(),
  customShortId: Joi.string().alphanum().min(3).max(30).optional(),
});

export const validateBody = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};
