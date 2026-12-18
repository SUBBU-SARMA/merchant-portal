import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNav } from './side-nav';

@Component({
  selector: 'sh-root',
  imports: [RouterOutlet, SideNav],
  template: `
    <sh-side-nav />
    <main><router-outlet /></main>
  `,
  styles: `
    :host { display: flex; }
    main { flex: 1; padding: 1.5rem 2rem; }
  `,
})
export class App {}