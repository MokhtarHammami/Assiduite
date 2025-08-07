import { Component, OnInit } from '@angular/core';
import { AuthentificationService } from '../../app/services/authentification.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from "ngx-spinner";
@Component({
  selector: 'app-connexion',
  templateUrl: './connexion.component.html',
  styleUrls: ['./connexion.component.css']
})



export class ConnexionComponent implements OnInit {

  LoginForm: FormGroup;
  constructor(private fb:FormBuilder,private auth:AuthentificationService,private router:Router,private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    localStorage.clear();
 
   this.createForm();
  }
  createForm() {

    this.LoginForm = this.fb.group({
      login: ['', Validators.required],
      password: ['', Validators.required]
    })
  }

  get f() { return this.LoginForm.controls; }


  Login()
  {
    this.spinner.show();
    this.auth.login(this.f.login.value,this.f.password.value)
    .subscribe(data => {
      this.spinner.hide();
      if (data.statut == "success") {
        localStorage.setItem('login', this.f.login.value);

        console.log(data);
        this.router.navigate(['/gestion/Historiques']); 
      }
      else {
        console.log("Reason Reject " + data.status);
      }
    }, err => {
      console.log('error API')
      this.router.navigate(['/']);
    });
  }
 
}

