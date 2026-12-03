/**
 * Datos de contacto directo. Se arman en tiempo de ejecución (no quedan como texto plano
 * en el HTML) para dificultar un poco a los bots que recolectan emails y teléfonos.
 */
const user = ['bran', 'munozb']
const domain = ['gmail', 'com']

export const EMAIL = `${user.join('')}@${domain.join('.')}`

const digits = ['56', '9', '9690', '9951']
export const PHONE_DISPLAY = `+${digits[0]} ${digits[1]} ${digits[2]} ${digits[3]}`
export const PHONE_TEL = `+${digits.join('')}`
