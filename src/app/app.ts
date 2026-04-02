import { Component } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";
@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: 'app.html',
  imports: [RouterOutlet, RouterLink]
})

export class App {

}