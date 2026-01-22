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
import { VehicleBrands } from '../vehicle-brands';
import { ActivatedRoute, Params } from '@angular/router';
import { Observable } from 'rxjs';
import { map, startWith, switchMap, tap } from 'rxjs/operators';

interface Model {
  readonly name: string;
  readonly type: string;
  readonly brand: string;
  readonly vehicleModel: string;
  readonly cityName: string;
  readonly issue: string;
  readonly fuel: string;
  readonly location: string;
  readonly mobile: string;
}

@Component({
  selector: 'app-roadsidepage',
  templateUrl: './roadsidepage.component.html',
  styleUrls: ['./roadsidepage.component.scss']
})
export class RoadsidepageComponent implements OnInit {

  Repdata:any; 
  Details:any; 
  valbutton ="Save";
  submitted = false;
  errorMessage:any;
  VehicleBrands:any;
  emergencyDetails: any = {};
  vehicleBrand: VehicleBrands[]=[];
  selectedBrand: VehicleBrands=new VehicleBrands('','','') ;

  form = new FormGroup({});
  model: Partial<Model> = { };

  constructor(
    private builder: FormBuilder,
    private router: Router,
    private newService:ServicerequestService,
    private vehiclebrand: VehicleDetailsService,
    private detailService:DetailsService,
    private route: ActivatedRoute,
  ) {
  
}
  ngOnInit(): void {
    this.newService.GetUser().subscribe(data =>  this.Repdata = data)
    this.newService.GetDetails().subscribe(datas => this.Details =datas)
    // this.vehiclebrand.GetVehicleBrand().subscribe(datas => this.VehicleBrands =datas)
     this.detailService.getVehicleBrands().subscribe( brandDetails =>  this.vehicleBrand = brandDetails)
    //  this.detailService.getBrands().subscribe( brandDetails =>  this.vehicleBrand = brandDetails) 
  }

  get bookingFormControl() {
    return this.form.controls;
  }

  image: string = '';
  imageWidth: any = '';
  imageHeight: any = '';
  price: any = '';
  time: any = '';

  // options: FormlyFormOptions = {};

  options: FormlyFormOptions = {
    formState: {
      selectOptionsData: {
        brands: [
          { id: '1', name: 'Hero', typeId: '1' },
          { id: '2', name: 'TVS', typeId: '1' },
          { id: '3', name: 'Maruti Suzuki', typeId: '2' },
          { id: '4', name: 'BMW', typeId: '2' },
          { id: '5', name: 'Audi', typeId: '2' },
          { id: '6', name: 'Bajaj', typeId: '1' },
          { id: '7', name: 'Chevrolet', typeId: '2' },
          { id: '8', name: 'Datsun', typeId: '2' },
          { id: '9', name: 'Honda', typeId: '2' },
          { id: '10', name: 'Honda', typeId: '1' },
          { id: '11', name: 'Isuzu', typeId: '2' },
          { id: '12', name: 'Jeep', typeId: '2' },
          { id: '13', name: 'KTM', typeId: '1' },
          { id: '14', name: 'Mahindra', typeId: '1' },
          { id: '15', name: 'Mahindra', typeId: '2' },
          { id: '16', name: 'Suzuki', typeId: '1' },
          { id: '17', name: 'Mini', typeId: '2' },
          { id: '18', name: 'Harley-Davidson', typeId: '1' },
          { id: '19', name: 'Ford', typeId: '2' },
          { id: '20', name: 'Hyundai', typeId: '2' },
          { id: '21', name: 'Jaguar', typeId: '2' },
          { id: '22', name: 'Kia', typeId: '2' },
          { id: '23', name: 'Mercedes-Benz', typeId: '2' },
          { id: '24', name: 'Royal Enfield', typeId: '1' },
          { id: '25', name: 'Skoda', typeId: '2' },
          { id: '26', name: 'Tata', typeId: '2' },
          { id: '27', name: 'Volkswagen', typeId: '2' },
          { id: '28', name: 'Yamaha', typeId: '1' },
        ],
        vehicleModels: [
          { id: '1', name: 'Hero Splendor Plus', brandId: '1' },
          { id: '2', name: 'Hero HF Deluxe', brandId: '1' },
          { id: '3', name: 'TVS Jupiter', brandId: '2' },
          { id: '4', name: 'TVS Apache RTR 160', brandId: '2' },
          { id: '5', name: 'Maruti Swift', brandId: '3' },
          { id: '6', name: 'Maruti Alto 800', brandId: '3' },
          { id: '7', name: 'BMW X5', brandId: '4' },
          { id: '8', name: 'BMW X3', brandId: '4' },
          { id: '9', name: 'Audi Q2', brandId: '5' },
          { id: '10', name: 'Audi A6', brandId: '5' },
          { id: '11', name: 'Audi RS5', brandId: '5' },
          { id: '12', name: 'Audi A4', brandId: '5' },
          { id: '13', name: 'Audi Q8', brandId: '5' },
          { id: '14', name: 'Audi A8 L', brandId: '5' },
          { id: '15', name: 'Audi e-tron', brandId: '5' },
          { id: '16', name: 'Audi RS Q8', brandId: '5' },
          { id: '17', name: 'Bajaj Pulsar 150', brandId: '6' },
          { id: '18', name: 'Bajaj Pulsar 125', brandId: '6' },
          { id: '19', name: 'Bajaj Pulsar NS200', brandId: '6' },
          { id: '20', name: 'Bajaj Pulsar NS125', brandId: '6' },
          { id: '21', name: 'Bajaj Platina 100', brandId: '6' },
          { id: '22', name: 'Bajaj Pulsar RS 200', brandId: '6' },
          { id: '23', name: 'Bajaj Pulsar RS 220 F', brandId: '6' },
          { id: '24', name: 'Bajaj Pulsar RS 180 F', brandId: '6' },
          { id: '25', name: 'BMW 3 Series', brandId: '4' },
          { id: '26', name: 'BMW 7 Series', brandId: '4' },
          { id: '27', name: 'BMW X1', brandId: '4' },
          { id: '28', name: 'BMW X7', brandId: '4' },
          { id: '29', name: 'BMW z4', brandId: '4' },
          { id: '30', name: 'BMW 75Series', brandId: '4' },
          { id: '31', name: 'Chevrolet Aveo', brandId: '7' },
          { id: '32', name: 'Chevrolet Aveo U-VA', brandId: '7' },
          { id: '33', name: 'Chevrolet Beat', brandId: '7' },
          { id: '34', name: 'Chevrolet Captiva', brandId: '7' },
          { id: '35', name: 'Chevrolet Cruze', brandId: '7' },
          { id: '36', name: 'Chevrolet Enjoy', brandId: '7' },
          { id: '37', name: 'Chevrolet Forster', brandId: '7' },
          { id: '38', name: 'Chevrolet Optra', brandId: '7' },
          { id: '39', name: 'Datsun GO', brandId: '8' },
          { id: '40', name: 'Datsun GO+', brandId: '8' },
          { id: '41', name: 'Datsun redi-GO', brandId: '8' },
          { id: '42', name: 'Honda WR-V', brandId: '9' },
          { id: '43', name: 'Honda Jazz', brandId: '9' },
          { id: '44', name: 'Honda City', brandId: '9' },
          { id: '45', name: 'Honda HR-V', brandId: '9' },
          { id: '46', name: 'Honda Amaze', brandId: '9' },
          { id: '47', name: 'Honda Activa', brandId: '10' },
          { id: '48', name: 'Honda Dio', brandId: '10' },
          { id: '49', name: 'Honda Shine', brandId: '10' },
          { id: '50', name: 'Honda SP 125', brandId: '10' },
          { id: '51', name: 'Honda Hornet 2.0', brandId: '10' },
          { id: '52', name: 'Honda Hness CB350', brandId: '10' },
          { id: '53', name: 'Honda XBlade', brandId: '10' },
          { id: '54', name: 'Honda CD 110 Dream', brandId: '10' },
          { id: '55', name: 'Honda Grazia', brandId: '10' },
          { id: '56', name: 'Isuszu MU-X', brandId: '11' },
          { id: '57', name: 'Isuszu D-Max', brandId: '11' },
          { id: '58', name: 'Jeep Compass', brandId: '12' },
          { id: '59', name: 'Jeep Wrangler', brandId: '12' },
          { id: '61', name: 'KTM RC 390', brandId: '13' },
          { id: '62', name: 'KTM 125 Duke', brandId: '13' },
          { id: '63', name: 'KTM RC 200', brandId: '13' },
          { id: '64', name: 'KTM 200 Duke', brandId: '13' },
          { id: '65', name: 'KTM 390 Adventure', brandId: '13' },
          { id: '66', name: 'Mahindra Centuro', brandId: '14' },
          { id: '67', name: 'Mahindra Duro Dz', brandId: '14' },
          { id: '68', name: 'Mahindra Rodeo', brandId: '14' },
          { id: '69', name: 'Mahindra Mojo', brandId: '14' },
          { id: '70', name: 'Mahindra Gusto', brandId: '14' },
          { id: '60', name: 'Mahindra Thar', brandId: '15' },
          { id: '71', name: 'Mahindra XUV300', brandId: '15' },
          { id: '72', name: 'Mahindra Bolero Neo', brandId: '15' },
          { id: '73', name: 'Mahindra Scorpio', brandId: '15' },
          { id: '74', name: 'Mahindra XUV500', brandId: '15' },
          { id: '74', name: 'Mahindra XUV500', brandId: '15' },
          { id: '75', name: 'Maruti Vitara Brezza', brandId: '3' },
          { id: '76', name: 'Maruti Ertoga', brandId: '3' },
          { id: '77', name: 'Maruti Baleno', brandId: '3' },
          { id: '78', name: 'Maruti Dzire', brandId: '3' },
          { id: '79', name: 'Maruti Wagon R', brandId: '3' },
          { id: '80', name: 'Maruti XL6', brandId: '3' },
          { id: '81', name: 'Suzuki Access 125', brandId: '16' },
          { id: '82', name: 'Suzuki Hayabusa', brandId: '16' },
          { id: '83', name: 'Suzuki Gixxer SF', brandId: '16' },
          { id: '84', name: 'Suzuki Intruder', brandId: '16' },
          { id: '85', name: 'Suzuki V-Strom 650XT', brandId: '16' },
          { id: '86', name: 'Mini Cooper', brandId: '17' },
          { id: '87', name: 'Mini Cooper Convertible', brandId: '17' },
          { id: '88', name: 'Mini Countryman', brandId: '17' },
          { id: '89', name: 'Hero Passion Pro', brandId: '1' },
          { id: '90', name: 'Hero Pleasure Plus Pro', brandId: '1' },
          { id: '91', name: 'Hero Super Splendor', brandId: '1' },
          { id: '92', name: 'Hero XPulse', brandId: '1' },
          { id: '93', name: 'TVS iQube Electric', brandId: '2' },
          { id: '94', name: 'TVS XL 100', brandId: '2' },
          { id: '95', name: 'TVS Sport', brandId: '2' },
          { id: '96', name: 'Iron 883', brandId: '18' },
          { id: '97', name: 'Forty Eight', brandId: '18' },
          { id: '98', name: 'Fat Bob', brandId: '18' },
          { id: '99', name: 'Street Bob', brandId: '18' },
          { id: '100', name: 'EcoSport', brandId: '19' },
          { id: '101', name: 'Emdeavour', brandId: '19' },
          { id: '102', name: 'Figo', brandId: '19' },
          { id: '103', name: 'Freestyle', brandId: '19' },
          { id: '104', name: 'Aspire', brandId: '19' },
          { id: '105', name: 'Creta', brandId: '20' },
          { id: '106', name: 'Venue', brandId: '20' },
          { id: '107', name: 'i20', brandId: '20' },
          { id: '108', name: 'Grand i10 Nios', brandId: '20' },
          { id: '109', name: 'Verna', brandId: '20' },
          { id: '110', name: 'Aura', brandId: '20' },
          { id: '111', name: 'Santro', brandId: '20' },
          { id: '112', name: 'Elantra', brandId: '20' },
          { id: '111', name: 'Alcazar', brandId: '20' },
          { id: '111', name: 'Tucson', brandId: '20' },
          { id: '112', name: 'F-Pace', brandId: '21' },
          { id: '113', name: 'Jaguar XE', brandId: '21' },
          { id: '114', name: 'Jaguar XF', brandId: '21' },
          { id: '115', name: 'F-Type', brandId: '21' },
          { id: '116', name: 'I-Pace', brandId: '21' },
          { id: '117', name: 'E-Pace', brandId: '21' },
          { id: '118', name: 'Sonet', brandId: '22' },
          { id: '119', name: 'Seltos', brandId: '22' },
          { id: '120', name: 'Carnival', brandId: '22' },
          { id: '121', name: 'C-Class', brandId: '23' },
          { id: '122', name: 'GLA', brandId: '23' },
          { id: '123', name: 'Maybach GLS', brandId: '23' },
          { id: '124', name: 'A-Class Limousine', brandId: '23' },
          { id: '125', name: 'E-Class', brandId: '23' },
          { id: '126', name: 'S-Class', brandId: '23' },
          { id: '127', name: 'Classic 350', brandId: '24' },
          { id: '128', name: 'Meteor 350', brandId: '24' },
          { id: '129', name: 'Bullet 350', brandId: '24' },
          { id: '130', name: 'Himalayan', brandId: '24' },
          { id: '131', name: 'Continental GT 650', brandId: '24' },
          { id: '132', name: 'Interceptor 650', brandId: '24' },
          { id: '133', name: 'Kushaq', brandId: '25' },
          { id: '134', name: 'Rapid TSI', brandId: '25' },
          { id: '135', name: 'Octavia', brandId: '25' },
          { id: '136', name: 'Superb', brandId: '25' },
          { id: '137', name: 'Kamiq', brandId: '25' },
          { id: '138', name: 'Tigor EV Facelift', brandId: '26' },
          { id: '139', name: 'Altroz', brandId: '26' },
          { id: '140', name: 'Nexon', brandId: '26' },
          { id: '141', name: 'Harrier', brandId: '26' },
          { id: '142', name: 'Safari', brandId: '26' },
          { id: '143', name: 'Tiago', brandId: '26' },
          { id: '144', name: 'Polo', brandId: '27' },
          { id: '145', name: 'T-Roc', brandId: '27' },
          { id: '146', name: 'Vento', brandId: '27' },
          { id: '147', name: 'Tiguan', brandId: '27' },
          { id: '148', name: 'YZF R15 V3', brandId: '28' },
          { id: '149', name: 'FZ S FI', brandId: '28' },
          { id: '150', name: 'MT 15', brandId: '28' },
          { id: '151', name: 'FZ X', brandId: '28' },
          { id: '152', name: 'FZ 25', brandId: '28' },
          { id: '153', name: 'Fascino', brandId: '28' },
          { id: '154', name: 'FZ FI', brandId: '28' },
          { id: '155', name: 'Ray ZR 125', brandId: '28' },
          
        ],
      },
    },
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
          className: 'type',
          type: 'select',
          key: 'type',
          templateOptions: {
            placeholder: '---Select Your Vehicle---',
            required: true,
            name: 'type',
            options: [{ name: 'Bike', id: '1' }, { name: 'Car', id: '2' }],
            valueProp: 'id',
            labelProp: 'name',
          },
          
        },
        {
          key: 'brand',
          className: 'brand',
          type: 'select',
          templateOptions: {
  
            placeholder: '  ---Select Vehicle Brand---',
            options: [],
            valueProp: 'id',
            labelProp: 'name',
            required: true,
          },
          expressionProperties: {
             'templateOptions.options': 'formState.selectOptionsData.brands.filter(brand => brand.typeId === model.type)',
            //  'templateOptions.options': 'this.detailService.getBrands().subscribe().filter(brand => brand.typeId === "bike")',
            // reset model when updating select options
            'model.brand': `field.templateOptions.options.find(o => o.id === model.brand) ? model.brand:null`,
          },

          
          // expressionProperties:{
          //   "templateOptions.disabled":model => !model.type,
          //   "model.brand":"!model.type ? null : model.brand"
          // },
          // hooks: {
          //   onInit: field => {
          //    (field.templateOptions || {}).options = this.form.get('type')
          //    .valueChanges.pipe(
          //       startWith(this.model.type),
          //       switchMap(type => this.detailService.getVehicleBrands())
          //     );
          //   } 
          // },
          
        },
      ],
    },
    {
      fieldGroupClassName: 'display-flex',
      fieldGroup: [
        {
          key: 'vehicleModel',
          type: 'select',
          className: 'model',
          templateOptions: {
            // label: 'Player',
            placeholder: ' ---Select Vehicle Model---',
            options: [],
            valueProp: 'id',
            labelProp: 'name',
            required: true,
          },
          expressionProperties: {
            'templateOptions.options': 'formState.selectOptionsData.vehicleModels.filter(vehicleModel => vehicleModel.brandId === model.brand)',
            // reset model when updating select options
            'model.vehicleModel': `field.templateOptions.options.find(o => o.id === model.vehicleModel) ? model.vehicleModel:null`,
          },
        },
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
          className: 'issue',
          type: 'select',
          key: 'issue',
          templateOptions: {

            required: true,
            placeholder: '---Select Vehicle Problem---',
            options: [{ name: 'Emergency Fuel', id: '1',value:'Emergency fuel' }, 
                      { name: 'Battery Jumpstart', id: '2',value:'Battery jumpstart' },
                      { name: 'Onspot Repair', id: '3',value:'Onspot repair'},
                      { name: 'Flat Tyre Repair', id: '4',value:'Flat tyre repair'},
                      { name: 'Key Unlocking', id: '5',value:'Key unlocking' }
                ],
            valueProp: 'value',
            labelProp: 'name',
          },
        },
        {
          className: 'fuel',
          type: 'select',
          key: 'fuel',
          templateOptions: {
            required: true,
            placeholder: '---Select Fuel---',
            options: [{ name: 'Petrol', id: '1' }, { name: 'Diesel', id: '2' }],
            valueProp: 'name',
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


  Submit=(RoadSideEmergency:any) => {  
    this.submitted = true;
    if (this.form.valid) {

      if (this.form.value.issue == "Emergency fuel") {
        this.price = 200 + ' to Rs.' + 300 + ' (1.5L)';
        this.image = '../../assets/images/OurService/fuel-delivery.png';
        this.imageWidth = 280;
        this.imageHeight = 270;
        this.time = 10+ ' to '+15;
      }
      else if (this.form.value.issue == "Flat tyre repair") {
        if (this.form.value.type == 2) {
          this.price = 300;
        }
        else if (this.form.value.type == 1) {
          this.price = 200;
        }
        this.image = '../../assets/images/OurService/readyassist-flattyre2.png';
        this.imageWidth = 250;
        this.imageHeight = 230;
        this.time = 20;
      }
      else if (this.form.value.issue == "Onspot repair") {
        if (this.form.value.type == 2) {
          this.image = '../../assets/images/OurService/repair-services.png';
          this.price = 350;
          this.imageWidth = '300';
          this.imageHeight = '300';
        }
        else if (this.form.value.type == 1) {
          this.image = '../../assets/images/bike2.png';
          this.price = 300;
          this.imageWidth = '320';
          this.imageHeight = '230';
        }
        this.time = 30;
      }
      else if (this.form.value.issue == "Battery jumpstart") {
        if (this.form.value.type == 2) {
          this.price = 750;
        }
        else if (this.form.value.type == 1) {
          this.price = 500;
        }
        this.image = '../../assets/images/OurService/readyassist-car-bike-battery-jumpstart-1.png';
        this.imageWidth = 250;
        this.imageHeight = 250;
        this.time = 20;
      }
      else if (this.form.value.issue == "Key unlocking") {
        if (this.form.value.type == 2) {
          this.price = 950;
        }
        else if (this.form.value.type == 1) {
          this.price = 450;
        }
        this.image = '../../assets/images/OurService/key-unlock.png';
        this.imageWidth = 260;
        this.imageHeight = 160;
        this.time = 20;
      }
      // alert
      Swal.fire(
        {
          title: 'PRICE',
          imageWidth: this.imageWidth,
          imageHeight: this.imageHeight,
          imageUrl: this.image,
          width: '50%',
          background: 'url(../assets/images/sweetbg.jpg)',
          backdrop: 'rgba(0,0,30,0.2)',
          text: this.form.value.issue + ' - Rs.' + this.price,
          cancelButtonText: 'Cancel',
          confirmButtonText: ' Ok ',
          showCancelButton: true
        }).then((result) => {
          if (result.isConfirmed) {
            RoadSideEmergency.mode= this.valbutton;
            this.detailService.saveRoadSideEmergency(RoadSideEmergency).subscribe(data =>  
              { 
                this.ngOnInit(); 
              } 
              , error => this.errorMessage = error 
            ) 
            // this.detailService.saveRoadSideEmergency(this.emergencyDetails).subscribe(
            //   data => {
            //     console.log(data);
            //   },
            //   err => {
            //     this.errorMessage = err.error.message;
                
            //   }
            // );

            Swal.fire(
              'Thank you!',
              'Your request has been successfully submited. We will reach you in ' + this.time + ' minutes.',
              'success'
            ).then((result) => {
              if (result.isConfirmed) {

            this.router.navigateByUrl('index');   
              }
            })
          }
          
          else if (result.dismiss === Swal.DismissReason.cancel) {
            this.router.navigateByUrl('index');
          }
        })
      console.table(this.form.value);
    }
  }
}

