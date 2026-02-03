import {RolDto} from "./RolDto";

export interface UsuariosDto {
  id:number;
  tipoIdentificacion:string;
  identificacion:string;
  nombres:string;
  apellidos:string;
  email:string;
  username:string;
  telefono:string;
  direccion:string;
  sexo:string;
  activo:boolean;
  esPrimerInicio:boolean;
  fechaCreacion:string;
  fechaModificacion:string;
  roles:RolDto;
}
