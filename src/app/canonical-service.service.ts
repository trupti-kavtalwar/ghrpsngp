import { Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CanonicalServiceService {

  constructor(@Inject(DOCUMENT) private dom: Document) {}

  createCanonicalLink() {
    let link: HTMLLinkElement =
      this.dom.querySelector("link[rel='canonical']") || this.dom.createElement('link');

    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', this.dom.URL);
    this.dom.head.appendChild(link);
  }
}
