import { Component, EventEmitter, Output } from '@angular/core';
import { MatIcon } from "@angular/material/icon";

@Component({
  standalone: true,
  selector: 'app-header',
  templateUrl: './header.html',
  imports: [MatIcon],
})
export class Header {
  @Output() toggleSidenav = new EventEmitter<void>();

  onToggle() {
    this.toggleSidenav.emit();
  }
}
