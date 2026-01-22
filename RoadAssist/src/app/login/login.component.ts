import { Component, OnInit } from '@angular/core';
import { Validators, FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../serviceFolder/auth.service';
import { TokenStorageService } from '../serviceFolder/token-storage.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  errorMessage =''
  isLoginFailed = false;
  isLoggedIn= false;

  constructor(
    private authService: AuthService,
    private builder:FormBuilder,
    private router: Router,
    private tokenStorage: TokenStorageService
  ) { }

  username = new FormControl('', [
    Validators.required
  ]);
  password = new FormControl('', [
    Validators.required
  ]);

  login: FormGroup = this.builder.group({
    password:this.password,
    username:this.username
  });

  get loginFormControl() {
    return this.login.controls;
  }

  ngOnInit(): void {
    if (this.tokenStorage.getToken()) {
      this.isLoggedIn = true;
      // this.roles = this.tokenStorage.getUser().roles;
    }
  }

  onSubmit(UserInput:any) {
    this.isLoggedIn=true
    if(this.login.valid){
    this.authService.login(UserInput).subscribe(
      data => {
        this.tokenStorage.saveToken(data.accessToken);
        this.tokenStorage.saveUser(data);

        this.isLoginFailed = false;
        this.isLoggedIn = true;
        // this.reloadPage();
        // alert("logged in")
        this.router.navigateByUrl('serviceProvider');  
      },
      err => {
        this.errorMessage = err.error.message;
        this.isLoginFailed = true;
        // console.log(this.errorMessage);
      }
    );
  }
}
  reloadPage() {
    window.location.reload();
  }
  
}
