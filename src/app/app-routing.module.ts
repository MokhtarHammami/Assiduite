import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConnexionComponent } from './connexion/connexion.component';
import { AjoutCategorieComponent } from './gestion/ajout-categorie/ajout-categorie.component';
import { GestionComponent } from './gestion/gestion.component';
import { HomeComponent } from './gestion/home/home.component';
import { HistoriquesComponent } from './gestion/historiques/historiques.component';

const routes: Routes = [
 { path: '', redirectTo: 'connexion', pathMatch: 'full' },


 //{ path: '', redirectTo: 'gestion/Historiques', pathMatch: 'full' },
 

// { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'connexion',  component: ConnexionComponent },
  { path: 'gestion',
    component: GestionComponent,
    children: [
      // { path: '', redirectTo: 'home' },
      { path: 'home', component: HomeComponent },
      // { path: '**', redirectTo: 'home', pathMatch: 'full' },
      { path: 'AjoutRubriques', component: AjoutCategorieComponent },
      { path: 'Historiques', component: HistoriquesComponent }

    ]
  }
];


// const routes: Routes = [

//  { path: '', redirectTo: 'connexion', pathMatch: 'full' },
//   {
//     path: 'connexion',
//     component: ConnexionComponent
//   },

//   {
//     path: 'gestion',
//     component: GestionComponent,
//     children: [
//       // { path: '', redirectTo: 'home' },
//       { path: 'home', component: HomeComponent },
//       // { path: '**', redirectTo: 'home', pathMatch: 'full' },
//       { path: 'AjoutCategorie', component: AjoutCategorieComponent },
//       { path: 'AjoutProduit', component: AjoutProduitComponent },
//       { path: 'AjoutDetailsProduit', component: AjoutDetailsProduitComponent }
//     ]
//   }
  
// ];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      useHash :true
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
