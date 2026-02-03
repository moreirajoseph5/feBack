import {Component, ElementRef, Input, ViewChild} from '@angular/core';
import {UsuariosDto} from "../../../../dto/UsuariosDto";
import {MatDialogRef} from "@angular/material/dialog";
import {FaIconComponent} from "@fortawesome/angular-fontawesome";
import {MatButton} from "@angular/material/button";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {UsuariosService} from "../../../../services/usuarios.service";

@Component({
  selector: 'app-pass',
  standalone: true,
  imports: [
    FaIconComponent,
    MatButton,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './pass.component.html',
  styleUrl: './pass.component.scss'
})
export class PassComponent {
  @ViewChild('newPasswordInput') newPasswordInput!: ElementRef;
  @Input() usaurio: any;
  @Input() watchMode: boolean = false;
  usuario_view: UsuariosDto | undefined;

  constructor(private editDialog: MatDialogRef<PassComponent>, private service: UsuariosService) {
  }

  ngOnInit() {
    this.usuario_view = this.usaurio;
  }

  closeDialog(): void {
    this.editDialog.close();
  }

  actualizarPass(): void {

    const jsonBody = {
      idUsuario: this.usuario_view?.id,
      newPassword: this.newPasswordInput.nativeElement.value
    };

      this.service.updatePass(jsonBody).subscribe({
        next: (res) => alert(res),
        error: (err) => alert(err),
      });
    this.editDialog.close();


  }

}
