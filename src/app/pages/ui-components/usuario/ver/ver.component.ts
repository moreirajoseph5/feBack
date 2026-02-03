import {Component, Input, OnInit} from '@angular/core';
import {UsuariosDto} from "../../../../dto/UsuariosDto";
import {MatDialogRef} from "@angular/material/dialog";
import {FaIconComponent} from "@fortawesome/angular-fontawesome";
import {MatButton} from "@angular/material/button";

@Component({
  selector: 'app-ver',
  standalone: true,
  imports: [
    FaIconComponent,
    MatButton
  ],
  templateUrl: './ver.component.html',
  styleUrl: './ver.component.scss'
})
export class VerComponent implements OnInit{
  @Input() usaurio: any;
  @Input() watchMode: boolean = false;
  usuario_view: UsuariosDto | undefined;
  constructor(private editDialog: MatDialogRef<VerComponent>) {
  }

  ngOnInit() {
    this.usuario_view = this.usaurio;
  }

  closeDialog(): void {
    this.editDialog.close();
  }
}
