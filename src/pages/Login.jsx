import { useState } from 'react';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // Nuevo estado para alternar entre Login y Registro
  const [isRegisterMode, setIsRegisterMode] = useState(false); 

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // 1. Validación: Sin espacios en blanco
    if (/\s/.test(username) || /\s/.test(password)) {
      setError('No se permiten espacios en blanco.');
      return;
    }

    // 2. Validación: Límite de caracteres (mínimo y máximo)
    if (username.length < 4 || username.length > 12) {
      setError('El usuario debe tener entre 4 y 12 caracteres.');
      return;
    }
    if (password.length < 6 || password.length > 16) {
      setError('La contraseña debe tener entre 6 y 16 caracteres.');
      return;
    }

    // 3. Obtenemos los usuarios guardados del localStorage
    const storedUsers = JSON.parse(localStorage.getItem('portafolio_users')) || {};

    if (isRegisterMode) {
      // --- LÓGICA DE REGISTRO ---
      if (storedUsers[username]) {
        setError('Este usuario ya existe. Por favor, inicia sesión.');
        return;
      }
      // Si no existe, lo creamos y guardamos
      storedUsers[username] = password;
      localStorage.setItem('portafolio_users', JSON.stringify(storedUsers));
      
    } else {
      // --- LÓGICA DE LOGIN ---
      if (!storedUsers[username]) {
        setError('Usuario no encontrado. Crea una cuenta primero.');
        return;
      }
      if (storedUsers[username] !== password) {
        setError('Contraseña incorrecta para este usuario.');
        return;
      }
    }

    // Si todo sale bien (ya sea login o registro exitoso), guardamos la sesión activa
    localStorage.setItem('currentUser', username);
    
    // Cambiamos de pantalla
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#121212] border border-brandBlue/20 rounded-2xl p-8 shadow-2xl">
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            {isRegisterMode ? 'Crear Cuenta' : 'Bienvenido'}
          </h2>
          <p className="text-gray-400 text-sm">
            {isRegisterMode ? 'Regístrate para continuar' : 'Ingresa para ver el portafolio'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs text-gray-500 font-semibold tracking-widest uppercase mb-2">
              Usuario
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ej: Luismileo"
              className="w-full bg-[#0a0a0a] border border-gray-800 rounded-lg px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-brandBlue focus:ring-1 focus:ring-brandBlue transition-all"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-500 font-semibold tracking-widest uppercase mb-2">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              className="w-full bg-[#0a0a0a] border border-gray-800 rounded-lg px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-brandBlue focus:ring-1 focus:ring-brandBlue transition-all"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center bg-red-500/10 py-2 rounded-lg border border-red-500/20">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-brandBlue hover:bg-brandBlueHover text-[#0a0a0a] font-bold rounded-lg transition-colors"
          >
            {isRegisterMode ? 'Registrarse' : 'Entrar'}
          </button>
        </form>

        {/* Botón para alternar entre Login y Registro */}
        <div className="mt-6 text-center border-t border-gray-800 pt-6">
          <button
            type="button"
            onClick={() => {
              setIsRegisterMode(!isRegisterMode);
              setError(''); // Limpiamos errores al cambiar de modo
            }}
            className="text-sm text-gray-400 hover:text-brandBlue transition-colors font-medium cursor-pointer"
          >
            {isRegisterMode 
              ? '¿Ya tienes cuenta? Inicia sesión aquí' 
              : '¿No tienes cuenta? Regístrate aquí'}
          </button>
        </div>

      </div>
    </div>
  );
}