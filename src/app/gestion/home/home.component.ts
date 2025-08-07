import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import {FileUpload} from '../../Models/FileUpload';
import {Categorie} from '../../Models/Categorie';
import {CategorieService} from '../../services/categorie.service';
import { EditorChangeContent, EditorChangeSelection } from 'ngx-quill';
import { AuthentificationService } from 'src/app/services/authentification.service';
import { NgxSpinnerService } from "ngx-spinner";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  pointageForm:FormGroup;
  journee:any;
  login:any;
  token:any;
  public transactions:any
  constructor(private fb:FormBuilder,private catService:CategorieService,private auth:AuthentificationService,private spinner: NgxSpinnerService) {
    
   
  }
  ngOnInit(): void {
  }

  chercher(){
  }


  
}
