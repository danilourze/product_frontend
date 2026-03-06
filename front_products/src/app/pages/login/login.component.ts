import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../Core/services/auth.service';

@Component({
  standalone:true,
  imports:[FormsModule],
  templateUrl:'./login.component.html'
})
export class LoginComponent{

  username=""
  password=""

  constructor(private auth:AuthService, private router:Router){}

  login(){

    const data={
      username:this.username,
      password:this.password
    }

    this.auth.login(data).subscribe((res:any)=>{

      this.auth.saveToken(res.token)

      this.router.navigate(['/products'])

    })

  }

}