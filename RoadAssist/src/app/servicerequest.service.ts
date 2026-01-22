import { Injectable } from '@angular/core';   
import {Http,Response, Headers, RequestOptions } from '@angular/http';   
// import { map } from 'rxjs/operators';
// import { Observable } from 'rxjs/Observable';
import { Observable } from 'rxjs/Observable';
// import 'rxjs/add/operator/map';  
// import 'rxjs/add/operator/do';  
  

@Injectable({
  providedIn: 'root'
})
export class ServicerequestService {

  constructor(private http: Http) { }  
  
  saveUser(user:any){      
    return this.http.post('http://localhost:1010/api/SaveUser/', user)  
            .map((response: Response) =>response.json())              
  } 
  GetUser(){       
    return this.http.get('http://localhost:1010/api/getUser/')  
            .map((response: Response) => response.json())              
  }  
 deleteUser(id:any){   
    return this.http.post('http://localhost:1010/api/deleteUser/',{'id': id})  
            .map((response: Response) =>response.json())               
  }  

  GetDetails(){       
    return this.http.get('http://localhost:1010/api/getDetails/')  
            .map((response: Response) => response.json())              
  } 
  // GetDetails(){       
  //   return this.http.get('http://localhost:1010/api/getDetails/');           
  // }  

  // RoadSideEmergency
  SaveRoadSideEmergency(RoadSideEmergency:any){      
    return this.http.post('http://localhost:1010/api/SaveRoadSideEmergency/', RoadSideEmergency)  
            .map((response: Response) =>response.json())              
  } 

// Major Service
SaveMajorService(MajorService:any){      
  return this.http.post('http://localhost:1010/api/SaveMajorService/', MajorService)  
          .map((response: Response) =>response.json())              
} 

// Towing Service
SaveTowingService(TowingServic:any){      
  return this.http.post('http://localhost:1010/api/SaveTowingService/', TowingServic)  
          .map((response: Response) =>response.json())              
} 

// feedback
SaveFeedback(Feedback:any){      
  return this.http.post('http://localhost:1010/api/SaveFeedback/', Feedback)  
          .map((response: Response) =>response.json())              
} 

// get feedback
GetFeedback(){       
  return this.http.get('http://localhost:1010/api/getFeedback/')  
          .map((response: Response) => response.json())              
} 
  
}
