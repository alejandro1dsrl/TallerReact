import TarjetaUsuario from "./TarjetaUsuario";

function ListaUsuarios() {

  const usuarios = [
    { nombre: "Diego Ruiz", edad: 23, activo: true },
    { nombre: "", edad: 17, activo: true },
    { nombre: "Cali", edad: 30, activo: false }
  ];

  const puedeVerDetalle = (usuario) => {
    return usuario.activo && usuario.edad >= 18;
  };

  return (
    <div>
      <h1>Lista de Usuarios</h1>

      {usuarios.map((usuario) => (
        <TarjetaUsuario
          key={usuario.id}
          id={usuario.id}
          nombre={usuario.nombre}
          edad={usuario.edad}
          activo={usuario.activo}
          puedeVerDetalle={puedeVerDetalle(usuario)}/>))
          }

    </div>
  );
}

export default ListaUsuarios;
