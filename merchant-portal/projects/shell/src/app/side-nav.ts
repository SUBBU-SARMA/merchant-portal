import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_ITEMS } from './nav-items';

@Component({
  selector: 'sh-side-nav',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="logo">LOGO</div>
    <nav aria-label="Main">
      @for (item of items; track item.path) {
        <a [routerLink]="['/', item.path]" routerLinkActive="active">{{ item.label }}</a>
      }
    </nav>
    <div class="merchant">Merchant name</div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; width: 14rem; min-height: 100vh;
            padding: 1rem; border-right: 2px solid #111; box-sizing: border-box; }
    .logo { border: 1px dashed #666; text-align: center; padding: 1rem;
            font-weight: 700; letter-spacing: 0.1em; margin-bottom: 2rem; }
    nav { display: flex; flex-direction: column; flex: 1; }
    a { padding: 0.6rem 0.75rem; color: inherit; text-decoration: none; }
    a.active { background: #e8e8e8; font-weight: 700; border-left: 3px solid #111; }
    .merchant { border: 1px dashed #666; padding: 0.5rem; }
  `,
})
export class SideNav {
  protected readonly items = NAV_ITEMS;
}