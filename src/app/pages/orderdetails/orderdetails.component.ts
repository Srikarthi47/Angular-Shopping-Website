import { Component } from '@angular/core';
import { MenuService } from '../../menu.service';
import { order } from '../../models/order';
import { MatTableModule } from '@angular/material/table';
@Component({
  selector: 'app-orderdetails',
  templateUrl: './orderdetails.component.html',
  styleUrl: './orderdetails.component.css'
})
export class OrderdetailsComponent {

  constructor(private Mservice:MenuService){}

  myDataArray:order[]=[];
  //displayedColumns: any[] = ['customerName', 'customerPhone', 'customerEmail','customerAdress','productName'];
  
  ngOnInit(){
    this.Mservice.getOrders().subscribe(details=>{
      this.myDataArray=details;
      console.log(this.myDataArray);
    })
  }
  
}
