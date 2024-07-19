
export class order {
    
    id?:string;
    customerName?:string;
    customerPhone?:string;
    customerEmail?: string;
    customerAddress?: string;
    productName?:string;

    constructor(Id:string, CustomerName:any, CustomerPhone:any, CustomerEmail:any, CustomerAddress:any,productName:any){
        this.id =Id;
        this.customerName = CustomerName;
        this.customerPhone = CustomerPhone;
        this.customerEmail = CustomerEmail;
        this.customerAddress = CustomerAddress;
        this.productName =productName;
    }
}