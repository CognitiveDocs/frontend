import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UploadComponent } from './components/upload/upload.component';
import { ChatComponent } from './components/chat/chat.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, UploadComponent, ChatComponent],
  template: `
    <div class="container">
      <h1>AI Knowledge Assistant</h1>
      <p>Upload PDF, Word, Excel, or TXT documents and ask questions using a RAG-style flow.</p>
      <app-upload></app-upload>
      <app-chat></app-chat>
    </div>
  `
})
export class AppComponent {}
