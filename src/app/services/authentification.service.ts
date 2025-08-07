


import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../src/environments/environment';
import { User } from '../models/User';



@Injectable({
  providedIn: 'root'
})
export class AuthentificationService {
 // url = environment.url;

  private userSubject: BehaviorSubject<User>;
  public user: Observable<User>;

  constructor(private http: HttpClient, private router: Router) {
    this.userSubject = new BehaviorSubject<User>(JSON.parse(localStorage.getItem('user')));
    this.user = this.userSubject.asObservable();
  }


  login(l, p): Observable<any> {
    

    const httpOptions = {
      headers: new HttpHeaders({
        'Accept': 'application/json',
        'content-type': 'application/json'
      })
    };
    let body = {
      "Login": l,
      "Password": p
    }


    return this.http.post<any>('http://10.12.0.144:5252/api/AuthentificationConformite/', JSON.stringify(body), httpOptions)
      .pipe(map(user => {
        
        localStorage.setItem('user', JSON.stringify(user));
        this.userSubject.next(user);
        return user;
      }));


  }

  logout() {
    // remove user from local storage and set current user to null
    localStorage.removeItem('user');
    this.userSubject.next(null);
    this.router.navigate(['/connexion']);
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


 
  Tokenapi(): Observable<any> {
    const body = new URLSearchParams();
    body.set('username', 'PLATEFORME_SIRH');
    body.set('password', 'e7@fNUpwD');
    body.set('grant_type', 'password');
    body.set('scope', 'openid 8d083a5a-32f1-42b1-9f5f-0444da5b2889 offline_access');
    body.set('client_id', '8d083a5a-32f1-42b1-9f5f-0444da5b2889');
    body.set('response_type', 'token id_token');
    return this.http.post<any>('https://openbank.stb.com.tn/authentication/token',body.toString(), {
      headers: new HttpHeaders({
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
      }),
      observe: 'response',
      reportProgress: true
    })
    }
  
    Getpointage(date: string,matricule:string,token:string){
  
      return this.http.get<any>('https://openbank.stb.com.tn/api/pointage/pointage?journee='+date+'&matricule='+matricule, {
          
        headers: new HttpHeaders({
            'Accept': 'application/json',
            'content-type': 'application/json',
            'Ocp-Apim-Subscription-Key':'ed62e30afa664fb2833b4410e167aae1',
            'Authorization':'Bearer '+token
          }),
          observe: 'response',
          reportProgress: true
        })
      }
      GetCollaborateur(matricule:string){
  
        return this.http.get<any>('http://10.12.0.144:5252/api/HierarchiePersonnel/'+matricule, {
            
          headers: new HttpHeaders({
              'Accept': 'application/json',
              'content-type': 'application/json',
          
            }),
            observe: 'response',
            reportProgress: true
          })
        }


        GetHist(matricule:string,startDate:string,endDate:string,token:string){
  
          return this.http.get<any>('https://openbank.stb.com.tn/api/pointage/pointage-user?matricule='+matricule+'&start_date='+startDate+'&end_date='+endDate, {
           //return this.http.get<any>('https://openbank.stb.com.tn/api/pointage/pointage-user?matricule=4519L&start_date=22-01-2024&end_date=31-01-2024', {
            headers: new HttpHeaders({
                'Accept': 'application/json',
                'content-type': 'application/json',
                'Ocp-Apim-Subscription-Key':'ed62e30afa664fb2833b4410e167aae1',
                'Authorization':'Bearer '+token
            
              }),
              observe: 'response',
              reportProgress: true
            })
          }
}
