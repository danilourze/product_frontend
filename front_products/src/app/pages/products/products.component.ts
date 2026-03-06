import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../Core/services/product.service';
import { AuthService } from '../../Core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone:true,
  imports:[CommonModule,FormsModule],
  templateUrl:'./products.component.html'
})
export class ProductsComponent{

  products:any[]=[]

  name=""
  brand=""
  price=0

  editId:number|undefined

  constructor(
    private productService:ProductService,
    private auth:AuthService,
    private router:Router
  ){}

  ngOnInit(){
    this.load()
  }

  load(){
    this.productService.list()
      .subscribe((res:any)=>{

        this.products=res

      })
  }

  save(){

    const data={
      name:this.name,
      brand:this.brand,
      price:this.price
    }

    if(this.editId){

      this.productService.update(this.editId,data)
        .subscribe(()=>this.load())

    }else{
      this.productService.create(data)
        .subscribe(()=>{

          setTimeout(()=>{
            this.load()
          }, 1000)

  })

    }

    this.clear()

  }

  edit(product:any){

    this.editId=product.id
    this.name=product.name
    this.brand=product.brand
    this.price=product.price

  }

  delete(id:number){

    this.productService.delete(id)
      .subscribe(()=>this.load())

  }

  logout(){

    this.auth.logout()
    this.router.navigate(['/login'])

  }

  clear(){

    this.editId=undefined
    this.name=""
    this.brand=""
    this.price=0

  }

}