import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { BookingComponent } from './booking/booking.component';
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
import { SiginUpComponent } from './sigin-up/sigin-up.component';
import { LoginComponent } from './login/login.component';
import { ServiceProvidersComponent } from './service-providers/service-providers.component';
import { TestingComponent } from './testing/testing.component';
import { ProfileComponent } from './profile/profile.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ServiceProvidedComponent } from './service-provided/service-provided.component';

const routes: Routes = [
  {path:'',component:IndexComponent},

  // {path:'booking',component:BookingComponent},
//  {path:'bookingService', component:MajorbookingComponent},

 { path:'index',component:IndexComponent},
 { path:'booking',component:RoadsidepageComponent},
 // { path:'booking',component:BookingComponent},
 { path:'bookingService',component:MajorservicepageComponent},
 // { path:'bookingService',component:BookingServiceComponent},
 { path:'contact',component:ContactComponent},
 { path:'service',component:ServiceComponent},
 { path:'signin',component:JobsigninComponent},
 { path:'login',component:JobloginComponent},
 { path:'about',component:AboutComponent},
 // { path:'towing',component:TowingComponent},
 { path:'towing',component:TowingpageComponent},
 { path:'onspot',component:OnspotComponent},
 { path:'emergencyfuel', component:EmergencyfuelComponent},
 { path:'batteryjumpstart', component:BatteryjumpstartComponent},
 { path:'tyrerepair', component:TyrerepairComponent},
 { path:'majorrepair', component:MajorrepairComponent},
 { path:'towingservice',component:TowingserviceComponent},
 { path:'keyunlocking',component:KeyunlockingComponent},
 { path:'joblogin', component:LoginComponent},
 { path: 'jobSignUp', component:SiginUpComponent},
 { path: 'serviceProvider', component:ServiceProvidersComponent},
 { path:'testing',component:TestingComponent},
 { path: 'profile',component:ProfileComponent},
 { path:'change-password',component:ChangePasswordComponent},
 { path:'service-provided',component:ServiceProvidedComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
