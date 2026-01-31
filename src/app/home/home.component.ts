import { Component, AfterViewInit } from '@angular/core';
import { environment } from 'src/environments/environment';

declare var Swiper: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements AfterViewInit {

  imgBase = environment.imageBaseUrl;

  baseUrl: string = 'https://rgicdn.s3.ap-south-1.amazonaws.com/ghrpsn';

  // ===== BANNERS =====
  banners = [
    { image: 'images/home/banner1.webp', video: 'https://rgicdn.s3.ap-south-1.amazonaws.com/landingpage-new/video/ghrpsngp.mp4' },
    { image: 'images/home/banner2.webp', video: 'https://rgicdn.s3.ap-south-1.amazonaws.com/landingpage-new/video/ghrpsngp.mp4' },
    { image: 'images/home/banner3.webp', video: 'https://rgicdn.s3.ap-south-1.amazonaws.com/landingpage-new/video/ghrpsngp.mp4' }
  ];

  // ===== COUNTERS =====
  counters = [
    { img: 'assets/icons/student.png', current: 2500, label: 'Students' },
    { img: 'assets/icons/teacher.png', current: 150, label: 'Teachers' },
    { img: 'assets/icons/award.png', current: 50, label: 'Awards' }
  ];

  // ===== VIDEO MODAL =====
  showModal: boolean = false;
  modalVideoUrl: string = '';

  openModal(video?: string) {
    this.modalVideoUrl = video || this.banners[0].video;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.modalVideoUrl = '';
  }

  // ===== SWIPER INIT =====
  ngAfterViewInit(): void {

    // HOME BANNER
    new Swiper('.swiper-home-slide', {
      loop: true,
      autoplay: { delay: 3000 },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      }
    });

    // TEAM SLIDER
    new Swiper('.swiper-our-team', {
      slidesPerView: 4,
      spaceBetween: 20,
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 4 }
      }
    });

    // NEWS SLIDER
    new Swiper('.swiper-update-news', {
      slidesPerView: 3,
      spaceBetween: 20,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }
    });

  }

}
