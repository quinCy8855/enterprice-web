import { Component, ViewChild } from '@angular/core';
import { Sidebar } from '../../shared/components/sidebar/sidebar';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../shared/components/header/header';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  selector: 'app-admin-layout',
  imports: [Sidebar, MatSidenavModule, RouterOutlet, Header],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss',
})
export class AdminLayout {
  isOver = false;
  collapsed = localStorage.getItem('sidebarCollapsed') === 'true';
  @ViewChild('sidenav') sidenav!: MatSidenav;
  constructor(private bo: BreakpointObserver) {
    this.bo.observe([Breakpoints.Handset]).subscribe((r) => {
      this.isOver = r.matches;
    });
  }

  toggleSidebar() {
    this.collapsed = !this.collapsed;
    localStorage.setItem('sidebarCollapsed', String(this.collapsed));
  }
}
