import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent {

  registerForm: FormGroup;
  selectedFile!: File;

  constructor(private fb: FormBuilder, private authservice: AuthService, private toastr: ToastrService) {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      profileImage: [null]
    })
  }

  onFileSelect(e: any) {
    const file = e.target.files[0];
    console.log(file, "file")
    this.selectedFile = file;
    this.registerForm.patchValue({
      profileImage: file
    });
  }

  registerUser() {
    if (this.registerForm.valid) {
      const formData = new FormData();
      formData.append('email', this.registerForm.get('email')?.value);
      formData.append('password', this.registerForm.get('password')?.value);
      formData.append('profileImage', this.selectedFile);
      this.authservice.signup(formData).subscribe({
        next: (res) => {
          this.toastr.success('Register Successfully', 'Success');
        },
        error: (err) => {
          this.toastr.error('Something went wrong', 'Error');
        }
      })
    } else {
       this.registerForm.markAllAsTouched();
    }
  }
}
