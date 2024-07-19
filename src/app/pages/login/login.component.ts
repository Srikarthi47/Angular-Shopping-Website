import { Component } from '@angular/core';
import { MenuService } from '../../menu.service';
import { order } from '../../models/order';
import { Router } from '@angular/router';
import { CheckloginService } from '../../checklogin.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})


export class LoginComponent  {

constructor(private router:Router,private loginservice:CheckloginService){}

ngOnInit(){

}


userName?: string;
userPassword?: string;

  submit(){
    if(this.userName==="user" && this.userPassword==="password"){
      alert("login successfull");
       this.loginservice.login();
       this.router.navigateByUrl("orderdetail");
    }else{
      alert("login failed");
    }
  }


}
