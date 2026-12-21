import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../translate.pipe';

@Component({
  selector: 'app-legal-notice',
  standalone: true,
  imports: [TranslatePipe, RouterLink],
  templateUrl: './legal-notice.component.html',
  styleUrl: './legal-notice.component.scss',
})
export class LegalNoticeComponent implements OnInit, OnDestroy {
  @Output() backClicked = new EventEmitter<void>();

  ngOnInit(): void {
    if (typeof document !== 'undefined') {
      document.body.style.paddingTop = '0';
    }
  }

  ngOnDestroy(): void {
    if (typeof document !== 'undefined') {
      document.body.style.paddingTop = '120px';
    }
  }

  goBack(): void {
    this.backClicked.emit();
  }
}