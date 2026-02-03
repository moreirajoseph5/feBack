import { Component } from '@angular/core';

@Component({
  selector: 'app-branding',
  template: `
    <div class="branding" style="text-align: center;">
      <a href="/">
        <img
          src="./assets/images/logos/dark-logo.svg"
          class="align-middle m-2"
          alt="logo"  style="width: 50%;"
        />
      </a>
    </div>
  `,
})
export class BrandingComponent {
  constructor() {}
}
