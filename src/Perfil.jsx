
function Perfil({ nombre, edad, ciudad }) {
  return (
    <div>
      <h3>Perfil</h3>
      <p>Nombre: {nombre}</p>
      <p>Edad: {edad}</p>
      <p>
        Ciudad: {ciudad ? ciudad : "Ciudad no registrada"}
      </p>
    </div>
  );
}

export default Perfil;
