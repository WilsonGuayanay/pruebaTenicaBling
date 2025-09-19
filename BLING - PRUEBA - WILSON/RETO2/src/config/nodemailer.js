import nodemailer from "nodemailer"
import dotenv from 'dotenv'
dotenv.config()

// Creación del transporter
const transport = nodemailer.createTransport({
  host: process.env.HOST_GMAIL,
  port: Number(process.env.PORT_GMAIL), // convertir a número
  secure: process.env.PORT_GMAIL === "465", // true si es 465
  auth: {
    user: process.env.USER_GMAIL,
    pass: process.env.PASS_GMAIL
  }
})

// send mail with defined transport object
const sendMailToUser = async (userMail) => {
  let info = await transport.sendMail({
    from: process.env.USER_GMAIL, // usa el mismo que autentica
    to: userMail,
    subject: "Confirma la autenticidad de tu dirección de correo electrónico.",
    html: `
      <h1>Sistema de Registro</h1>
      <footer>Te damos la Bienvenida!</footer>
    `
  })
  console.log("Mensaje enviado satisfactoriamente: ", info.messageId)
}

export {
  sendMailToUser,
}
