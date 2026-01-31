import { Component } from '@angular/core';

@Component({
  selector: 'app-video-section',
  templateUrl: './video-section.component.html',
  styleUrls: ['./video-section.component.scss']
})
export class VideoSectionComponent {
showModal = false;
modalVideoUrl = '';

openModal() {
  this.showModal = true;
}

closeModal() {
  this.showModal = false;
}

}
