import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { HlmButton } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [HlmButton],
  host: {
    class: 'block',
  },
  template: `
    <div class="min-h-screen flex items-center justify-center bg-background">
      <div class="mx-auto w-full max-w-md space-y-6 text-center">
        <div class="space-y-2">
          <h1 class="text-6xl font-bold tracking-tight">404</h1>
          <h2 class="text-2xl font-semibold tracking-tight">Page Not Found</h2>
          <p class="text-muted-foreground text-sm">
            Sorry, the page you are looking for doesn't exist or has been moved.
          </p>
        </div>
        <button hlmBtn (click)="goHome()" class="w-full">Go Back Home</button>
      </div>
    </div>
  `,
})
export class NotFoundComponent {
  private router = inject(Router);

  goHome(): void {
    this.router.navigate(['/']);
  }
}
