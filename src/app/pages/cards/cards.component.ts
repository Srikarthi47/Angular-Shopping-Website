import { Component, OnInit } from '@angular/core';
import { Menu } from '../../models/menu';
import { MenuService } from '../../menu.service';
import { Router } from 'express';

@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.css'
})
export class CardsComponent implements OnInit {

  menus: Menu[]=[];
  displayMenu: Menu[]=[];//copy of array
  searchValue="";
  
constructor(private menuService: MenuService ){
} 
  ngOnInit(): void {
    this.menuService.getAllMenu().subscribe({
      next:(value: Menu[]) =>{
        this.menus =value;
        this.displayMenu=value;
      },
      error:(e) => {
        alert(e);
        console.log(e);
      }
    })
  }
value:string='';
filterMethod(searchValue: string){
  console.log(searchValue+" - value to search");
  this.displayMenu = this.menus.filter((item) => {
    this.searchValue=this.value;
      if(item.category?.includes(searchValue)){
        return item;
      }else{
        return;
      }

    })
}







}
