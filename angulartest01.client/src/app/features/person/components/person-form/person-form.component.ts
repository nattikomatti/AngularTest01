import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PersonService } from '../../services/person.service';
import { OCCUPATIONS } from '../../constants/occupation.constant';
import { CustomValidators } from '../../../../shared/validators/custom-validators';

@Component({
  selector: 'app-person-form',
  templateUrl: './person-form.component.html',
  styleUrl: './person-form.component.scss',
  standalone: false,
})
export class PersonFormComponent {
  @ViewChild('fileInputEl') fileInputEl!: ElementRef<HTMLInputElement>;

  form: FormGroup;
  occupations = OCCUPATIONS;
  profileFileName = '';
  errorMessage: string | null = null;

  constructor(private fb: FormBuilder, private personService: PersonService, private router: Router) {
    this.form = this.fb.group({
      firstName:  ['', Validators.required],
      lastName:   ['', Validators.required],
      email:      ['', [Validators.required, Validators.email]],
      phone:      ['', [Validators.required, CustomValidators.phone]],
      profile:    [null, Validators.required],
      birthDay:   ['', Validators.required],
      occupation: ['', Validators.required],
      sex:        ['Male', Validators.required],
    });
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.profileFileName = file.name;
    const reader = new FileReader();
    reader.onload = () => {
      this.form.patchValue({ profile: reader.result as string });
      this.form.get('profile')?.markAsTouched();
    };
    reader.readAsDataURL(file);
  }

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage = null;
    this.personService.save(this.form.value).subscribe({
      next: () => this.router.navigate(['/person']),
      error: (err) => {
        this.errorMessage = `Error: ${err.status} ${err.statusText}`;
      },
    });
  }

  onBack(): void {
    this.router.navigate(['/person']);
  }

  onClear(): void {
    this.form.reset({ sex: 'Male' });
    this.profileFileName = '';
    if (this.fileInputEl?.nativeElement) {
      this.fileInputEl.nativeElement.value = '';
    }
  }

  isInvalid(field: string): boolean {
    const ctrl = this.form.get(field);
    return !!(ctrl?.invalid && ctrl?.touched);
  }
}
