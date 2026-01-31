import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeComponent } from './home.component';   // 🔴 Missing

import { VideoSectionComponent } from './video-section/video-section.component';
import { FivePillarsComponent } from './five-pillars/five-pillars.component';
import { WhatWeDoComponent } from './what-we-do/what-we-do.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { ProgramsComponent } from './programs/programs.component';
import { LatestUpdatesComponent } from './latest-updates/latest-updates.component';
import { TestimonialsComponent } from './testimonials/testimonials.component';
import { BranchesComponent } from './branches/branches.component';

@NgModule({
  declarations: [
    HomeComponent,                 // 🔴 ADD THIS
    VideoSectionComponent,
    FivePillarsComponent,
    WhatWeDoComponent,
    StatisticsComponent,
    ProgramsComponent,
    LatestUpdatesComponent,
    TestimonialsComponent,
    BranchesComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    HomeComponent    
  ]
})
export class HomeModule { }
