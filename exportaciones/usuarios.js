export function crearUsuario(nombre, rol) {
  return {
    nombre,
    rol,
    fechaRegistro: '16/7/2025'
  };
}

export function esAdmin(usuario) {
  return usuario.rol === 'admin';
}
