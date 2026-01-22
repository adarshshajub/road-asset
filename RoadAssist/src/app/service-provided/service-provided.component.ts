import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TokenStorageService } from '../serviceFolder/token-storage.service';

@Component({
  selector: 'app-service-provided',
  templateUrl: './service-provided.component.html',
  styleUrls: ['./service-provided.component.css']
})
export class ServiceProvidedComponent implements OnInit {

  currentUser: any;
  isLoggedIn = false;

  constructor(
    private token: TokenStorageService,
    private router: Router,
    private tokenStorageService: TokenStorageService
  ) { }

  ngOnInit(): void {
    this.isLoggedIn = !!this.tokenStorageService.getToken();
    this.currentUser = this.token.getUser();
  }

  logout() {
    this.tokenStorageService.signOut();
    this.router.navigateByUrl('joblogin');
    // window.location.reload();
  }
  
}
