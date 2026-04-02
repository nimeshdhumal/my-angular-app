import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../services/userService';
import { UserInterface } from '../../services/userInterface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css',
})
export class AddUser {

  constructor(private readonly userService: UserService, private readonly router: Router) { } //To inject the UserService into the current component;;;

  name = new FormControl('');
  email = new FormControl('');
  age = new FormControl('');

  addUser() {
    let name = this.name.value;
    let email = this.email.value;
    let age = this.age.value;

    if (name && email && age) {
      let data: UserInterface = {
        name: name,
        age: Number(age),
        email: email
      }

      this.userService.saveUser(data).subscribe((response) => {
        if (response) {
          this.router.navigate(['/']);
        }
      });
    }
  }
}
