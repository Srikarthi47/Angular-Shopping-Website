import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeaderComponent } from './pages/header/header.component';
import { OrderComponent } from './pages/order/order.component';
import { LandingViewComponent } from './pages/landing-view/landing-view.component';
import { LoginComponent } from './pages/login/login.component';
import { CardsComponent } from './pages/cards/cards.component';
import { authGuard } from './auth.guard';
import { OrderdetailsComponent } from './pages/orderdetails/orderdetails.component';
const routes: Routes = [
  { path: 'home', component: LandingViewComponent },
  { path: 'order/:id', component: OrderComponent },
  { path: 'login', component: LoginComponent },
  {
    path: 'orderdetail', component: OrderdetailsComponent,
    canActivate: [authGuard]
  },
  { path: '', redirectTo: '/home', pathMatch: 'prefix' },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})


export class AppRoutingModule {


}
