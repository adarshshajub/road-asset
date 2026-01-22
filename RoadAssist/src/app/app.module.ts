import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BookingComponent } from './booking/booking.component';
import { ReactiveFormsModule } from '@angular/forms';
import { FormlyModule } from '@ngx-formly/core';
import { FormlyBootstrapModule } from '@ngx-formly/bootstrap';
import { ServicerequestService } from './servicerequest.service';
import { HttpClientModule } from '@angular/common/http';
import { HttpModule } from '@angular/http';
import { MajorbookingComponent } from './majorbooking/majorbooking.component';
import { AboutComponent } from './about/about.component';
import { BatteryjumpstartComponent } from './batteryjumpstart/batteryjumpstart.component';
import { FooterComponent } from './footer/footer.component';
import { IndexComponent } from './index/index.component';
import { ContactComponent } from './contact/contact.component';
import { EmergencyfuelComponent } from './emergencyfuel/emergencyfuel.component';
import { JobloginComponent } from './joblogin/joblogin.component';
import { JobsigninComponent } from './jobsignin/jobsignin.component';
import { KeyunlockingComponent } from './keyunlocking/keyunlocking.component';
import { MajorrepairComponent } from './majorrepair/majorrepair.component';
import { MajorservicepageComponent } from './majorservicepage/majorservicepage.component';
import { NavbarComponent } from './navbar/navbar.component';
import { OnspotComponent } from './onspot/onspot.component';
import { RoadsidepageComponent } from './roadsidepage/roadsidepage.component';
import { ServiceComponent } from './service/service.component';
import { TowingComponent } from './towing/towing.component';
import { TowingpageComponent } from './towingpage/towingpage.component';
import { TowingserviceComponent } from './towingservice/towingservice.component';
import { TyrerepairComponent } from './tyrerepair/tyrerepair.component';
// import { TokenStorageService } from './token-storage.service';
import { FormsModule } from '@angular/forms';
import { authInterceptorProviders } from './auth.interceptor';
import { CommonModule } from '@angular/common';
import { TestingComponent } from './testing/testing.component';
import { SiginUpComponent } from './sigin-up/sigin-up.component';
import { LoginComponent } from './login/login.component';
import { ServiceProvidersComponent } from './service-providers/service-providers.component';
import { ProfileComponent } from './profile/profile.component';
import { LoginNavbarComponent } from './login-navbar/login-navbar.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ServiceProvidedComponent } from './service-provided/service-provided.component';


@NgModule({
  declarations: [
    AppComponent,
    BookingComponent,
    MajorbookingComponent,
    AboutComponent,
    BatteryjumpstartComponent,
    FooterComponent,
    IndexComponent,
    ContactComponent,
    EmergencyfuelComponent,
    JobloginComponent,
    JobsigninComponent,
    KeyunlockingComponent,
    MajorrepairComponent,
    MajorservicepageComponent,
    NavbarComponent,
    OnspotComponent,
    RoadsidepageComponent,
    ServiceComponent,
    TowingComponent,
    TowingpageComponent,
    TowingserviceComponent,
    TyrerepairComponent,
    TestingComponent,
    SiginUpComponent,
    LoginComponent,
    ServiceProvidersComponent,
    ProfileComponent,
    LoginNavbarComponent,
    ChangePasswordComponent,
    ServiceProvidedComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormlyModule.forRoot(),
    FormlyBootstrapModule,
    HttpClientModule,
    HttpModule,
    FormsModule,
    CommonModule, 
    MDBBootstrapModule.forRoot()
  ],
  providers: [ServicerequestService,authInterceptorProviders],
  bootstrap: [AppComponent]
})
export class AppModule { }
