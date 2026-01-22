import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../serviceFolder/auth.service';
import { TokenStorageService } from '../serviceFolder/token-storage.service';

@Component({
  selector: 'app-service-providers',
  templateUrl: './service-providers.component.html',
  styleUrls: ['./service-providers.component.css']
})
export class ServiceProvidersComponent implements OnInit {

  isLoggedIn = false;

  constructor(
    private authService:AuthService,
    private router: Router,
    private tokenStorageService: TokenStorageService
  ) { }

  ngOnInit(): void {
    this.isLoggedIn = !!this.tokenStorageService.getToken();
  }

  logout() {
    this.tokenStorageService.signOut();
    this.router.navigateByUrl('joblogin');
    // window.location.reload();
  }

}
