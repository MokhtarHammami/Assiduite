import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from "ngx-spinner";
import * as $ from 'jquery';
import { AuthentificationService } from '../services/authentification.service';
import { CategorieService } from '../services/categorie.service';
@Component({
  selector: 'app-gestion',
  templateUrl: './gestion.component.html',
  styleUrls: ['./gestion.component.css']
})
export class GestionComponent implements OnInit {
Collab:any;
login:any;
stat:any;
  constructor(private catService:CategorieService,private auth:AuthentificationService,private spinner: NgxSpinnerService) { 

    this.login = localStorage.getItem('login')
  }

  
   ngOnInit() {
                //Toggle Click Function
    $("#menu-toggle").click(function(e) {
      e.preventDefault();
      $("#wrapper").toggleClass("toggled");
    });


    this.login = localStorage.getItem('login')
     this.GetCollab();

  }

GetCollab(){
  this.auth.GetCollaborateur (this.login) .subscribe(data => {
    this.spinner.show();
   
   
    this.Collab=data.body;
    this.stat=this.Collab[0].Status;
    console.log(this.stat)
    this.spinner.hide();
    //alert(this.transactions[0].sens)
    console.log(this.Collab)
    }, err => {
      console.log('error API')
    });
}
  logout()
  {
    this.auth.logout();
  }
}
