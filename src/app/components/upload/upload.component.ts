import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <h2>1. Upload Document</h2>
      <input type="file" (change)="onFileSelected($event)" accept=".pdf,.docx,.xlsx,.txt" />
      <button (click)="upload()" [disabled]="!selectedFile || loading">
        {{ loading ? 'Uploading...' : 'Upload and Process' }}
      </button>
      <p *ngIf="message">{{ message }}</p>
    </div>
  `
})
export class UploadComponent {
  selectedFile?: File;
  loading = false;
  message = '';

  constructor(private api: ApiService) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0];
  }

  upload(): void {
    if (!this.selectedFile) return;

    this.loading = true;
    this.message = '';

    this.api.uploadDocument(this.selectedFile).subscribe({
      next: response => {
        this.message = `${response.message} Total chunks: ${response.totalChunks}`;
        this.loading = false;
      },
      error: error => {
        this.message = error?.error ?? 'Upload failed.';
        this.loading = false;
      }
    });
  }
}
