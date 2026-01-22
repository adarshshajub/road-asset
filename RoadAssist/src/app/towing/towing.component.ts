import { Component, OnInit } from '@angular/core';
import { Validators, FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-towing',
  templateUrl: './towing.component.html',
  styleUrls: ['./towing.component.css']
})
export class TowingComponent implements OnInit {

  submitted = false;
  // mobileNumberPattern="^((\+91-?)|0)?[0-9]{10}$";
  price: any = '';

  constructor(

    private builder: FormBuilder,
    private router: Router

  ) { }

  name = new FormControl('', [
    Validators.required
  ]);

  location = new FormControl('', [
    Validators.required
  ]);
  contact = new FormControl('', [
    Validators.required,
    Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")
  ]);
  // type= new FormControl('', [
  //   Validators.required
  // ]);
  city = new FormControl('', [
    Validators.required
  ]);
  towingtype = new FormControl('', [
    Validators.required
  ]);


  booking: FormGroup = this.builder.group({
    name: this.name,
    location: this.location,
    contact: this.contact,
    // type: this.type,
    city: this.city,
    towingtype: this.towingtype


  });

  ngOnInit() { }

  width:any='';
  height:any='';

  get bookingFormControl() {
    return this.booking.controls;
  }
  image: string = '';
  Submit(): any {
    this.submitted = true;
    if (this.booking.valid) {
      if (this.booking.value.towingtype == "Bike flatbed towing") {
        this.price = 1000;
        this.image = '../assets/images/biketowing3.png';
        this.width=300;
        this.height=160;
      }
      else if (this.booking.value.towingtype == "Car flatbed towing") {
        this.price = 1400;
        this.image = '../assets/images/cartowing5.png';
        this.width=300;
        this.height=200;
      }
      else if (this.booking.value.towingtype == "Car lifting towing") {
        this.price = 1200;
        this.image = '../assets/images/carlifting1.png';
        this.width=310;
        this.height=220;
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
        text: this.booking.value.towingtype + ' - Rs.' + this.price + '(for first 20KMs)',
        //icon:'success',
        cancelButtonText: 'Cancel',
        confirmButtonText: ' Ok ',
        showCancelButton: true

      }).then((result) => {
        if (result.isConfirmed) {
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
        console.table(this.booking.value);
      })

    }
  }
}
  







