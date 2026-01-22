import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../serviceFolder/auth.service';
import { TokenStorageService } from '../serviceFolder/token-storage.service';
import { Validators, FormGroup, FormControl, FormBuilder } from '@angular/forms'; 

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  currentUser: any;
  isLoggedIn = false;
  errorMessage = '';

  constructor(
    private token: TokenStorageService,
    private router: Router,
    private tokenStorageService: TokenStorageService,
    private builder:FormBuilder,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.isLoggedIn = !!this.tokenStorageService.getToken();
    this.currentUser = this.token.getUser();
  }

  username = new FormControl('', [
    Validators.required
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

  updateDetails: FormGroup = this.builder.group({
    email:this.email,
    city:this.city,
    contact:this.contact,
    username:this.username
  });

  get UpdateDetailsFormControl() {
    return this.updateDetails.controls;
  }

  // update(data:any) {
  //   if(this.updateDetails.valid){
  //     this.authService.update(data).subscribe(
  //       data => {
  //         console.log(data);
  //         this.isLoggedIn = true;
         
  //       },
  //       err => {
  //         this.errorMessage = err.error.message;
  //         //  this.isSignUpFailed = true;
  //         this.isLoggedIn = false;
  //       }
  //     );
  //   }
  // }

  update() {
    this.authService.update(this.currentUser.id,this.currentUser)
      .subscribe(
        response => {
          console.log(response);
          // this.message = 'The tutorial was updated successfully!';
        },
        error => {
          console.log(error);
        });
  }


  logout() {
    this.tokenStorageService.signOut();
    this.router.navigateByUrl('joblogin');
    // window.location.reload();
  }

}
