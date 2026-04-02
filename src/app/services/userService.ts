import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserInterface } from './userInterface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  URL = "http://localhost:3000/users";
  constructor(private readonly http: HttpClient) { }

  getAllUsers() {
    return this.http.get<UserInterface[]>(this.URL);
  }

  saveUser(data: UserInterface) {
    return this.http.post<UserInterface>(this.URL, data);
  }

  deleteUser(id: string) {
    return this.http.delete(`${this.URL}/${id}`);
  }

  editUser(data: UserInterface, id: string) {
    return this.http.put(`${this.URL}/${id}`, data);
  }

  getUserById(id: string) {
    return this.http.get<UserInterface>(`${this.URL}/${id}`);
  }
}
