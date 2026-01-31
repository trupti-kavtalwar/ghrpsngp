import { AfterViewInit, Component } from '@angular/core';
import Swiper from 'swiper';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    new Swiper('.testimonialSwiper', {
      modules: [Pagination, Navigation, Autoplay], // ← here

      slidesPerView: 1,
      spaceBetween: 50,
      loop: true,

      autoplay: {
        delay: 3000, // 3 sec
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },

      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      },

      pagination: {
        el: '.swiper-pagination',
        clickable: true
      },

      breakpoints: {
        0: { slidesPerView: 1.1 },
        768: { slidesPerView: 2.2 },
        1024: { slidesPerView: 1 }
      }
    });
  }
}
