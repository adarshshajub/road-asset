import { Injectable } from '@angular/core';   
import {Http,Response, Headers, RequestOptions } from '@angular/http';   
import { map } from 'rxjs/operators';
// import { Observable } from 'rxjs/Observable';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';  
import 'rxjs/add/operator/do';  

@Injectable({
  providedIn: 'root'
})
export class VehicleDetailsService {

  constructor(private http: Http) { } 

  GetVehicleBrand(){       
    return this.http.get('http://localhost:1010/api/getVehicleBrand/')  
            .map((response: Response) => response.json())              
  } 
}
