import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../serviceFolder/auth.service';
@Component({
  selector: 'app-jobsignin',
  templateUrl: './jobsignin.component.html',
  styleUrls: ['./jobsignin.component.css']
})
export class JobsigninComponent implements OnInit {

  // form: any = {};
  isSuccessful = false;
  isSignUpFailed = false;
  errorMessage = '';


  constructor(
    private authService: AuthService,
    private builder: FormBuilder,
  ) { }

  ngOnInit(){
  }

  username = new FormControl('', [
    Validators.required
  ]);
  password = new FormControl('', [
    Validators.required,
    Validators.minLength(4),
    Validators.maxLength(10),
  ]);
  email = new FormControl('', [
    Validators.required,
    Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")
  ]);
  name = new FormControl('', [
    Validators.required
  ]);
  contact = new FormControl('', [
    Validators.required
  ]);
  city = new FormControl('', [
    Validators.required
  ]);

  signin: FormGroup = this.builder.group({
    username: this.username,
    password: this.password,
    email: this.email,
    contact: this.contact,
    name: this.name,
    city: this.city,
  })

  get SigninFormControl() {
    return this.signin.controls;
  }
  valbutton: any;
  Submit(login: any){
    this.isSuccessful = true;
    if (this.signin.valid) {
      this.authService.register(login).subscribe(
        data => {
          console.log(data);
          this.isSuccessful = true;
          this.isSignUpFailed = false;

        },
        err => {
          this.errorMessage = err.error.message;
          this.isSignUpFailed = true;
        }
      );
      // login.mode= this.valbutton;
      // this.authService.register(login).subscribe(data =>  
      //   { 
      //     this.ngOnInit(); 
      //     console.log(data)
      //   } 
      //   , error => this.errorMessage = error 
      // ) 

      console.table(this.signin.value);
    }
  }
}
