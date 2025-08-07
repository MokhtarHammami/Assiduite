import { HttpClient, HttpHeaders, HttpErrorResponse, HttpResponse, HttpEvent } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, map, catchError, retry, timeout } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class CategorieService {

 //url = "http://10.12.0.66:5967/";
  url = "http://10.12.0.66:5968/";
  constructor(private http: HttpClient, private router: Router) { }



  addRubrique(a,b,c,d) {

    let body ={
"libelle":a,
"description":b,
"image":c,
"imageheader":d
    }
    // return this.http.post<any>('http://10.12.0.144:5252//api/addRubrique', JSON.stringify(body), {
      return this.http.post<any>('http://10.12.0.144:5252/api/addRubrique', JSON.stringify(body), {

      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }


  uploadFileConformite(a,b) {

    let body = {
      "ImgStr":a,
      "ImgName":b
    }
    return this.http.post<any>('http://10.12.0.144:5252//api/UploadImageConformite', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  uploadFileConformiteHeader(a,b) {

    let body = {
      "ImgStr":a,
      "ImgName":b
    }
    return this.http.post<any>('http://10.12.0.144:5252/api/UploadImageConformiteHeader', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  getRubriqueConformite(): Observable<any> {
    return this.http.get<any>('http://10.12.0.144:5252/api/Getrubriques', {
  // return this.http.get<any>('http://10.12.0.144:5252//api/Search?libCategorie='+libelle, {
      
    headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json',
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      catchError(this.handleError)
    );
  }

  updateRubriques(a,b,c,d,e) {

    let body = {
      "idRubriqueToUpdate": a,
      "LibelleRubToUpdate":b ,
      "NomImageToUpdate":c,
      "descriptionToUpdate":d,
      "imageheader":e
    }
    return this.http.post<any>('http://10.12.0.144:5252/api/UpdateRubrique', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  deleteRubriques(e) {


    return this.http.post<any>('http://10.12.0.144:5252//api/DeleteRubrique?id='+e, {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': '*',
        'content-type': 'application/json',
        'Access-Control-Allow-Methods':'GET, PUT, POST, DELETE'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
    
  }

  uploadImageSousRubrique(a,b) {

    let body = {
      "ImgStr":a,
      "ImgName":b
    }
    return this.http.post<any>('http://10.12.0.144:5252//api/UploadImageSousRubrique', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }





  uploadImageSousRubriqueMoyenne(a,b) {

    let body = {
      "ImgStr":a,
      "ImgName":b
    }
  return this.http.post<any>('http://10.12.0.144:5252//api/UploadImageSousRubriqueMoyenne', JSON.stringify(body), {
      //return this.http.post<any>('http://localhost:12426/api/UploadImageSousRubriqueMoyenne', JSON.stringify(body), {

      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }





  addSousRub(a,b,c,d,e) {

    let body = {
  "idRubrique" :a,

  "libelle":b,
   "description" :c,
    "icone" :d,
    "imageMoyenne":e

    }
    // return this.http.post<any>(this.url + 'api/addproduct', JSON.stringify(body), {
     // return this.http.post<any>( 'http://10.12.0.144:5252//api/addSousRubrique', JSON.stringify(body), {
       
        return this.http.post<any>( 'http://10.12.0.144:5252//api/addSousRubrique', JSON.stringify(body), {

      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }


getSRfromid(id): Observable<any> {
  return this.http.get<any>('http://10.12.0.144:5252//api/GetSousRubrique?idSousrubrique='+id, {
  // return this.http.get<any>('http://10.12.0.144:5252//api/Search?libCategorie='+libelle, {
    
  headers: new HttpHeaders({
      'Accept': 'application/json',
      'content-type': 'application/json',
    }),
    observe: 'response',
    reportProgress: true
  }).pipe(
    catchError(this.handleError)
  );

}

GetDetail(a,b): Observable<any> {
    
  const httpOptions = {
    headers: new HttpHeaders({
      'Accept': 'application/json',
      'content-type': 'application/json'
      
    })
  };


  let body = {
    "idRubrique": a,
    "idSousRubrique": b,

  }


  return this.http.post('http://10.12.0.144:5252//api/GetDetailSousRubrique', JSON.stringify(body), httpOptions).pipe(
    map(this.extractData),
    catchError(this.handleError));

}

AddDetail(a,b,c,d,e){


  let body = {
    "idSousRubrique" :a,
  
    "type":b,
     "url" :c,
      "titre" :d,
      "description":e
  
      }
      // return this.http.post<any>(this.url + 'api/addproduct', JSON.stringify(body), {
        return this.http.post<any>( 'http://10.12.0.144:5252//api/addDetailSousRubrique', JSON.stringify(body), {
        headers: new HttpHeaders({
          'Accept': 'application/json',
          'content-type': 'application/json'
        }),
        observe: 'response',
        reportProgress: true
      }).pipe(
        retry(1),
        catchError(this.handleError)
      );

}



getSousRubrique(id): Observable<any> {
  return this.http.get<any>('http://10.12.0.144:5252//api/GetSousRubrique?idSousrubrique='+id, {
  // return this.http.get<any>('http://10.12.0.144:5252//api/Search?libCategorie='+libelle, {
    
  headers: new HttpHeaders({
      'Accept': 'application/json',
      'content-type': 'application/json',
    }),
    observe: 'response',
    reportProgress: true
  }).pipe(
    catchError(this.handleError)
  );
}


updateSR(a,b,c,d,e,f){


  let body = {
    "idSR" :a,
  
    "idR":b,
     "libelleSR" :c,
      "description" :d,
      "icone":e,
      "ImgeSR":f
  
      }
      // return this.http.post<any>(this.url + 'api/addproduct', JSON.stringify(body), {
        return this.http.post<any>( 'http://10.12.0.144:5252//api/UpdateSRubrique', JSON.stringify(body), {
        headers: new HttpHeaders({
          'Accept': 'application/json',
          'content-type': 'application/json'
        }),
        observe: 'response',
        reportProgress: true
      }).pipe(
        retry(1),
        catchError(this.handleError)
      );

}


deleteSRubrique(a) {
  
  return this.http.post<any>('http://10.12.0.144:5252//api/DeleteSRubrique?id='+a, {

    headers: new HttpHeaders({
      'Access-Control-Allow-Origin': '*',
      'content-type': 'application/json',
      'Access-Control-Allow-Methods':'GET, PUT, POST, DELETE'
    }),
    observe: 'response',
    reportProgress: true
  }).pipe(
    retry(1),
    catchError(this.handleError)
  );
  
}

GetDetails(a,b): Observable<any> {
    
  const httpOptions = {
    headers: new HttpHeaders({
      'Accept': 'application/json',
      'content-type': 'application/json'
      
    })
  };


  let body = {
    "idRubrique": a,
    "idSousRubrique": b,

  }


  return this.http.post('http://10.12.0.144:5252//api/GetDetailSousRubrique', JSON.stringify(body), httpOptions).pipe(
    map(this.extractData),
    catchError(this.handleError));

}


GetDetailsType(a,b,c): Observable<any> {
    
  const httpOptions = {
    headers: new HttpHeaders({
      'Accept': 'application/json',
      'content-type': 'application/json'
      
    })
  };


  let body = {
    "idRubrique": a,
    "idSousRubrique": b,
    "type":c

  }


  return this.http.post('http://10.12.0.144:5252//api/GetDetailSousRubriqueType', JSON.stringify(body), httpOptions).pipe(
    map(this.extractData),
    catchError(this.handleError));

}


DeleteDetailSR(e){
  
  return this.http.post<any>('http://10.12.0.144:5252//api/DeleteDetailRubrique?id='+e, {
    headers: new HttpHeaders({
      'Access-Control-Allow-Origin': '*',
      'content-type': 'application/json',
      'Access-Control-Allow-Methods':'GET, PUT, POST, DELETE'
    }),
    observe: 'response',
    reportProgress: true
  }).pipe(
    retry(1),
    catchError(this.handleError)
  );

}
getTrace(): Observable<any> {
  return this.http.get<any>('http://10.12.0.144:5252/api/TraceDocs', {
  // return this.http.get<any>('http://10.12.0.144:5252/api/Search?libCategorie='+libelle, {
    
  headers: new HttpHeaders({
      'Accept': 'application/json',
      'content-type': 'application/json',
    }),
    observe: 'response',
    reportProgress: true
  }).pipe(
    catchError(this.handleError)
  );
}



























  uploadFile(a) {

    let body = a
    return this.http.post<any>(this.url + 'api/Upload/user/PostImage', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  addCategorie(a) {

    let body = a
    return this.http.post<any>(this.url + 'api/addcategorie', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }
  addProduit(b) {

    let body = b
    // return this.http.post<any>(this.url + 'api/addproduct', JSON.stringify(body), {
      return this.http.post<any>( this.url +'/api/addproduct', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }
  GetDetailProduct(id): Observable<any> {
    return this.http.get<any>(this.url +'/api/GetDetailProduct?idProduit='+id, {
    // return this.http.get<any>('http://10.12.0.144:5252//api/Search?libCategorie='+libelle, {
      
    headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json',
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      catchError(this.handleError)
    );
  }

  addDetails(d) {

    let body = d
    return this.http.post<any>(this.url + 'api/addDescriptionFonct', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  Rubrique(a) {

    let body = a
    return this.http.post<any>(this.url + 'api/addRubrique', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }


  
  AjoutRubriqueHTML(a) {

    let body = a
    return this.http.post<any>(this.url + 'api/addRubriqueHTML', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }



  AjoutDescriptionHTML(a) {

    let body = a
    return this.http.post<any>(this.url + 'api/addDescriptionHTML', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }


  UploadPdfIntranet(a) {

    let body = a

    
   // return this.http.post<any>('http://10.12.0.66:5968/api/UploadPdfIntranet', JSON.stringify(body), {

     return this.http.post<any>(this.url + 'api/UploadPdfIntranet', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  deleteRubrique(a) {
    let body = {
      "rubrique": a
     
     
    }

    return this.http.post<any>(this.url + 'api/deleteRubrique/', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': '*',
        'content-type': 'application/json',
        'Access-Control-Allow-Methods':'GET, PUT, POST, DELETE'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
    
  }

  


  deleteVideoORPdf(a) {

    let body = a
    return this.http.post<any>(this.url + 'api/deleteVideoorPDF/',JSON.stringify(body), {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': '*',
        'content-type': 'application/json',
        'Access-Control-Allow-Methods':'GET, PUT, POST, DELETE'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
    
  }



  updateRubrique(a) {

    let body = a
    return this.http.post<any>(this.url + 'api/updaterubrique', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  updatevideo(b) {

    let body = b
    return this.http.post<any>(this.url + 'api/updatevideo', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  deleteCategorie(e) {


    return this.http.get<any>(this.url + 'api/deleteCategorie/'+e, {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': '*',
        'content-type': 'application/json',
        'Access-Control-Allow-Methods':'GET, PUT, POST, DELETE'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
    
  }

  updatestatut(a,b) {

    let body = {
      "idcategorie": a,
      "statut":b 
     
    }
    return this.http.post<any>(this.url + 'api/UpdateStatut', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }




  UpdateIcone(a,b) {

    let body = {
     "idproduit": a,
     
      "icone":b,
      
    }
    return this.http.post<any>(this.url + 'api/UpdateIcone', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  UpdateSidemenuprod(a,b) {

    let body = {
     "idproduit": a,
     
      "sidemenu":b,
      
    }
    return this.http.post<any>(this.url + 'api/UpdateSidemenuprod', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }


  updateProduit(a,b) {

    let body = {
      "idproduit": a,
      "LibelleProduit":b

    }
    return this.http.post<any>(this.url + 'api/UpdateProduit', JSON.stringify(body), {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  // updateDescription(a,b,c) {

  //   let body = {
  //     "idcategorie": a,
  //     "descriptionHTML":b,
  //     "LibelleProduit":c
  //   }
  //   return this.http.post<any>(this.url + 'api/updatedescription', JSON.stringify(body), {
  //     headers: new HttpHeaders({
  //       'Accept': 'application/json',
  //       'content-type': 'application/json'
  //     }),
  //     observe: 'response',
  //     reportProgress: true
  //   }).pipe(
  //     retry(1),
  //     catchError(this.handleError)
  //   );
  // }


  deleteProduit(e) {

    
    // return this.http.get<any>(this.url + 'api/deleteProduit/'+e, {
      return this.http.get<any>(this.url +'api/deleteProduit/'+e, {
      headers: new HttpHeaders({
        'Access-Control-Allow-Origin': '*',
        'content-type': 'application/json',
        'Access-Control-Allow-Methods':'GET, PUT, POST, DELETE'
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      retry(1),
      catchError(this.handleError)
    );
    
  }



  getCategories(): Observable<any> {
    return this.http.get<any>(this.url+'/api/GetCategorie', {
    // return this.http.get<any>('http://10.12.0.144:5252//api/Search?libCategorie='+libelle, {
      
    headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json',
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      catchError(this.handleError)
    );
  }

  getRubrique(): Observable<any> {
    return this.http.get<any>(this.url + '/api/GetRubrique', {
    // return this.http.get<any>('http://10.12.0.144:5252//api/Search?libCategorie='+libelle, {
      
    headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json',
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      catchError(this.handleError)
    );
  }

 

  getLibelleProduit(e): Observable<any> {
    return this.http.get<any>(this.url + '/api/search?libCategorie='+e, {
    // return this.http.get<any>('http://10.12.0.144:5252//api/Search?libCategorie='+libelle, {
      
    headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json',
      }),
      observe: 'response',
      reportProgress: true
    }).pipe(
      catchError(this.handleError)
    );
  }
  GetProduitsByIdCategorie(e): Observable<any> {

    return this.http.get<any>(this.url +'api/GetProduitsByIdCategorie/'+e, {
     //  return this.http.get<any>('http://10.12.0.144:5252//api/Search?libCategorie='+libelle, {
        
      headers: new HttpHeaders({
          'Accept': 'application/json',
          'content-type': 'application/json',
        }),
        observe: 'response',
        reportProgress: true
      }).pipe(
        catchError(this.handleError)
      );
    }
      
    

   

  private handleError(error: HttpErrorResponse) {
    let errorMessage = "";
    if (error.error instanceof ErrorEvent) {
      // A client-side or network error occurred. Handle it accordingly.
      errorMessage = 'An error occurred:', error.error.message;
    } else {
      // The backend returned an unsuccessful response code.
      // The response body may contain clues as to what went wrong,
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      // console.error(         `Backend returned code ${error.status}, ` +     `body was: ${error.error}`);
    }

    // localStorage.setItem('error', error.message);
    // return an observable with a user-facing error message
    // return throwError('Something bad happened; please try again later.');
    // console.log(errorMessage);
    return throwError(errorMessage);
  }
  private extractData(res: Response) {
    let body = res;
    return body || {};
  }

}
