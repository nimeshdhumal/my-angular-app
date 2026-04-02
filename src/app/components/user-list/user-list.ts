import { Component, signal, OnInit } from '@angular/core';
import { UserService } from '../../services/userService';
import { UserInterface } from '../../services/userInterface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {

  usersData = signal<UserInterface[] | undefined>(undefined); //To send the API response to the add-user.html page;;;
  constructor(private readonly userService: UserService, private readonly router: Router) { }

  ngOnInit() {
    this.getUsers();
  }

  getUsers() {
    this.userService.getAllUsers().subscribe((data) => {
      this.usersData.set(data);
    });
  }

  deleteUser(id: string | undefined) {
    if (id) {
      this.userService.deleteUser(id).subscribe((response) => {
        if (response) {
          this.getUsers();
        }
      });
    }
  }

  editUser(id: string | undefined) {
    this.router.navigate([`edit/${id}`]);
  }
}
