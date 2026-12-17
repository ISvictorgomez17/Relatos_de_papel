import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateEmail(email) {
  if (!email.trim()) return 'Ingresa tu correo electrónico.'
  if (!emailPattern.test(email.trim())) return 'Ingresa un correo electrónico válido.'
  return ''
}

export default function Login() {
  const [loginValues, setLoginValues] = useState({ email: '', password: '' })
  const [registerValues, setRegisterValues] = useState({ name: '', email: '', password: '', confirmation: '' })
  const [showRegistration, setShowRegistration] = useState(false)
  const [loginErrors, setLoginErrors] = useState({})
  const [registerErrors, setRegisterErrors] = useState({})
  const [recoveryMessage, setRecoveryMessage] = useState('')
  const [registerMessage, setRegisterMessage] = useState('')
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const updateLogin = event => {
    const { name, value } = event.target
    setLoginValues(current => ({ ...current, [name]: value }))
    setLoginErrors(current => ({ ...current, [name]: '' }))
  }

  const updateRegister = event => {
    const { name, value } = event.target
    setRegisterValues(current => ({ ...current, [name]: value }))
    setRegisterErrors(current => ({ ...current, [name]: '' }))
    setRegisterMessage('')
  }

  const submitLogin = async event => {
    event.preventDefault()
    const errors = {
      email: validateEmail(loginValues.email),
      password: loginValues.password.trim() ? '' : 'Ingresa tu contraseña.',
    }
    setLoginErrors(errors)
    if (Object.values(errors).some(Boolean)) return

    const authenticated = await login(loginValues.email, loginValues.password)
    if (!authenticated) {
      setLoginErrors(current => ({ ...current, password: 'El correo o la contraseña no coinciden con una cuenta registrada.' }))
      return
    }
    navigate(location.state?.from || '/perfil', { replace: true })
  }

  const submitRegistration = async event => {
    event.preventDefault()
    const fullName = registerValues.name.trim()
    const nameParts = fullName.split(/\s+/)
    const errors = {
      name: !fullName ? 'Ingresa tu nombre completo.' : nameParts.length < 2 || nameParts.some(part => !/\p{L}/u.test(part)) ? 'Escribe un nombre y un apellido válidos.' : '',
      email: validateEmail(registerValues.email),
      password: registerValues.password.trim().length < 8 ? 'Usa al menos 8 caracteres.' : '',
      confirmation: !registerValues.confirmation
        ? 'Confirma tu contraseña.'
        : registerValues.confirmation !== registerValues.password
          ? 'Las contraseñas no coinciden.'
          : '',
    }
    setRegisterErrors(errors)
    if (Object.values(errors).some(Boolean)) return

    const wasRegistered = await register(fullName, registerValues.email, registerValues.password)
    if (!wasRegistered) {
      setRegisterErrors(current => ({ ...current, email: 'Este correo ya está registrado en esta sesión.' }))
      return
    }

    setRegisterMessage('Cuenta creada. Ya iniciaste sesión y puedes continuar a tu cuenta.')
    setRegisterValues({ name: '', email: '', password: '', confirmation: '' })
  }

  return (
    <section className="auth-page">
      <div className={`auth-panels ${showRegistration ? '' : 'auth-panels-single'}`}>
        <section className="auth-card auth-panel" aria-labelledby="login-heading">
          <span className="eyebrow">QUÉ BUENO TENERTE AQUÍ</span>
          <h2 id="login-heading">Iniciar sesión</h2>
          <p>Ingresa a tu cuenta.</p>
          <form onSubmit={submitLogin} className="form-stack" noValidate>
            <div className="auth-field">
              <label htmlFor="login-email">Correo electrónico</label>
              <input id="login-email" name="email" type="email" autoComplete="email" value={loginValues.email} onChange={updateLogin} aria-invalid={Boolean(loginErrors.email)} aria-describedby={loginErrors.email ? 'login-email-error' : undefined} />
              {loginErrors.email && <small className="field-error" id="login-email-error">{loginErrors.email}</small>}
            </div>
            <div className="auth-field">
              <label htmlFor="login-password">Contraseña</label>
              <input id="login-password" name="password" type="password" autoComplete="current-password" value={loginValues.password} onChange={updateLogin} aria-invalid={Boolean(loginErrors.password)} aria-describedby={loginErrors.password ? 'login-password-error' : undefined} />
              {loginErrors.password && <small className="field-error" id="login-password-error">{loginErrors.password}</small>}
            </div>
            <button type="button" className="recovery-link" onClick={() => setRecoveryMessage('La recuperación de contraseña estará disponible cuando se integre el servicio de autenticación.')}>¿Olvidaste tu contraseña?</button>
            {recoveryMessage && <p className="form-message" role="status">{recoveryMessage}</p>}
            <button className="button" type="submit">Iniciar sesión</button>
          </form>
          <small className="helper-text">Demostración local: debes registrarte primero. Las cuentas se guardan en este navegador y no se validan en un servidor.</small>
          {!showRegistration && <button type="button" className="auth-switch-link" onClick={() => setShowRegistration(true)}>¿No tienes cuenta? <span>Regístrate</span></button>}
        </section>

        {showRegistration && <section className="auth-card auth-panel" aria-labelledby="register-heading">
          <span className="eyebrow">UN ESPACIO PARA TI</span>
          <h2 id="register-heading">Crear cuenta</h2>
          <p>Regístrate para disfrutar de nuestros libros.</p>
          <form onSubmit={submitRegistration} className="form-stack" noValidate>
            <div className="auth-field">
              <label htmlFor="register-name">Nombre completo</label>
              <input id="register-name" name="name" type="text" autoComplete="name" value={registerValues.name} onChange={updateRegister} aria-invalid={Boolean(registerErrors.name)} aria-describedby={registerErrors.name ? 'register-name-error' : undefined} />
              {registerErrors.name && <small className="field-error" id="register-name-error">{registerErrors.name}</small>}
            </div>
            <div className="auth-field">
              <label htmlFor="register-email">Correo electrónico</label>
              <input id="register-email" name="email" type="email" autoComplete="email" value={registerValues.email} onChange={updateRegister} aria-invalid={Boolean(registerErrors.email)} aria-describedby={registerErrors.email ? 'register-email-error' : undefined} />
              {registerErrors.email && <small className="field-error" id="register-email-error">{registerErrors.email}</small>}
            </div>
            <div className="auth-field">
              <label htmlFor="register-password">Contraseña</label>
              <input id="register-password" name="password" type="password" autoComplete="new-password" value={registerValues.password} onChange={updateRegister} aria-invalid={Boolean(registerErrors.password)} aria-describedby={registerErrors.password ? 'register-password-error' : undefined} />
              {registerErrors.password && <small className="field-error" id="register-password-error">{registerErrors.password}</small>}
            </div>
            <div className="auth-field">
              <label htmlFor="register-confirmation">Confirmar contraseña</label>
              <input id="register-confirmation" name="confirmation" type="password" autoComplete="new-password" value={registerValues.confirmation} onChange={updateRegister} aria-invalid={Boolean(registerErrors.confirmation)} aria-describedby={registerErrors.confirmation ? 'register-confirmation-error' : undefined} />
              {registerErrors.confirmation && <small className="field-error" id="register-confirmation-error">{registerErrors.confirmation}</small>}
            </div>
            {registerMessage && <p className="form-message form-message-success" role="status">{registerMessage} <button className="text-button" type="button" onClick={() => navigate('/perfil')}>Ir a mi cuenta</button></p>}
            <button className="button" type="submit">Crear cuenta</button>
          </form>
          <small className="helper-text">Demostración local: la cuenta y una huella de la contraseña quedan en este navegador. No uses una contraseña real; esto no es autenticación segura.</small>
          <button type="button" className="auth-switch-link" onClick={() => setShowRegistration(false)}>¿Ya tienes cuenta? <span>Inicia sesión</span></button>
        </section>}
      </div>
    </section>
  )
}
