import { Component, OnInit } from '@angular/core';
import { Validators, FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { FormlyFormOptions, FormlyFieldConfig } from '@ngx-formly/core';
import { FormlyModule } from '@ngx-formly/core';
import { ServicerequestService } from '../servicerequest.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {
 
  Feedback:any; 
  valbutton ="Save";
  submitted = false;
  errorMessage:any;

  constructor(

    private builder: FormBuilder,
    private router: Router,
    private newService:ServicerequestService

  ) { }

  ngOnInit() {
     
      this.newService.GetFeedback().subscribe(datas => this.Feedback =datas)
  }

}
