import { CanActivateFn,Router,ActivatedRouteSnapshot,RouterStateSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { CheckloginService } from './checklogin.service';

export const authGuard: CanActivateFn = (route:ActivatedRouteSnapshot, state:RouterStateSnapshot) => {
   
  let loginservice =inject(CheckloginService);

  if(loginservice.loggedIn){
    return true;
  }else{
    return false;
  }

};
