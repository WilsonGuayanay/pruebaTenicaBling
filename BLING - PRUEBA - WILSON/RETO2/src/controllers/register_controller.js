import { sendMailToUser } from "../config/nodemailer.js";


const registros = [];

const registro = async (req, res) => {
    const { nombre, correo, phone } = req.body;

    if (!nombre || !correo || !phone) {
        return res.status(400).json({ msg: "Lo sentimos, debes llenar todos los campos" });
    }

    // Guardar el registro en memoria
    registros.push({ nombre, correo, phone });

    await sendMailToUser(correo);

    res.status(200).json({
        msg: "Por favor, revisa tu correo electrónico. Gracias!",
        registros // Puedes quitar esto si no quieres mostrar todos los registros
    });
};

export {
    registro
}