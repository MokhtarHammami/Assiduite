import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import {FileUpload} from '../../Models/FileUpload';
import {Categorie} from '../../Models/Categorie';
import {CategorieService} from '../../services/categorie.service';
import { EditorChangeContent, EditorChangeSelection } from 'ngx-quill';
import { NgxSpinnerService } from "ngx-spinner";
import { DatePipe } from '@angular/common';
import { AuthentificationService } from 'src/app/services/authentification.service';
@Component({
  selector: 'app-ajout-categorie',
  templateUrl: './ajout-categorie.component.html',
  styleUrls: ['./ajout-categorie.component.css'],
  providers: [DatePipe]
})
export class AjoutCategorieComponent implements OnInit {
   @ViewChild('alert', { static: true }) alert: ElementRef;

   public trace:any=[];
   public transactions:any
     journee:any;
     login:any;
     token:any;
     myDate = new Date();
     Date:any;
     Date1:any;
show:boolean =false;
Collab:any;
stat:any;
Nom:any;
Matricule:any;
min:any;
  constructor(private catService:CategorieService,private auth:AuthentificationService,private spinner: NgxSpinnerService,private datePipe: DatePipe) {
    
    this.Date = this.datePipe.transform(this.myDate, 'dd-MM-yyyy');
    this.Date1 = this.datePipe.transform(this.myDate, 'yyyy-MM-dd');
    //value="2017-06-01"
    console.log(this.Date)
    console.log(this.Date1)

    this.login = localStorage.getItem('login')
    this.min="2024-01-15";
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

getdetails(a,b){
  this.Date1 = this.datePipe.transform(this.myDate, 'yyyy-MM-dd');

  this.journee= (<HTMLInputElement>document.getElementById("dateJour"));
  if (this.journee) {
    this.journee.value = this.Date1;
  }
  // this.journee.value='';
  // (<HTMLInputElement>document.getElementById('dateJour')).innerHTML = this.Date;

  //this.journee=this.Date
  console.log(this.journee)
  this.Matricule = a;
  this.Nom=b;

  this.show=true;
  
  this.getTrace();
}
  
   getTrace(){
    //  (<HTMLInputElement>(document.getElementById("dateJour"))).value=this.Date;
    //  this.myInput.nativeElement.value = this.Date;

    this.spinner.show();
    this.auth.Tokenapi() .subscribe(data => {
  
 
this.token=data.body.access_token;
    this.auth.Getpointage(this.Date,this.Matricule,this.token) .subscribe(data => {

      console.log(data)
      this.transactions=data.body;
      this.spinner.hide();
      //alert(this.transactions[0].sens)
      console.log(this.transactions)
      }, err => {
        console.log('error API')
      });
    });
     }



  ngOnInit(): void {
    this.login = localStorage.getItem('login')
   // this.getTrace()
   this.GetCollab();
  }
  chercher(){
    //this.journee=this.pointageForm.get('dateJour').value;
    this.journee=(<HTMLInputElement>(document.getElementById("dateJour"))).value;
    console.log(this.journee);
    this.spinner.show();
      this.auth.Tokenapi() .subscribe(data => {
       // this.spinner.hide();
  
this.token=data.body.access_token;
   this.login = localStorage.getItem('login')
this.journee= this.journee.split("-")[2]+"-"+this.journee.split("-")[1]+"-"+this.journee.split("-")[0];
this.auth.Getpointage(this.journee,this.Matricule,this.token) .subscribe(data => {

this.transactions=data.body;
this.spinner.hide();
//alert(this.transactions[0].sens)
console.log(this.transactions)
}, err => {
  console.log('error API')
});

      }, err => {
        console.log('error API')
        //this.router.navigate(['/']);
      });
    

    }

  
















 















 

  

  
}
