import {Component, OnInit, ViewEncapsulation, ViewChild} from '@angular/core';
import {InversionistaDto} from "../../dto/InversionistaDto";
import {MatTableDataSource} from "@angular/material/table";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {DatosServiceService} from "../../services/datos-service.service";
import {MatDialog} from "@angular/material/dialog";
import {ExcelComponent} from "./excel/excel.component";
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class AppDashboardComponent implements OnInit{
  displayedColumns: string[] = ['tipoPersona','identificacion', 'apellidos', 'nombres', 'email', 'hotel','fechaEncuesta'];
  dataSource = new MatTableDataSource<InversionistaDto>([]);
  page = 0;
  size = 5;
  totalPages: number;
  pageSize: number;
  filter = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private servicio: DatosServiceService,
    private dialog: MatDialog,
  ) {
    this.totalPages=0;
    this.pageSize=5;
  }

  ngOnInit(): void {
   this.pageSize = 5;
    this.getInversionista(this.page, this.size);
  }

  getInversionista(pagina:number, tamanio:number) {
    this.servicio.getInversionista(pagina, tamanio, this.filter)
      .subscribe((data: any) => {
          this.totalPages = data.totalPages;
          if (this.pageSize != null) {
            this.paginator.pageSize = this.pageSize;
          }
          this.paginator.length = data.totalElements;
          this.dataSource = data.content;
        },
        (error) => {
         // console.error('Error al cargar datos:', error);
        }
      );
  }
  applyFilter(event: Event) {
    this.filter = (event.target as HTMLInputElement).value;;
    this.getInversionista(this.page, this.size);
    // this.dataSource.filter = filtro.trim().toLowerCase();
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getInversionista(this.page, this.pageSize);
  }

  descargarExcel(){
      const viewDialog = this.dialog.open(ExcelComponent, {
        width: '28%',
        disableClose: true
      });
      viewDialog.componentInstance.watchMode = true;
  }

}
