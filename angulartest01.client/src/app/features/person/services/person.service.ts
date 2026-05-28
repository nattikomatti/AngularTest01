import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../../core/models/api-response.model';
import { PersonListItem, PersonRequest, PersonSaveResult } from '../models/person.model';

@Injectable({ providedIn: 'root' })
export class PersonService {
  private readonly url = 'https://localhost:7116/api/person';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiResponse<PersonListItem[]>> {
    return this.http.get<ApiResponse<PersonListItem[]>>(this.url);
  }

  save(request: PersonRequest): Observable<ApiResponse<PersonSaveResult>> {
    return this.http.post<ApiResponse<PersonSaveResult>>(this.url, request);
  }
}
