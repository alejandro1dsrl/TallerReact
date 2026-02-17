import CalcularEdad from "./CalcularEdad"
import MensajeEstado from "./MensajeEstado"
import Presentacion from "./Presentacion"
import ListaMap from "./ListaMap"
import SaludoUsuario from "./SaludoUsuario"
import Perfil from "./Perfil"
import InicioSesion from "./InicioSesion"
import Notificaciones from "./Notificaciones"
import ListaUsuarios from "./ListaUsuarios"

function App() {

  return (
    <div>
    <Presentacion></Presentacion>
    <CalcularEdad></CalcularEdad>
    <MensajeEstado></MensajeEstado>
    <ListaMap></ListaMap>
    <SaludoUsuario mensaje="Hola" nombre="Alejandro" />
    <SaludoUsuario mensaje="Bienvenido" nombre="Carlos" />
    <SaludoUsuario mensaje="Buenos días" nombre="Laura" />
    <div>

      <Perfil nombre="Alejandro" edad={23} ciudad="Popayán" />
      <Perfil nombre="Carlos" edad={30} ciudad="" />
      <Perfil nombre="Laura" edad={25} />

    </div>
    <InicioSesion></InicioSesion>
    <Notificaciones></Notificaciones>
    <ListaUsuarios></ListaUsuarios>
    </div>
  )
}

export default App
