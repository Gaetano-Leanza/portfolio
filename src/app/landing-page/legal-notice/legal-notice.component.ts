import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../translate.pipe';

@Component({
  selector: 'app-legal-notice',
  standalone: true,
  imports: [TranslatePipe, RouterLink],
  templateUrl: './legal-notice.component.html',
  styleUrl: './legal-notice.component.scss',
})
export class LegalNoticeComponent implements OnInit {
  @Output() backClicked = new EventEmitter<void>();

  ngOnInit(): void {
    if (typeof document !== 'undefined') {
      document.body.style.paddingTop = '';
    }
  }

  goBack(): void {
    this.backClicked.emit();
  }
}