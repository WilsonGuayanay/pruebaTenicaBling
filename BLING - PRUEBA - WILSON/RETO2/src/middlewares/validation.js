import { check, validationResult} from "express-validator"

const validationRegister = [
    

    check('nombre', 'El campo "nombre" es obligatorio')
        .exists()
        .notEmpty()
        .isLength({ min: 3, max: 20 })
        .withMessage('El campo "nombre" debe tener entre 3 y 20 caracteres')
        .isAlpha('es-ES', { ignore: 'áéíóúÁÉÍÓÚñÑ' })
        .withMessage('El campo "nombre" debe contener solo letras')
        .trim(),

    check('correo', 'El campo "correo" es obligatorio')
        .exists()
        .notEmpty()
        .isEmail()
        .withMessage('El campo "correo" debe ser un correo electrónico válido')
        .trim(),

    
    check('phone', 'El campo "celular" es obligatorio')
        .exists()
        .notEmpty()
        .isInt({ min: 0 })
        .withMessage('El campo "celular" debe ser un número entero positivo')
        .isLength({ max: 10 })
        .withMessage('El campo "celular" no debe tener más de 10 dígitos')
        .trim(),

    (req, res, next) => {
        const errors = validationResult(req);
        if (errors.isEmpty()) {
            return next();
        } else {
            return res.status(400).send({ errors: errors.array() });
        }
    }
];

export{
    validationRegister
}