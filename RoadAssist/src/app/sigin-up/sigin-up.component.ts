import { Component, OnInit } from '@angular/core';
import { Validators, FormGroup, FormControl, FormBuilder } from '@angular/forms';  
import { Router } from '@angular/router';
import { AuthService } from '../serviceFolder/auth.service';
import { TokenStorageService } from '../serviceFolder/token-storage.service';

@Component({
  selector: 'app-sigin-up',
  templateUrl: './sigin-up.component.html',
  styleUrls: ['./sigin-up.component.css']
})
export class SiginUpComponent implements OnInit {

  submitted = false;
  errorMessage = '';
  pd = '';
  isLoggedIn= false;
  

  constructor(
    private auth: AuthService,
    private router: Router,
    private builder:FormBuilder,
    private tokenStorage: TokenStorageService
  ) { }

  username = new FormControl('', [
    Validators.required
  ]);
  name = new FormControl('', [
    Validators.required
  ]);
  password = new FormControl('', [
    Validators.required,
    Validators.maxLength(10),
    Validators.minLength(3)
  ]);
  city = new FormControl('', [
    Validators.required
  ]);
  contact = new FormControl('', [
    Validators.required,
    Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")
  ]);
  email = new FormControl('', [
    Validators.required,
    Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")
  ]);
  confirmPd = new FormControl('', [
    Validators.required
  ]);

  signUp: FormGroup = this.builder.group({
    name: this.name,
    email:this.email,
    password:this.password,
    city:this.city,
    contact:this.contact,
    username:this.username,
    confirmPd: this.confirmPd
  },{
    validator: ConfirmedValidator('password', 'confirmPd')
  });

  ngOnInit(): void {
    if (this.tokenStorage.getToken()) {
      this.isLoggedIn = true;
      // this.roles = this.tokenStorage.getUser().roles;
    }
  }

  get SignUpFormControl() {
    return this.signUp.controls;
  }
  register(signUp:any): void {
    this.submitted = true;
    this.isLoggedIn=true
    if (this.signUp.valid) {
      // Feedback.mode= this.valbutton;
      this.auth.register(signUp).subscribe(
        data => {
          console.log(data);
          this.tokenStorage.saveToken(data.accessToken);
          this.tokenStorage.saveUser(data);
          this.submitted = true;
          this.isLoggedIn = true;
          this.router.navigateByUrl('serviceProvider');  
        },
        err => {
          this.errorMessage = err.error.message;
          //  this.isSignUpFailed = true;
          this.isLoggedIn = false;
        }
      );
      console.table(this.signUp.value);
    }
  }
}
export function ConfirmedValidator(controlName: string, matchingControlName: string){
  return (formGroup: FormGroup) => {
      const control = formGroup.controls[controlName];
      const matchingControl = formGroup.controls[matchingControlName];
      if (matchingControl.errors && !matchingControl.errors.confirmedValidator) {
          return;
      }
      if (control.value !== matchingControl.value) {
          matchingControl.setErrors({ confirmedValidator: true });
      } else {
          matchingControl.setErrors(null);
      }
  }
}
