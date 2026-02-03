import {Component, Input, OnInit} from '@angular/core';
import {MatDialogRef} from "@angular/material/dialog";
import {FaIconComponent} from "@fortawesome/angular-fontawesome";
import {MatButton} from "@angular/material/button";
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {UsuariosService} from "../../../../services/usuarios.service";
import {RolDto} from "../../../../dto/RolDto";
import {NgForOf} from "@angular/common";

@Component({
  selector: 'app-nuevo',
  standalone: true,
  imports: [
    FaIconComponent,
    MatButton,
    ReactiveFormsModule,
    FormsModule,
    NgForOf
  ],
  templateUrl: './nuevo.component.html',
  styleUrl: './nuevo.component.scss'
})
export class NuevoComponent implements OnInit {
  nuevoUsario: FormGroup;
  @Input() watchMode: boolean = false;

  constructor(private editDialog: MatDialogRef<NuevoComponent>, private fb: FormBuilder, private service: UsuariosService) {
    this.nuevoUsario = this.fb.group({
      identificacion: ['', [Validators.required]],
      apellidos: ['', [Validators.required]],
      nombres: ['', [Validators.required]],
      email: ['', [Validators.required]],
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      sexo: ['', [Validators.required]],
      rolId: ['', [Validators.required]],
    });
  }

  roles: RolDto[]=[];

  closeDialog(): void {
    this.editDialog.close();
  }

  ngOnInit(): void {
    this.obtenerRoles();
  }

  saveUser() {

    if (this.nuevoUsario.valid) {
      if (this.nuevoUsario.valid) {
        this.service.crearUsuario(this.nuevoUsario.value).subscribe({
          next: (res) => alert(res),
          error: (err) => alert(err),
        });
        this.editDialog.close();
      }
    } else {
      this.nuevoUsario.markAllAsTouched(); // Para mostrar validaciones
      console.log('Formulario inválido');
    }
  }

  obtenerRoles(): void {
    this.service.getRoles()
      .subscribe((data: any) => {
          this.roles = data;
        },
        (error) => {
          // console.error('Error al cargar datos:', error);
        }
      );
  }

}
