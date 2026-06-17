import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2>2. Ask Question</h2>
      <textarea [(ngModel)]="question" placeholder="Example: What is the notice period mentioned in this document?"></textarea>
      <button (click)="ask()" [disabled]="!question || loading">
        {{ loading ? 'Generating...' : 'Ask AI' }}
      </button>

      <h3>Answer</h3>
      <div class="answer">{{ answer }}</div>
    </div>
  `
})
export class ChatComponent {
  question = '';
  answer = '';
  loading = false;

  constructor(private api: ApiService) {}

  async ask(): Promise<void> {
    this.loading = true;
    this.answer = '';

    try {
      await this.api.streamChat(this.question, token => {
        this.answer += token;
      });
    } catch (error) {
      this.answer = 'Failed to get response.';
    } finally {
      this.loading = false;
    }
  }
}
