import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class Navbar implements OnInit {
  isLoggedIn = false;
  shouldShowLogout = true;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.updateState();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateState();
      });

    window.addEventListener('storage', () => {
      this.updateState();
    });
  }

  updateState() {
    this.isLoggedIn = this.authService.isLoggedIn();

    const currentUrl = this.router.url;
    this.shouldShowLogout = this.isLoggedIn &&
      !['/auth/login', '/auth/register'].includes(currentUrl);
  }

  logout() {
    this.authService.logout();
  }
}
