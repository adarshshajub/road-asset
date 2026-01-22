import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TokenStorageService } from '../serviceFolder/token-storage.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent implements OnInit {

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
