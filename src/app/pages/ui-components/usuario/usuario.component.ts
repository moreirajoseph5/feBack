import {Component, OnInit, ViewChild} from '@angular/core';
import {UsuariosDto} from "../../../dto/UsuariosDto";
import {UsuariosService} from "../../../services/usuarios.service";
import {MatTableDataSource} from "@angular/material/table";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {MatDialog} from "@angular/material/dialog";
import {NuevoComponent} from "./nuevo/nuevo.component";
import {VerComponent} from "./ver/ver.component";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {PassComponent} from "./pass/pass.component";

@Component({
  selector: 'app-usuario',
  templateUrl: './usuario.component.html'
})
export class AppBadgeComponent implements OnInit {
  displayedColumns: string[] = ['identificacion', 'apellidos', 'nombres', 'email', 'username', 'acciones'];
  dataSource = new MatTableDataSource<UsuariosDto>([]);

  page: number = 0;
  size: number = 5;
  totalElements: number = 0;
  totalPages: number = 0;
  pageSize: number;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private dialog: MatDialog,
    private servicio: UsuariosService
  ) {
    this.totalPages = 0;
    this.pageSize = 5;
  }

  ngOnInit(): void {
    this.cargarUsuarios(this.page, this.size);
  }

  cargarUsuarios(page: number, size: number): void {

    this.servicio.obtenerUsuarios(page, size)
      .subscribe((data: any) => {
          this.totalPages = data.totalPages;
          if (this.pageSize != null) {
            this.paginator.pageSize = this.pageSize

          }
          this.paginator.length = data.totalElements;
          this.dataSource = data.content;
        },
        (error) => {
          // console.error('Error al cargar datos:', error);
        }
      );
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex;
    this.pageSize = event.pageSize;
    this.cargarUsuarios(this.page, this.pageSize);
  }

  verUsuario(usuarios: UsuariosDto) {
    const viewDialog = this.dialog.open(VerComponent, {
      width: '30%',
      disableClose: true
    });
    viewDialog.componentInstance.usaurio = usuarios;
    viewDialog.componentInstance.watchMode = true;
  }

  actualizarPass(usuarios: UsuariosDto) {
    const viewDialog = this.dialog.open(PassComponent, {
      width: '30%',
      disableClose: true
    });
    viewDialog.componentInstance.usaurio = usuarios;
    viewDialog.componentInstance.watchMode = true;
  }

  editarUsuario(usuarios: UsuariosDto) {
    alert(usuarios.apellidos);
  }

  nuevoUser() {
    const viewDialog = this.dialog.open(NuevoComponent, {
      width: '40%',
      disableClose: true
    });
    viewDialog.componentInstance.watchMode = true;
    this.cargarUsuarios(this.page, this.pageSize);
  }


}
