import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'sh-placeholder-page',
  template: `
    <h1>{{ title }}</h1>
    <p>Coming soon.</p>
  `,
})
export class PlaceholderPage {
  protected readonly title = inject(ActivatedRoute).snapshot.data['title'];
}