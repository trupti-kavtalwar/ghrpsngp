import { Component } from '@angular/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-five-pillars',
  templateUrl: './five-pillars.component.html',
  styleUrls: ['./five-pillars.component.scss']
})
export class FivePillarsComponent {
imgBase = environment.imageBaseUrl;
}
