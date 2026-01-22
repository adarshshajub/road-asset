import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

const AUTH_API = 'http://localhost:1010/api/serviceProvider/';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private http: HttpClient,
    private router:Router
    ) { }

  login(credentials:any): Observable<any>{
    return this.http.post(AUTH_API + 'login', {
      username: credentials.username,
      email: credentials.username,
      password: credentials.password
    }, httpOptions);
  }

  register(user:any) : Observable<any>{
    return this.http.post(AUTH_API + 'signup', {
      username: user.username,
      email: user.email,
      password: user.password,
      name: user.name,
      contact: user.contact,
      city: user.city
    }, httpOptions);
  }

  // update(user:any): Observable<any>{
  //   return this.http.put(AUTH_API + 'update', {
  //     username: user.username,
  //     email: user.email,
  //     password: user.password,
  //     name: user.name,
  //     contact: user.contact,
  //     city: user.city
  //   }, httpOptions);
  // }

  update(id:any,data:any) {
    return this.http.put(`${AUTH_API}${id}`, data);
  }
}
