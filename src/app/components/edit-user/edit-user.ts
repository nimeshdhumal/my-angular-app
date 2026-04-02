import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/userService';

@Component({
  selector: 'app-edit-user',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-user.html',
  styleUrls: ['./edit-user.css'],
})
export class EditUser implements OnInit {
  name = new FormControl('');
  email = new FormControl('');
  age = new FormControl('');

  constructor(private readonly activeRouter: ActivatedRoute,
    private readonly userService: UserService,
    private readonly router: Router) { }

  /* This is a life cycle hook of angular, ngOnInit is used to initialize data or call API */
  ngOnInit() {
    let id = this.activeRouter.snapshot.paramMap.get('id');
    if (id) {
      this.userService.getUserById(id).subscribe((data) => {
        this.name.setValue(data.name);
        this.age.setValue(data.age.toString());
        this.email.setValue(data.email);
      });
    }
  }

  /* Update service call. */
  editUser() {
    let name = this.name.value;
    let age = this.age.value;
    let email = this.email.value;
    let id = this.activeRouter.snapshot.paramMap.get('id');

    if (name && age && email && id) {
      let data = {
        name: name,
        age: Number(age),
        email: email
      }

      this.userService.editUser(data, id).subscribe((data) => {
        this.router.navigate(['/']);
      });
    }
  }
}
