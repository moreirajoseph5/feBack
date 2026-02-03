import {ChangeDetectionStrategy, Component, Input} from '@angular/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatNativeDateModule, provideNativeDateAdapter} from '@angular/material/core';
import {MatCard, MatCardContent, MatCardTitle} from "@angular/material/card";
import {FormControl, FormGroup, ReactiveFormsModule} from "@angular/forms";
import {JsonPipe} from "@angular/common";
import {FaIconComponent} from "@fortawesome/angular-fontawesome";
import {MatButton} from "@angular/material/button";
import {MatDialogRef} from "@angular/material/dialog";
import {DatosServiceService} from "../../../services/datos-service.service";

@Component({
  selector: 'app-excel',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [MatFormFieldModule, MatInputModule, MatDatepickerModule, MatCardContent, MatCardTitle, MatCard, MatNativeDateModule, ReactiveFormsModule, JsonPipe, FaIconComponent, MatButton],
  changeDetection: ChangeDetectionStrategy.OnPush, templateUrl: './excel.component.html',
  styleUrl: './excel.component.scss',
})
export class ExcelComponent {
  @Input() watchMode: boolean = false;
  readonly range = new FormGroup({
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
  });

  constructor(private downloadDialog: MatDialogRef<ExcelComponent>,
              private servicio: DatosServiceService) {
  }

  descargar() {
    const fileName = 'inversionistas';
    const fechaInicio: Date | null = this.range.get('start')?.value ?? null;
    const fechaFin: Date | null = this.range.get('end')?.value ?? null;

    if (fechaInicio && fechaFin) {
      const startDate = this.formatDate(fechaInicio);
      const endDate = this.formatDate(fechaFin);

      this.servicio.downloadExcel(fileName, startDate, endDate)
        .subscribe(blob => {
          const link = document.createElement('a');
          link.href = window.URL.createObjectURL(blob);
          link.download = `${fileName}.xlsx`;
          link.click();
        });
    }
    this.downloadDialog.close();
  }

  closeDialog(): void {
    this.downloadDialog.close();
  }


  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
