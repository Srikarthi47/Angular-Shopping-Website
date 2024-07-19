import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CheckloginService {

  constructor() { }

  loggedIn: boolean | undefined
  login()
  {
    this.loggedIn=true;
   }
}
