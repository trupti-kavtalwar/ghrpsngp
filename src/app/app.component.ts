import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { environment } from 'src/environments/environment';

import {
  Router,
  NavigationEnd,
  ActivatedRoute,
  NavigationCancel,
  NavigationError,
  NavigationStart
} from '@angular/router';
import { filter, map, mergeMap } from 'rxjs/operators';
import { CanonicalServiceService } from './canonical-service.service';
import * as AOS from 'aos';
import gsap from 'gsap';

declare var $: any;   // 👉 important for jQuery

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

  imgBase = environment.imageBaseUrl;
  title = 'ghrpsngp';
  loading: boolean = false;

  constructor(
    private titleService: Title,
    private meta: Meta,
    private router: Router,
    private canonicalservice: CanonicalServiceService,
    private activatedRoute: ActivatedRoute
  ) {

    // Loader animation
    this.router.events.subscribe(event => {

      if (event instanceof NavigationStart) {
        this.loading = true;

        gsap.killTweensOf("*");

        setTimeout(() => {
          const tl = gsap.timeline({
            defaults: { ease: "power3.out" }
          });

          tl.to("#loadCon", {
            scale: 1,
            opacity: 1,
            display: "flex",
            duration: 0.6
          })
          .to("#inner1", {
            scale: 1,
            duration: 0.5
          }, "-=0.4")
          .to("#inner2", {
            opacity: 1,
            duration: 0.4
          }, "-=0.3")
          .to("#loaderLogo", {
            scale: 0.8,
            duration: 0.8,
            ease: "power4.out"
          }, "-=0.5");

        }, 80);
      }

      if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        gsap.to("#pageLoader", {
          opacity: 0,
          duration: 0.9,
          ease: "power2.inOut",
          onComplete: () => {
            this.loading = false;
          }
        });
      }

    });
  }

  ngOnInit(): void {

    // Preloader
    $(window).on('load', () => {
      $('#status').fadeOut();
      $('#preloader').delay(350).fadeOut('slow');
      $('body').delay(350).css({ 'overflow': 'visible' });
    });

    // AOS
    AOS.init({
      once: true,
      duration: 800
    });

    // Fancybox Gallery
    $(document).ready(() => {
      $(".gallery a").attr("data-fancybox", "mygallery");
      $(".gallery a").each(function (this: HTMLElement) {
        const alt = $(this).find("img").attr("alt");
        $(this).attr("data-caption", alt);
        $(this).attr("title", alt);
      });
      ($(".gallery a") as any).fancybox();
    });

    // Meta tags update
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => this.activatedRoute),
      map(route => {
        while (route.firstChild) route = route.firstChild;
        return route;
      }),
      filter(route => route.outlet === 'primary'),
      mergeMap(route => route.data)
    )
    .subscribe(data => {
      this.updateDescription(data['description'], data['keywords'], data['title']);
    });

    // Canonical
    this.canonicalservice.createCanonicalLink();

    // Scroll top
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => window.scrollTo(0, 0));
  }

  updateDescription(desc: string, keywords: string, title: string): void {
    this.titleService.setTitle(title);
    this.meta.updateTag({ name: 'description', content: desc });
    this.meta.updateTag({ name: 'keywords', content: keywords });
  }

}
