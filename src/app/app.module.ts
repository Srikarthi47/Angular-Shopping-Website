import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { HttpClient,HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSidenavModule } from '@angular/material/sidenav';
import {MatCardModule} from '@angular/material/card';
import { _MatInternalFormField } from '@angular/material/core';
import { ReactiveFormsModule } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';


import { RouterLink,RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './pages/header/header.component';
import { LandingViewComponent } from './pages/landing-view/landing-view.component';
import { CardsComponent } from './pages/cards/cards.component';
import { OrderComponent } from './pages/order/order.component';
import { FormsModule } from '@angular/forms';
import { LoginComponent } from './pages/login/login.component';
import { OrderdetailsComponent } from './pages/orderdetails/orderdetails.component';
@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    LandingViewComponent,
    CardsComponent,
    OrderComponent,
    LoginComponent,
    OrderdetailsComponent,

  ],
  imports: [
    BrowserModule,FormsModule,
    AppRoutingModule,MatSlideToggleModule,
    MatSidenavModule,MatCardModule,HttpClientModule,
    _MatInternalFormField,ReactiveFormsModule,
    MatButtonModule,MatInputModule,RouterModule

  ],
  providers: [
    provideClientHydration(),
    provideAnimationsAsync()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
