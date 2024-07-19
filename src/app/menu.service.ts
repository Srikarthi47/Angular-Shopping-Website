import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Menu } from './models/menu';
import { order } from './models/order';



@Injectable({
  providedIn: 'root'
})
export class MenuService {

  menu_url: string ="http://localhost:3000/menu"
  order_url:string="http://localhost:3000/orders";
  loggedIn: boolean=false;

  constructor(private http: HttpClient) { }

  getAllMenu():Observable<Menu[]>{
    return this.http.get<Menu[]>(this.menu_url); 
  }

  saveMenu(menu: Menu): Observable<Menu>{
    return this.http.post<Menu>(this.menu_url,menu)
  }

  getOneProduct(productId:any):Observable<Menu>{
    return this.http.get<Menu>(this.menu_url+'/'+productId)
  }

  getOrders():Observable<order[]>{
    return this.http.get<order[]>(this.order_url);
  }
  postOrder(order:any){
   return this.http.post<order[]>(this.order_url,order) 
  }
  
}
