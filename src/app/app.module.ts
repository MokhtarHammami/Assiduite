import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ConnexionComponent } from './connexion/connexion.component';
import { GestionComponent } from './gestion/gestion.component';
import { AjoutCategorieComponent } from './gestion/ajout-categorie/ajout-categorie.component';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NgxSpinnerModule } from "ngx-spinner";
import { ToastrModule } from 'ngx-toastr';
import { QuillModule } from 'ngx-quill';
import { HistoriquesComponent } from './gestion/historiques/historiques.component'



@NgModule({
  declarations: [
    AppComponent,
    ConnexionComponent,
    GestionComponent,
    AjoutCategorieComponent,
    HistoriquesComponent,
   

  ],
  imports: [
    BrowserModule, 
    AppRoutingModule,
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgxSpinnerModule,
    FormsModule,
    ToastrModule.forRoot(),
    QuillModule.forRoot()


  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
