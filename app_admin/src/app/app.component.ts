import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// imports the Trip listing component so that the main AppComponent is allowed to display it.
import { TripListingComponent } from './trip-listing/trip-listing.component';

@Component({
  selector: 'app-root',
  standalone: true,
  // Features will be available inside app.component.html and it supports Angular routing. 
  // Let's main page display the trip listing. 
  imports: [RouterOutlet, TripListingComponent], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Travlr Getaways';
}
