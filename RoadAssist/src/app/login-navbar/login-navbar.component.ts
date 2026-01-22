import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TokenStorageService } from '../serviceFolder/token-storage.service';

@Component({
  selector: 'app-login-navbar',
  templateUrl: './login-navbar.component.html',
  styleUrls: ['./login-navbar.component.css']
})
export class LoginNavbarComponent implements OnInit {

  isLoggedIn = false;
  currentUser: any;
  name:any;

  constructor(
    private router: Router,
    private tokenStorageService: TokenStorageService,
    private token: TokenStorageService,
  ) { }

  ngOnInit(): void {
    this.isLoggedIn = !!this.tokenStorageService.getToken();
    this.currentUser = this.token.getUser();
    this.name= this.currentUser.name.toLowerCase();
  }

  logout() {
    this.tokenStorageService.signOut();
    this.router.navigateByUrl('joblogin');
    // window.location.reload();
  }
}
