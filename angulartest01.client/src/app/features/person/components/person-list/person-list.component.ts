import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PersonListItem } from '../../models/person.model';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-person-list',
  templateUrl: './person-list.component.html',
  styleUrl: './person-list.component.scss',
  standalone: false,
})
export class PersonListComponent implements OnInit {
  readonly persons = signal<PersonListItem[]>([]);
  readonly loadError = signal('');

  constructor(private personService: PersonService, private router: Router) {}

  ngOnInit(): void {
    this.personService.getAll().subscribe({
      next: (res) => this.persons.set(res?.data ?? []),
      error: (err) =>
        this.loadError.set(`Error: ${err?.message ?? err?.status ?? 'Unknown'}`),
    });
  }

  onAdd(): void {
    this.router.navigate(['/person/add']);
  }
}
