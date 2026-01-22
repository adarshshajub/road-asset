import { Component, OnInit } from '@angular/core';
import { Validators, FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ServicerequestService } from '../servicerequest.service';
import { Http, Response, Headers, RequestOptions } from '@angular/http';
import { VehicleDetailsService } from '../vehicle-details.service';
import { DetailsService } from '../serviceFolder/details.service';
import { TokenStorageService } from '../serviceFolder/token-storage.service';


@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  Repdata: any;
  Details: any;
  valbutton = "Save";
  submitted = false;
  errorMessage: any;
  VehicleBrands: any;
  isLoggedIn = false;

  constructor(
    private builder: FormBuilder,
    private router: Router,
    private tokenStorageService: TokenStorageService,
    private newService: ServicerequestService,
    private vehiclebrand: VehicleDetailsService,
    private detailService: DetailsService
  ) { }


  name = new FormControl('', [
    Validators.required
  ]);
  email = new FormControl('', [
    Validators.required,
    Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")
  ]);
  message = new FormControl('', [
    Validators.required
  ]);
  contact: FormGroup = this.builder.group({
    name: this.name,
    email: this.email,
    message: this.message
  });
  ngOnInit() {
    this.isLoggedIn = !!this.tokenStorageService.getToken();
  }

  get ContactFormControl() {
    return this.contact.controls;
  }
  onSubmit(Feedback: any): void {
    this.submitted = true;
    if (this.contact.valid) {

      Feedback.mode = this.valbutton;
      this.detailService.saveFeedback(Feedback).subscribe(data => {
        this.ngOnInit();
      }
        , error => this.errorMessage = error
      )

      Swal.fire(
        'Thank you!',
        'Your message has been successfully submited.',
        'success'
      ).then((result) => {
        if (result.isConfirmed) {
          this.reloadPage()
        }
      })
      console.table(this.contact.value);
    }
  }
  reloadPage() {
    window.location.reload();
  }

}
