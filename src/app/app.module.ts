import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MapOfGhrpsnComponent } from './map-of-ghrpsn/map-of-ghrpsn.component';
import { FaqComponent } from './faq/faq.component';
import { EnquiryFormComponent } from './enquiry-form/enquiry-form.component';
import { OpenHouseComponent } from './open-house/open-house.component';
import { EntranceRequirementsComponent } from './entrance-requirements/entrance-requirements.component';
import { HowToApplyComponent } from './how-to-apply/how-to-apply.component';
import { AdmissionSidetabComponent } from './admission-sidetab/admission-sidetab.component';
import { AdmissionOverviewComponent } from './admission-overview/admission-overview.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { ViewFormComponent } from './view-form/view-form.component';

import { HomeModule } from './home/home.module';


@NgModule({
  declarations: [
    AppComponent,
    MapOfGhrpsnComponent,
    FaqComponent,
    EnquiryFormComponent,
    OpenHouseComponent,
    EntranceRequirementsComponent,
    HowToApplyComponent,
    AdmissionSidetabComponent,
    AdmissionOverviewComponent,
    HeaderComponent,
    FooterComponent,
    ViewFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    HomeModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
