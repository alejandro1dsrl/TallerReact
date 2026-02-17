function CalcularEdad(){
    function calcularEdad(añoNacimiento) {
        let añoActual = new Date().getFullYear();
        return añoActual - añoNacimiento
    }
    return (
        <div>
        <h2>Calculo de edad</h2>
        <p>Nacido en 1990: {calcularEdad(1990)}</p>
        <p>Nacido en 1819: {calcularEdad(1819)}</p>
        <p>Nacido en 829: {calcularEdad(819)}</p>
        </div>
    )
}
export default CalcularEdad