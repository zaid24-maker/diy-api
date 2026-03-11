const { body, validationResult } = require("express-validator");

// rules

const postValidationRules = [
    body("title")
         .notEmpty().withMessage("Title is required")
         .isString().withMessage("Title must be a string")
         .isLength({ max: 100 }).withMessage("Title cannot exceed 100 characters")
         .trim(),

         body("content")
            .notEmpty().withMessage("Content is required")
            .isString().withMessage("Content must be a string")
            .isLength({ max: 5000 }).withMessage("Content cannot exceed 5000 characters"),

            body("author")
               .notEmpty().withMessage("Author is required")
               .isString().withMessage("Author must be a string")
               .isLength({ max: 50 }).withMessage("Author cannot exceed 50 characters")
               .trim()
]

// validation results

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

module.exports = { postValidationRules, validate };