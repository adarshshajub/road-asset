import { Component, OnInit } from '@angular/core';
import { Validators, FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { FormlyFormOptions, FormlyFieldConfig } from '@ngx-formly/core';
import { FormlyModule } from '@ngx-formly/core';
import { ServicerequestService } from '../servicerequest.service';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.scss']
})
export class BookingComponent implements OnInit {

  Repdata:any; 
  Details:any; 
  valbutton ="Save";
  submitted = false;
  errorMessage:any;
 
  id:any;
 
  
  constructor(

    private builder: FormBuilder,
    private router: Router,
    private newService:ServicerequestService

  ) { }

  name = new FormControl('', [
    Validators.required
  ]);
  brand = new FormControl('', [
    Validators.required
  ]);
  model = new FormControl('', [
    Validators.required
  ]);
  location = new FormControl('', [
    Validators.required
  ]);
  contact = new FormControl('', [
    Validators.required,
    Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")
  ]);
  issue = new FormControl('', [
  ]);
  type = new FormControl('', [
    Validators.required
  ]);
  city = new FormControl('', [
    Validators.required
  ]);
  fuel = new FormControl('', [
    Validators.required
  ]);
  issuetype = new FormControl('', [
    Validators.required
  ]);


  booking: FormGroup = this.builder.group({
    name: this.name,
    brand: this.brand,
    model: this.model,
    location: this.location,
    contact: this.contact,
    issue: this.issue,
    type: this.type,
    city: this.city,
    fuel: this.fuel,
    issuetype: this.issuetype


  });

  vehclieModel:any[]=[{_id:0,issue:"RoadSideEmergancy",issuetype:'Emergancy Fuel'}];

  ngOnInit() { 
    this.newService.GetUser().subscribe(data =>  this.Repdata = data) 
     this.newService.GetDetails().subscribe(datas => this.Details =datas)
    
    if( this.Details.issue=='RoadSideEmergancy'){
      this.vehclieModel=this.Details
    }

  }

  get bookingFormControl() {
    return this.booking.controls;
  }
  image: string = '';
  imageWidth: any = '';
  imageHeight: any = '';
  price: any = '';
  time: any = '';

  onSave =(user:any) => {   
    this.submitted = true;
    if (this.booking.valid) { 

     user.mode= this.valbutton;  
     this.newService.saveUser(user)  
     .subscribe(data =>  { 
      this.Details=this.vehclieModel;
      //  alert(data.data);  
       this.ngOnInit();    
     }   
      , error => this.errorMessage = error 
     )  
    } 
   }  

   edit = (kk:any) => {  
    this.id = kk._id;  
    this.booking.value.name= kk.name;  
    this.booking.value.type= kk.type;  
    this.booking.value.brand=kk.brand;
    this.booking.value.model=kk.vehicleModel;
    this.booking.value.city=kk.cityName;
    this.booking.value.location=kk.location;
    this.booking.value.issuetype=kk.issue;
    this.booking.value.fuel=kk.fuel;
    this.booking.value.contact=kk.mobile;

    this.valbutton ="Update";  
    }  
      
    delete = (id:any) => {  
    this.newService.deleteUser(id)  
    .subscribe(data =>   { alert(data.data) ; this.ngOnInit();}, error => this.errorMessage = error )   
    }  
          

  Submit(): void {
    this.submitted = true;
    if (this.booking.valid) {

      if (this.booking.value.issuetype == "Emergency fuel") {
        this.price = 200 + ' to Rs.' + 300+' (1.5L)';
        this.image = '../../assets/images/OurService/fuel-delivery.png';
        this.imageWidth = 280;
        this.imageHeight = 270;
        this.time = 10;
      }
      else if (this.booking.value.issuetype == "Flat tyre repair") {
        if (this.booking.value.type == "car") {
          this.price = 300;
        }
        else if (this.booking.value.type == "bike") {
          this.price = 200;
        }
        this.image = '../../assets/images/OurService/readyassist-flattyre2.png';
        this.imageWidth = 250;
        this.imageHeight = 230;
        this.time = 20;
      }
      else if (this.booking.value.issuetype == "Onspot repair") {
        if (this.booking.value.type == "car") {
          this.image = '../../assets/images/OurService/repair-services.png';
          this.price = 350;
          this.imageWidth = '300';
          this.imageHeight = '300';
        }
        else if (this.booking.value.type == "bike") {
          this.image = '../../assets/images/bike2.png';
          this.price = 300;
          this.imageWidth = '320';
          this.imageHeight = '230';
        }
        this.time = 30;
      }
      else if (this.booking.value.issuetype == "Battery jumpstart") {
        if (this.booking.value.type == "car") {
          this.price = 750;
        }
        else if (this.booking.value.type == "bike") {
          this.price = 500;
        }
        this.image = '../../assets/images/OurService/readyassist-car-bike-battery-jumpstart-1.png';
        this.imageWidth = 250;
        this.imageHeight =250;
        this.time = 20;
      }
      else if (this.booking.value.issuetype == "Key unlocking") {
        if (this.booking.value.type == "car") {
          this.price = 950;
        }
        else if (this.booking.value.type == "bike") {
          this.price = 450;
        }
        this.image = '../../assets/images/OurService/key-unlock.png';
        this.imageWidth = 260;
        this.imageHeight = 160;
        this.time = 20;
      }
      Swal.fire(
        {
          title: 'PRICE',
          imageWidth: this.imageWidth,
          imageHeight: this.imageHeight,
          imageUrl: this.image,
          width: '50%',
          
          // padding: '1em',
          // background:'rgba(233, 233, 233, 0.959)',
          background: 'url(../assets/images/sweetbg.jpg)',
          backdrop: 'rgba(0,0,30,0.2)',
          //text: this.booking.value.towingtype + ' will cost Rs.' + this.price + ' for 20KMs',
          text: this.booking.value.issuetype + ' - Rs.' + this.price,
          //icon:'success',
          cancelButtonText: 'Cancel',
          confirmButtonText: ' Ok ',
          showCancelButton: true
        }).then((result) => {
          if (result.isConfirmed) {
            Swal.fire(
              'Thank you!',
              'Your request has been successfully submited. We will reach you with in ' + this.time + ' minutes.',
              'success'
            ).then((result) => {
              if (result.isConfirmed) {
                this.router.navigateByUrl('index');
              }
            })
          }
          else if(result.dismiss === Swal.DismissReason.cancel){
            this.delete;
            this.router.navigateByUrl('index');

          }
        })
      console.table(this.booking.value);
    }
  }

}


