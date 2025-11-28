import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PlanService {

  apiUri = '/api/plan';   // ← CORREGIDO

  constructor(private http: HttpClient) {}

  getAllPlans(token: any): Observable<any> {
    return this.http.get(this.apiUri, {
      headers: {
        'Content-Type': 'application/json',
        accessToken: `${token}`
      }
    });
  }

  newPlan(token: any, data: any): Observable<any> {
    return this.http.post<any>(
      this.apiUri,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
          accessToken: `${token}`
        }
      }
    );
  }

  updatePlan(token: any, id: any, data: any): Observable<any> {
    return this.http.put<any>(
      this.apiUri + '/' + id,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
          accessToken: `${token}`
        }
      }
    );
  }

  getOnePlan(token: any, id: any): Observable<any> {
    return this.http.get<any>(
      this.apiUri + '/' + id,
      {
        headers: {
          'Content-Type': 'application/json',
          accessToken: `${token}`
        }
      }
    );
  }

  deletePlan(token: any, id: any): Observable<any> {
    return this.http.delete<any>(
      this.apiUri + '/' + id,
      {
        headers: {
          'Content-Type': 'application/json',
          accessToken: `${token}`
        }
      }
    );
  }
}
