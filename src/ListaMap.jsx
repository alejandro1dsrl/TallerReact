function ListaProductos() {

  let productos = [
    { id: 1, nombre: "Computador", precio: 3500000, stock: 18 },
    { id: 2, nombre: "Celular", precio: 4200000, stock: 0 },
    { id: 3, nombre: "Moto", precio: 17000000, stock: 4 }
  ];

  return (
    <div>
      <h2>Lista de Productos</h2>

      {productos.map((producto) => (
        <div key={producto.id}>
          <h3>{producto.nombre}</h3>
          <p>Precio: $ {producto.precio}</p>
          <p>Estado: {producto.stock > 0 ? "Disponible" : producto.stock === 0 ? "Agotado" : ''}
</p>

        </div>
      ))}
    </div>
  );
}

export default ListaProductos;
