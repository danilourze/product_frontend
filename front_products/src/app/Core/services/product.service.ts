import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn:'root' })
export class ProductService{

  api="http://localhost:5000/v1"

  constructor(private http:HttpClient){}

  getHeaders(){

    const token = localStorage.getItem("token")

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    }

  }

  list(){
    return this.http.get(`${this.api}/products`, this.getHeaders())
  }

  create(data:any){
    return this.http.post(`${this.api}/products`, data, this.getHeaders())
  }

  update(id:number,data:any){
    return this.http.put(`${this.api}/products/${id}`, data, this.getHeaders())
  }

  delete(id:number){
    return this.http.delete(`${this.api}/products/${id}`, this.getHeaders())
  }

}