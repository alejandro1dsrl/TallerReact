function Notificaciones() {

  const notificaciones = [
    "Tienes una notificacion",
    "Hola, hola, hola",
    "Tienes 8912 notificaciones"
  ];

  const mostrarNotificaciones = true;

  return (
    <div>
      <h1>Centro de Notificaciones</h1>
      {
        mostrarNotificaciones && notificaciones.length > 0 ? (
            <ul>
            {notificaciones.map((notificacion, index) => (
              <li key={index}>{notificacion}</li>
            ))}
            </ul>
        ) : (<p>No hay notificaciones</p>)
      }

    </div>
  );
}

export default Notificaciones;
