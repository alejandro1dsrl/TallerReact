function TarjetaUsuario({  nombre, edad, activo, puedeVerDetalle }) {

  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      
      <h3>{nombre ? `${nombre}` : `Usuario sin nombre`}</h3>

      <p>{`Edad: ${edad}`}</p>
      <p>{`Activo: ${activo ? "Sí" : "No"}`}</p>

      {puedeVerDetalle && <button>Ver detalle</button>}

    </div>
  );
}

export default TarjetaUsuario;
