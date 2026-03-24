import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TableService {

  private baseURL = 'https://jsonplaceholder.typicode.com/posts';
  private http = inject(HttpClient);

  getData(){
    return this.http.get(this.baseURL);
  }
  
}
