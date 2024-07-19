import { Component, OnInit } from '@angular/core';
import { Menu } from '../../models/menu';
import { MenuService } from '../../menu.service';
import { ParamMap, Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder,FormGroup,PatternValidator,Validators } from '@angular/forms';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent implements OnInit{
  routs: any;
  
  constructor(private Mservice:MenuService,private activeRout:ActivatedRoute,
    private fomBuilder:FormBuilder,private router:Router){}

  product:Menu={};
  productId:any;


  ngOnInit(): void {
    this.activeRout.paramMap.subscribe((params:ParamMap)=>{
      this.productId=params.get('id');
      this.Mservice.getOneProduct(this.productId).subscribe(data=>{
        this.product=data;
        this.setProductTitle(data.title)
      })
    }) 
  }


  customerDetails:FormGroup=this.fomBuilder.group({
    customerName:['',[Validators.required,Validators.minLength(3),Validators.pattern("^[A-Za-zz, ]+$")]],
    customerPhone:['',[Validators.maxLength(10),Validators.pattern(/^[7-9]\d{9}$/)]],
    customerEmail:['',[Validators.required,Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
    customerAddress:[''],
    productName:['']
  })

  get customerName(){return this.customerDetails.get('customerName')}
  get customerPhone(){return this.customerDetails.get('customerPhone')}
  get customerEmail(){return this.customerDetails.get('customerEmail')}
  get customerAddress(){return this.customerDetails.get('customerAddress')}

  

  private setProductTitle(title:any) {
    this.customerDetails.get('productName')?.setValue(title);
  }



  orderDetails(order:any){
    this.Mservice.postOrder(order.value).subscribe({
      next: data => {
        console.log(data);
        alert('Order Placed successfully');
        this.onReset();

      },
      error: err => {
        console.log(err);
      }
    })
  }
  

  onReset(){
  
  this.customerDetails.reset();
  this.router.navigateByUrl("home");
  }


}
