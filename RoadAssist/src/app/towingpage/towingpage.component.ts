import { Component, OnInit } from '@angular/core';
import { Validators, FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { FormlyFormOptions, FormlyFieldConfig } from '@ngx-formly/core';
import { FormlyModule } from '@ngx-formly/core';
import { ServicerequestService } from '../servicerequest.service';
import {Http,Response, Headers, RequestOptions } from '@angular/http';   
import { VehicleDetailsService } from '../vehicle-details.service';
import { DetailsService } from '../serviceFolder/details.service';


@Component({
  selector: 'app-towingpage',
  templateUrl: './towingpage.component.html',
  styleUrls: ['./towingpage.component.scss']
})
export class TowingpageComponent implements OnInit {

 
  Repdata:any; 
  Details:any; 
  valbutton ="Save";
  submitted = false;
  errorMessage:any;
  VehicleBrands:any;

  constructor(
    private builder: FormBuilder,
    private router: Router,
    private newService:ServicerequestService,
    private vehiclebrand: VehicleDetailsService,
    private detailService:DetailsService
  ) { }

  ngOnInit(): void {
  }


  get bookingFormControl() {
    return this.form.controls;
  }
  image: string = '';
  imageWidth: any = '';
  imageHeight: any = '';
  price: any = '';
  time: any = '';
  width:any='';
  height:any='';


  form = new FormGroup({});
  model: any = {};
  // options: FormlyFormOptions = {};

  options: FormlyFormOptions = {
  };

  fields: FormlyFieldConfig[] = [
    {
      fieldGroupClassName: 'display-flex',
      fieldGroup: [
        {
          className: 'flex-1',
          type: 'input',
          key: 'name',

          templateOptions: {
            // label: 'First Name',
            placeholder: 'Name',
            required: true
          },
        },
      ],
    },
    {
      fieldGroupClassName: 'display-flex',
      fieldGroup: [
        {
          className: 'location',
          type: 'input',
          key: 'location',
          templateOptions: {
            // label: 'Street',
            placeholder: 'Location',
            required: true
          },
        },
      ],
    },
    {
      fieldGroupClassName: 'display-flex',
      fieldGroup: [
      {
        className: 'city',
        type: 'input',
        key: 'cityName',
        templateOptions: {
          // label: 'City',
          placeholder: 'City',
          required: true
        },
      },
      {
        className: 'issue',
        type: 'select',
        key: 'towingtype',
        templateOptions: {
          // type: 'radio',
          // label: 'Gender',
          required: true,
          // name: 'gender',
          placeholder: '---Select Towing Type---',
          options: [{ name: 'Bike Flatbed Towing', id: '1',value:'Bike flatbed towing' }, 
                    { name: 'Car Flatbed Towing', id: '2',value:'Car flatbed towing' },
                    { name: 'Car Lifting Towing', id: '3',value:'Car lifting towing'},
              ],
          valueProp: 'value',
          labelProp: 'name',
        },
      },
    ],
  },
    {
      fieldGroupClassName: 'display-flex',
      fieldGroup: [
        {
          className: 'mobile',
          key: 'mobile',
          type: 'input',
          templateOptions: {
            // label: 'Sport',
            required:true,
            placeholder: 'Mobile Number',
            options: [],
            valueProp: 'id',
            labelProp: 'name',
            pattern: "^((\\+91-?)|0)?[0-9]{10}$",

          },
        },
      ],
    }
  ];


  Submit =(TowingService:any) => {  
    this.submitted = true;
    if (this.form.valid) {
      if (this.form.value.towingtype == "Bike flatbed towing") {
        this.price = 1000;
        this.image = '../assets/images/biketowing3.png';
        this.width=300;
        this.height=160;
      }
      else if (this.form.value.towingtype == "Car flatbed towing") {
        this.price = 1400;
        this.image = '../assets/images/cartowing5.png';
        this.width=300;
        this.height=200;
      }
      else if (this.form.value.towingtype == "Car lifting towing") {
        this.price = 1200;
        this.image = '../assets/images/carlifting1.png';
        this.width=330;
        this.height=250;
      }
      // alert("Your request is submited. We will reach you with in 30 minutes")
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          cancelButton: 'rgba(138, 138, 138, 0.959)'
                          
        },
        buttonsStyling: true
      })
      swalWithBootstrapButtons.fire({
        //title:'Thank you!',
        // text:'Your request for '+this.booking.value.towingtype+' has been successfully submited. Truck will reach you with in 20 minutes.',
        title: 'PRICE',
        imageWidth: this.width,
        imageHeight: this.height,
        imageUrl: this.image,
        width: '50%',
        padding:'1.5em',
        // background:'rgba(233, 233, 233, 0.959)',
        background:'url(../assets/images/sweetbg.jpg)',
        backdrop: 'rgba(0,0,30,0.2)',

        //text: this.booking.value.towingtype + ' will cost Rs.' + this.price + ' for 20KMs',
        text: this.form.value.towingtype + ' - Rs.' + this.price + '(for first 20KMs)',
        //icon:'success',
        cancelButtonText: 'Cancel',
        confirmButtonText: ' Ok ',
        showCancelButton: true

      }).then((result) => {
        if (result.isConfirmed) {
          // TowingService.mode= this.valbutton;
            this.detailService.saveTowing(TowingService).subscribe(data =>  
              { 
                this.ngOnInit(); 
              } 
              , error => this.errorMessage = error 
            ) 
          Swal.fire(
            'Thank you!',
            'Your request has been successfully submited. Truck will reach you with in 20 minutes.',
            'success'
          ).then((result) => {
            if (result.isConfirmed) {
              this.router.navigateByUrl('index');
            }
            //this.router.navigateByUrl('index');
          })
        }
        else if(result.dismiss === Swal.DismissReason.cancel){
          this.router.navigateByUrl('index');
        }
        console.table(this.form.value);
      })

    }
  }
}
