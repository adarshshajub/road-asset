import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import {Http,Response, Headers, RequestOptions } from '@angular/http';   
// import 'rxjs/add/operator/map';  
// import 'rxjs/add/operator/do';


const API_URL = 'http://localhost:1010/api/';

// const httpOptions = {
//   headers: new HttpHeaders({ 'Content-Type': 'application/json' })
// };
@Injectable({
  providedIn: 'root'
})
export class DetailsService {

  constructor(
    private httpClient: HttpClient,
    private http: Http
    ) { }

    // Roadside Emergency
    saveRoadSideEmergency(user:any) {
      return this.httpClient.post(API_URL+'roadSideEmergency/', {
        name: user.name,
        type: user.type,
        brand: user.brand,
        vehicleModel: user.vehicleModel,
        cityName: user.cityName,
        issue:user.issue,
        location: user.location,
        fuel: user.fuel,
        mobile: user.mobile
      })
    }

    //Major Services
    saveMajorService(user:any) {
      return this.httpClient.post(API_URL+'majorService/', {
        name: user.name,
        type: user.type,
        brand: user.brand,
        vehicleModel: user.vehicleModel,
        cityName: user.cityName,
        issue:user.issue,
        location: user.location,
        fuel: user.fuel,
        mobile: user.mobile
      })
    }

    // towing 
    saveTowing(towing:any){
      return this.httpClient.post(API_URL+'towing/', {
        name: towing.name,
        cityName: towing.cityName,
        towingtype:towing.towingtype,
        location: towing.location,
        mobile: towing.mobile
      })
    }

    // feedback
    saveFeedback(Feedback:any){
      return this.httpClient.post(API_URL+'feedback/', {
        name: Feedback.name,
        email: Feedback.email,
        message:Feedback.message
      })
    }

      getVehicleBrands (): Observable<any> {
        return this.httpClient.get(API_URL + 'vehicleBrand')
      }

      getRoadEmergancy (): Observable<any> {
        return this.httpClient.get(API_URL+'roadSideEmergency/')
      }
      getProfile() {
        return this.http.get(`${API_URL}serviceProvider/signup`);
      }
    

      // getBrands(typeId : string = '') {
      //   return this.httpClient.get(API_URL + 'vehicleBrand');
      // }


      // getBrands(typeId: string = ''){
      //   return  this.httpClient.get(API_URL + 'vehicleBrand')
      //   .filter(entry => {
      //       if(typeId){
      //       return entry.typeId === typeId;
      //       }
      //       else{
      //         return true;
      //       }
      //     })
      //   );
      // }

}

