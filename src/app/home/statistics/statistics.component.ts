import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.scss']
})
export class StatisticsComponent implements AfterViewInit{
  
counters = [
  { label: 'Students', current: 500 },
  { label: 'Awards', current: 120 }
];
@ViewChild('counterSection', { static: true }) counterSection!: ElementRef;

  stats = [
    { label: 'Years of Innovation & Success', value: 41, suffix: '+', display: 0 },
    { label: 'Educational Institutes', value: 19, suffix: '', display: 0 },
    { label: 'Distinguished Universities', value: 4, suffix: '', display: 0 },
    { label: 'Raisonians', value: 150000, suffix: '+', display: 100000 }
  ];

  duration = 2000;
  animated = false;

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !this.animated) {
          this.animated = true;
          this.startCounters();
          observer.disconnect(); // run once
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(this.counterSection.nativeElement);
  }

  startCounters() {
    this.stats.forEach(stat => {
      this.animateValue(stat, 0, stat.value, this.duration);
    });
  }

  animateValue(stat: any, start: number, end: number, duration: number) {
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // smooth easing
      const eased = 1 - Math.pow(1 - progress, 3);

      stat.display = Math.floor(start + (end - start) * eased);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        stat.display = end;
      }
    };

    requestAnimationFrame(animate);
  }

}
