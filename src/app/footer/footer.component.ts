import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

declare let $: any;

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {

  registerForm!: FormGroup;
  submitted = false;
  currentyear: number = new Date().getFullYear();
  baseUrl: string = "https://rgicdn.s3.ap-south-1.amazonaws.com/ghrvnag";

  constructor(
    public fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      college_name: ['ghrpsn'],
      student_name: ['', Validators.required],
      dob: ['', Validators.required],
      parent_name: ['', Validators.required],
      parent_email: ['', [Validators.required, Validators.email]],
      parent_phone_number: ['', [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]],
      select_grade: ['', Validators.required],
      city: ['', Validators.required],
      area: ['', Validators.required],
      reason_for_enquiry: ['', Validators.required],
      about_us: ['', Validators.required],
      additional_applicant: ['', Validators.required],
      current_school: ['', Validators.required],
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  submitForm() {
    this.submitted = true;

    if (this.registerForm.invalid) {
      return;
    }

    const formData = new FormData();
    Object.keys(this.registerForm.value).forEach(key => {
      formData.append(key, this.registerForm.value[key]);
    });

    this.http.post('https://ghrpsn.raisoni.net/api/admission.php', formData)
      .subscribe(
        (response: any) => {
          console.log(response);

          $('#exampleModal').modal('hide');
          $('.modal-backdrop').remove();

          this.router.navigateByUrl('/thank-you');
          this.registerForm.reset();   // ✅ fixed
          this.submitted = false;
        },
        (error: any) => {
          console.log(error);
        }
      );
  }
}
