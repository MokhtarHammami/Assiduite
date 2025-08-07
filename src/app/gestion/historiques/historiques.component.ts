import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { AuthentificationService } from 'src/app/services/authentification.service';
import { CategorieService } from 'src/app/services/categorie.service';
import { NgxSpinnerService } from "ngx-spinner";
import { DatePipe } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-historiques',
  templateUrl: './historiques.component.html',
  styleUrls: ['./historiques.component.css'],
  providers: [DatePipe]
})
export class HistoriquesComponent implements OnInit {
  tableData = [
    { heureTravaillee: '08:00', dureeRetardCompensation: '00:15', dureeRetardImpact: '00:05', dureeCompensation: '00:10', dureeHeureSupplementaire: '01:00' },
    { heureTravaillee: '09:00', dureeRetardCompensation: '00:10', dureeRetardImpact: '00:00', dureeCompensation: '00:05', dureeHeureSupplementaire: '00:30' },
    { heureTravaillee: '10:00', dureeRetardCompensation: '00:20', dureeRetardImpact: '00:15', dureeCompensation: '00:05', dureeHeureSupplementaire: '00:45' },
    // Ajoute plus de données selon tes besoins
  ];
  @ViewChild('myInputId') myInput: ElementRef;
  public trace: any = [];
  public transactions: any = []
  journee: any;
  login: any;
  token: any;
  myDate = new Date();
  Date: any;
  Date1: any;
  min: any;
  datediv: boolean = true;
  FormSearch: FormGroup;
  dateFin: any;
  datediv2: boolean = false;
  Datedeb: any;
  HistDiv: boolean = true;
  PlageHist: boolean = false;
  Hist: any;
  List2: any = [];
  List1: any = [];
  ListS1: any = [];
  ListS2: any = [];
  groupedData: any = [];
  arrayhour: any[];
  private inactivityTimer: any;
  constructor(private catService: CategorieService, private auth: AuthentificationService, private spinner: NgxSpinnerService, private datePipe: DatePipe, private fb: FormBuilder) {
    this.Date = this.datePipe.transform(this.myDate, 'dd-MM-yyyy');

    this.Date1 = this.datePipe.transform(this.myDate, 'yyyy-MM-dd');
    this.journee = this.Date1;
    //value="2017-06-01"
    console.log(this.Date)
    console.log(this.Date1)
    this.min = "2024-01-15";
    this.rechercherForm();

    this.auth.Tokenapi().subscribe(data => {
      this.login = localStorage.getItem('login')

      this.token = data.body.access_token;

    }, err => {
      console.log('error API')
    });


  }

  // Fonction pour recharger la page
  reloadPage() {
    location.reload();
  }

  // Fonction pour réinitialiser le minuteur d'inactivité
  resetTimer(minutes: number) {
    clearTimeout(this.inactivityTimer);
    this.inactivityTimer = setTimeout(() => {
      this.reloadPage();
    }, minutes * 60 * 1000);
  }

  // Écouteur d'événement pour détecter l'activité de l'utilisateur
  @HostListener('document:mousemove')
  @HostListener('document:keypress')
  onActivity() {
    this.resetTimer(10); // Réinitialiser le minuteur à 5 minutes
  }

  getTrace() {
    //  (<HTMLInputElement>(document.getElementById("dateJour"))).value=this.Date;
    //  this.myInput.nativeElement.value = this.Date;
    this.ListS1 = [];
    this.ListS2 = [];
    this.transactions = [];
    console.log(this.transactions)
    this.spinner.show();
    this.auth.Tokenapi().subscribe(data => {
      this.login = localStorage.getItem('login')

      this.token = data.body.access_token;
      console.log('+++++++++++', this.login)

      this.auth.Getpointage(this.Date, this.login, this.token).subscribe(data => {

        console.log(data)
        this.transactions = data.body;
        for (var i = 0; i < this.transactions.length; i++) {
          if (this.transactions[i].seance == 'seance1') {
            this.ListS1.push(this.transactions[i])
          }
          if (this.transactions[i].seance == 'seance2') {
            this.ListS2.push(this.transactions[i])
          }
        }
        console.log('.............', this.ListS1)
        console.log('++++++++++++++++', this.ListS2)
        this.spinner.hide();
        //alert(this.transactions[0].sens)
        console.log(this.transactions)
      }, err => {
        console.log('error API')
      });


    });
  }



  ngOnInit(): void {
    this.Date = this.datePipe.transform(this.myDate, 'dd-MM-yyyy');
    this.Date1 = this.datePipe.transform(this.myDate, 'yyyy-MM-dd');
    //value="2017-06-01"
    console.log(this.Date)
    console.log(this.Date1)
    this.login = localStorage.getItem('login')
    console.log('+++++++++++', this.login)
    //if (this.login !="" || this.login != undefined || this.login != null || this.login != '' || this.login != 'undefined'){

    //}
    if (this.login == "" || this.login == undefined || this.login == null || this.login == '' || this.login == 'undefined') {
    }
    else {
      this.getTrace()
    }

  }
  chercher() {
    this.ListS1 = [];
    this.ListS2 = [];
    this.transactions = [];
    //this.journee=this.pointageForm.get('dateJour').value;
    this.journee = (<HTMLInputElement>(document.getElementById("dateJour"))).value;
    console.log(this.journee);
    this.spinner.show();
    this.auth.Tokenapi().subscribe(data => {
      // this.spinner.hide();

      this.token = data.body.access_token;
      this.login = localStorage.getItem('login')
      this.journee = this.journee.split("-")[2] + "-" + this.journee.split("-")[1] + "-" + this.journee.split("-")[0];
      if (this.login == "" || this.login == undefined || this.login == null || this.login == '' || this.login == 'undefined') {
        this.spinner.hide();
      }
      else {

        this.auth.Getpointage(this.journee, this.login, this.token).subscribe(data => {

          this.transactions = data.body;

          for (var i = 0; i < this.transactions.length; i++) {
            if (this.transactions[i].seance == 'seance1') {
              this.ListS1.push(this.transactions[i])
            }
            if (this.transactions[i].seance == 'seance2') {
              this.ListS2.push(this.transactions[i])
            }
          }
          console.log('.............', this.ListS1)
          console.log('++++++++++++++++', this.ListS2)
          this.spinner.hide();
          //alert(this.transactions[0].sens)
          console.log(this.transactions)
          
        }, err => {
          console.log('error API')
        });
      }
    }, err => {
      console.log('error API')
      //this.router.navigate(['/']);
    });


  }
  getRechValue(newValue: any) {
    // this.FormSearch.get("dateDebut")?.reset()
    // this.FormSearch.get("dateFin")?.reset()
    // this.FormSearchOPA.get("InputOPA")?.reset()


    console.log(newValue);

    if (newValue == "date") {
      location.reload();
      this.datediv = true;
      this.datediv2 = false;
      this.HistDiv = true;
      this.PlageHist = false;

    }
    if (newValue == "2dates") {
      this.datediv2 = true;
      this.datediv = false;
      this.HistDiv = false;
      this.PlageHist = true;

    }
  }
  rechercherForm() {
    this.FormSearch = this.fb.group({
      dateDebut: new FormControl('', Validators.required),
      dateFin: new FormControl('', Validators.required)
    })
  }
  searchBetweenDates() {
    // this.journee='';
    this.spinner.show();
    this.Datedeb = this.FormSearch.get('dateDebut')?.value;
    console.log('**********************', this.Datedeb);
    this.Datedeb = this.Datedeb.split("-")[2] + "-" + this.Datedeb.split("-")[1] + "-" + this.Datedeb.split("-")[0].substring(2, 4);

    // this.Datedeb=this.Datedeb?.substring(8,10)+'-'+this.Datedeb?.substring(5,7)+'-'+this.Datedeb?.substring(2,4);
    console.log('....................', this.Datedeb);
    this.dateFin = this.FormSearch.get('dateFin')?.value;
    this.dateFin = this.dateFin.split("-")[2] + "-" + this.dateFin.split("-")[1] + "-" + this.dateFin.split("-")[0].substring(2, 4);

    ///this.dateFin=this.dateFin?.substring(8,10)+'-'+this.dateFin?.substring(5,7)+'-'+this.dateFin?.substring(2,4);
    console.log(this.dateFin);
    if (this.login == "" || this.login == undefined || this.login == null || this.login == '' || this.login == 'undefined') {
      this.spinner.hide();
    }
    else {
      this.getHistbetweenTwoDates();
    }
  }
  getHistbetweenTwoDates() {
    this.groupedData = [];
    this.Hist = [];
    this.List1 = [];
    this.List2 = [];
    this.auth.GetHist(this.login, this.Datedeb, this.dateFin, this.token).subscribe(data => {

      this.Hist = data.body;
       console.log(this.Hist)
      console.log("+++++++++++++++++++")

      let sortedHist = this.sortByDate(this.Hist)
      console.log(sortedHist)
      console.log("+++++++++++++++++++")
      this.groupedData = this.groupBy(sortedHist, 'journee');
      console.log(this.groupedData)

      console.log("+++++++++++++++++++")
      //   this.groupedData = this.groupBy(this.Hist, 'journee');
      // this.groupedData.forEach(item => {
      //   item.values.sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());
      // });

      // //this.groupedData.sort(this.compareDates);
      // //this.sortData();

      // console.log(this.groupedData)

      // let sortedArray: any;
      // this.groupedData.forEach(element => {

      //   sortedArray = this.sortByTime(element.values);
      // });
      // console.log("+++++++++++++++++++")

      // console.log(sortedArray)

      this.spinner.hide();
      // console.log(this.List1)
      // console.log(this.List2)
      // //   for(var i=0;i<this.groupedData.length;i++){
      // //     this.arrayhour.push(this.groupedData[i].values.time.split(",")[0]);
      // // }  
      // // console.log("arrayhour: "+this.arrayhour);    
      // //alert(this.transactions[0].sens)
      // //console.log(this.Hist)
    }, err => {
      console.log('error API')
    });

  }

  sortByDate(objects: any): any {
    return objects.sort((a, b) => {
        // Check if 'time' attribute is defined for both objects
        if (!a.time || !b.time) {
            return 0; // Return 0 to maintain the order
        }

        // Extract the date parts from the time strings
        const dateA = this.extractDate(a.time);
        const dateB = this.extractDate(b.time);

        // Compare the Date objects
        return dateA.getTime() - dateB.getTime();
    });
}

// Function to extract Date from the time string
extractDate(timeString: string): Date {
    const parts = timeString.split(' ')[0].split('/'); // Split by '/' to get day, month, and year
    const year = parseInt(parts[2], 10) + 2000; // Assuming it's in YY format, add 2000 to get full year
    const month = parseInt(parts[1], 10) - 1; // Subtract 1 from month since months are 0-indexed in Date objects
    const day = parseInt(parts[0], 10);
    const time = timeString.split(' ')[1]; // Extract the time part

    // Extract hours, minutes, and seconds from the time part
    const [hours, minutes, seconds] = time.split(':').map(part => parseInt(part, 10));

    // Return the constructed Date object
    return new Date(year, month, day, hours, minutes, seconds);
}



  // sortByTime(objects: any): any {
  //   return objects.sort((a, b) => {
  //     // Extract the date and time parts from the time strings
  //     // const dateA = new Date(a.time.slice(0, 8) + a.time.slice(9, 17));
  //     // const dateB = new Date(b.time.slice(0, 8) + b.time.slice(9, 17));
  //     // // Compare the Date objects
  //     // return dateA.getTime() - dateB.getTime();
  //     ///////////////////////////////
  //     console.log("-------")

  //     return objects.sort((a, b) => {


  //       // Check if 'time' attribute is defined for both objects
  //       if (!a.time || !b.time) {
  //         return 0; // Return 0 to maintain the order
  //       }
  //       // Extract the date and time parts from the time strings
  //       const timeA = a.time.split(' ')[1].slice(0, -9); // Extracts time part without milliseconds

  //       const timeB = b.time.split(' ')[1].slice(0, -9); // Extracts time part without milliseconds
  //       console.log(timeA)
  //       console.log(timeB)
  //       console.log("-------")
  //       // Compare the time parts
  //       return timeA.localeCompare(timeB);
  //     });
  //   });
  // }
  // sortData() {
  //   this.groupedData.forEach(item => {
  //     console.log('Before sorting:', item.values.map(val => val.time));

  //     item.values.sort((a, b) => {
  //       const timeA = new Date(a.time).getTime();
  //       const timeB = new Date(b.time).getTime();
  //       return timeA - timeB;
  //     });

  //     console.log('After sorting:', item.values.map(val => val.time));
  //   });
  // }

  // compareDates(a: Date, b: Date): number {
  //   return a.getTime() - b.getTime();
  // }

  groupBy(collection: any[], property: string) {
    const groupedCollection: any[] = [];

    collection.forEach((item) => {
      const key = item[property];
      const existingItem = groupedCollection.find((group) => group.key === key);

      if (existingItem) {
        existingItem.values.push(item);
      } else {
        groupedCollection.push({ key, values: [item] });
      }
    });
    return groupedCollection;

  }
}
