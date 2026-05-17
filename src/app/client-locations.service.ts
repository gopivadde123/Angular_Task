import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClientLocation } from './client-location';

@Injectable({
  providedIn: 'root',
})
export class ClientLocationsService {
  urlPrefix: string = 'http://localhost:9020';
  // inject the httpClient service..
  constructor(private httpClient: HttpClient) {}
  // get client locations from db
  getClientLocations(): Observable<ClientLocation[]> {
    return this.httpClient.get<ClientLocation[]>(
      this.urlPrefix + '/api/clients',
      { responseType: 'json' }
    );
  }
}
