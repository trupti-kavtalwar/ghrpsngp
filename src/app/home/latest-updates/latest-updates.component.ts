import { AfterViewInit, Component } from '@angular/core';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

@Component({
  selector: 'app-latest-updates',
  templateUrl: './latest-updates.component.html',
  styleUrls: ['./latest-updates.component.scss']
})
export class LatestUpdatesComponent implements AfterViewInit {

  newsSwiper!: Swiper;

  ngAfterViewInit(): void {

    // INIT AFTER SMALL DELAY
    setTimeout(() => {
      this.initSwiper();
    }, 200);

    // TAB EVENT
    const tabs = document.querySelectorAll('button[data-bs-toggle="tab"]');

    tabs.forEach(tab => {
      tab.addEventListener('shown.bs.tab', () => {
        setTimeout(() => {
          if (this.newsSwiper) {
            this.newsSwiper.update();
          }
        }, 300);
      });
    });
  }

  initSwiper() {
    this.newsSwiper = new Swiper('.swiper-update-news', {
      modules: [Navigation, Pagination, Autoplay],

      slidesPerView: 3,
      spaceBetween: 20,
      loop: true,

      autoplay: {
        delay: 2500,
        disableOnInteraction: false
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
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }
    });
  }
}
