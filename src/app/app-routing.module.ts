import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { MapOfGhrpsnComponent } from './map-of-ghrpsn/map-of-ghrpsn.component';
import { FaqComponent } from './faq/faq.component';
import { EnquiryFormComponent } from './enquiry-form/enquiry-form.component';
import { OpenHouseComponent } from './open-house/open-house.component';
import { EntranceRequirementsComponent } from './entrance-requirements/entrance-requirements.component';
import { HowToApplyComponent } from './how-to-apply/how-to-apply.component';
import { AdmissionSidetabComponent } from './admission-sidetab/admission-sidetab.component';
import { AdmissionOverviewComponent } from './admission-overview/admission-overview.component';
import { ViewFormComponent } from './view-form/view-form.component';

const routes: Routes = [
  {
    path: '', component: HomeComponent,
    data: {
      keywords: 'G H Raisoni Public School, Nagpur',
      description: 'G H Raisoni Public School is the best School in Nagpur. Its offers a holistic education with modern facilities for your child. Visit-Now!',
      title: 'Best School in Nagpur | G H Raisoni Public School, Nagpur'
    }
  },
  {path: 'admission-overview', component: AdmissionOverviewComponent,
  data: {
    keywords: 'Admission Overview || G H Raisoni Public School, Nagpur',
    description: 'Admission Overview ',
    title: 'Admission Overview'
  }
  },

  {path: 'admission-sidetab', component: AdmissionSidetabComponent,
  data: {
    keywords: 'Admission Sidetab || G H Raisoni Public School, Nagpur',
    description: 'Admission Sidetab ',
    title: 'Admission Sidetab'
  }
  },

  {path: 'how-to-apply', component: HowToApplyComponent,
  data: {
    keywords: 'How To Apply || G H Raisoni Public School, Nagpur',
    description: 'How To Apply ',
    title: 'How To Apply'
  }
  },

  {path: 'entrance-requirements', component: EntranceRequirementsComponent,
  data: {
    keywords: 'Entrance Requirements || G H Raisoni Public School, Nagpur',
    description: 'Entrance Requirements ',
    title: 'Entrance Requirements'
  }
  },

  {path: 'open-house', component: OpenHouseComponent,
  data: {
    keywords: ' Open House   || G H Raisoni Public School, Nagpur',
    description: ' Open House   ',
    title: ' Open House  '
  }
  },
  {path: 'enquiry-form', component:EnquiryFormComponent,
  data: {
    keywords: ' Enquiry Form || G H Raisoni Public School, Nagpur',
    description: ' Enquiry Form ',
    title: ' Enquiry Form'
  }
  },
  {path: 'faq', component:FaqComponent,
  data: {
    keywords: 'FAQ || G H Raisoni Public School, Nagpur',
    description: 'FAQ ',
    title: 'FAQ'
  }
  },
  {path: 'map-of-ghrpsn', component:MapOfGhrpsnComponent,
  data: {
    keywords: 'Map Of Ghrpsn || G H Raisoni Public School, Nagpur',
    description: 'Map Of Ghrpsn ',
    title: 'Map Of Ghrpsn'
  }
  },

  {path: 'view-form', component: ViewFormComponent ,
  data: {
    keywords: 'G H Raisoni Public School, Nagpur',
    description: 'G H Raisoni Public School, Nagpur',
    title: 'G H Raisoni Public School, Nagpur'
  }
  },

  { path: '**', redirectTo: '/404' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
