import {Component,  ViewEncapsulation} from '@angular/core';

import {DatosServiceService} from "../../services/datos-service.service";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class AppDashboardComponent {

  file!: File;
  previewData: any[] = [];
  headers: string[] = [];

  constructor(private commerceService: DatosServiceService) {}

  onFileSelected(event: any) {
    this.file = event.target.files[0];

    if (!this.file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result as string;
      this.parseCsv(text);
    };
    reader.readAsText(this.file);
  }

  parseCsv(text: string) {
    const lines = text.split('\n').filter(l => l.trim());
    this.headers = lines[0].split(',');

    this.previewData = lines.slice(1).map(line => {
      const cols = line.split(',');
      return {
        pc_processdate: cols[0],
        pc_nomcomred: cols[1],
        pc_numdoc: cols[2],
        pc_amount: cols[3]
      };
    });
  }

  upload() {
    const formData = new FormData();
    formData.append('file', this.file);

    this.commerceService.uploadCsv(formData).subscribe({
      next: () => alert('Archivo cargado correctamente'),
      error: () => alert('Error al cargar archivo')
    });
  }

}
