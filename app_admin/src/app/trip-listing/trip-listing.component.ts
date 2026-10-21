// Has Angular tools, Component defines it, and OnInit will run the code once component 
// first initializes it. 
import { Component, OnInit } from '@angular/core'; 
// Give standalone component access to common Angular features (HMTL can use the JSON pipe).
import { CommonModule } from '@angular/common';
// Imports the reusable Trip Card component so Trip Listing can display it.
import { TripCardComponent } from '../trip-card/trip-card.component';

import { TripDataService } from '../services/trip-data.service';
import { AuthenticationService } from '../services/authentication.service';
import { Trip } from '../models/trip';

import { Router } from '@angular/router';

@Component({
  selector: 'app-trip-listing',  // HTML selector used when we want to display this component.
  standalone: true,
  imports: [CommonModule, TripCardComponent],                   // other Angular features/components that the component needs (CommonModule). 
  templateUrl: './trip-listing.component.html',  // connects this TypeScript file to its HTML template.
  styleUrl: './trip-listing.component.css',       // connects this component to its CSS stylesheet.
  providers: [TripDataService] 
})

// Input OnInit which tells Angular that this class uses OnInit lifecycle. 
export class TripListingComponent implements OnInit {

  // Here stores the trip records (from trips.ts)
  trips!: Trip[];
  message: string = '';

  // When a component object is created, the constructor will run (receive services).
  constructor(
    private tripDataService: TripDataService, 
    private router: Router,
    private authenticationService: AuthenticationService
  ) {
    console.log('trip-listing constructor');
  } 
  
  // Will go to the Add Trip page when the Add Trip button is clicked. 
  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  private getStuff(): void {
    this.tripDataService.getTrips()
    .subscribe({
      next: (value: any) => {
        this.trips = value;
        if(value.length > 0)
        {
          this.message = 'There are ' + value.length + ' trips available.';
        }
        else {
          this.message = 'There were no trips retireved from the database';
        }
        console.log(this.message);
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      }
    });
  }

  // Will run when Angular initializes this component.
  ngOnInit(): void {
    console.log('ngOnInit');
    this.getStuff();
  }

  public isLoggedIn() {
  return this.authenticationService.isLoggedIn();
  }

}
