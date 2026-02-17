function InicioSesion() {

  const logueado = true;
  const rol = "admin";

  return (
    <div>
      <h2>Acceso al sistema</h2>

      <p>
        { !logueado  ? "Inicie sesión"
        : rol === "admin" ? "Panel Admin"
        : rol === "user" ? "Panel Usuario"
        : "Rol no reconocido"
        }
      </p>

    </div>
  );
}

export default InicioSesion;
