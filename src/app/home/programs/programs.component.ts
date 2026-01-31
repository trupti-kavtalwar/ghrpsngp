import { AfterViewInit, Component } from '@angular/core';
import { environment } from 'src/environments/environment';

import Swiper from 'swiper';
import { Pagination, Navigation } from 'swiper/modules';

@Component({
  selector: 'app-programs',
  templateUrl: './programs.component.html',
  styleUrls: ['./programs.component.scss']
})
export class ProgramsComponent implements AfterViewInit {

  imgBase = environment.imageBaseUrl;

  ngAfterViewInit(): void {
    new Swiper('.swiper-our-team', {
      modules: [Pagination, Navigation],
      
      cssMode :true,
      slidesPerView: 4,
      spaceBetween: 20,

      pagination: {
        el: '.swiper-pagination',
        clickable: true
      },

      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      },

      breakpoints: {
        0: { slidesPerView: 1.1 },
        768: { slidesPerView: 2.2 },
        1024: { slidesPerView: 4 }
      }
    });
  }
}
