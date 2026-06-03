import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root',
})
export class Auth {
    private apiUrl =
    'http://localhost:8080/auth/login';

  constructor(private http: HttpClient) {}

login(request: any) {

 
    return this.http.post(this.apiUrl, request);
  }
}
