import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideGithub, lucideLoaderCircle } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, HlmButton, NgIcon, HlmIcon, HlmInput, HlmLabel, RouterLink],
  host: {
    class: 'block',
  },
  providers: [provideIcons({ lucideGithub, lucideLoaderCircle })],
  template: `
    <div class="mx-auto w-full justify-center space-y-6 sm:w-[350px]">
      <div class="space-y-2 text-center">
        <h1 class="text-2xl font-semibold tracking-tight">Welcome Back</h1>
        <p class="text-muted-foreground text-sm">
          Enter your credentials to sign in to your account
        </p>
      </div>
      <div class="grid gap-6">
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <div class="grid gap-4">
            <div class="grid gap-2">
              <label hlmLabel for="email">Email</label>
              <input
                hlmInput
                id="email"
                type="email"
                formControlName="email"
                placeholder="name@example.com"
                autocomplete="email"
                [class.border-destructive]="isFieldInvalid('email')"
              />
              @if (isFieldInvalid('email')) {
                <p class="text-destructive text-sm">
                  @if (loginForm.get('email')?.errors?.['required']) {
                    Email is required
                  }
                  @if (loginForm.get('email')?.errors?.['email']) {
                    Please enter a valid email address
                  }
                </p>
              }
            </div>
            <div class="grid gap-2">
              <div class="flex items-center">
                <label hlmLabel for="password">Password</label>
                <a class="ml-auto inline-block text-sm underline" href="#">
                  Forgot your password?
                </a>
              </div>
              <input
                hlmInput
                id="password"
                type="password"
                formControlName="password"
                placeholder="Enter your password"
                autocomplete="current-password"
                [class.border-destructive]="isFieldInvalid('password')"
              />
              @if (isFieldInvalid('password')) {
                <p class="text-destructive text-sm">
                  @if (loginForm.get('password')?.errors?.['required']) {
                    Password is required
                  }
                  @if (loginForm.get('password')?.errors?.['minlength']) {
                    Password must be at least 6 characters
                  }
                </p>
              }
            </div>
          </div>
          <button
            hlmBtn
            [disabled]="loginForm.invalid || isLoading()"
            class="mt-4 w-full"
            type="submit"
          >
            @if (isLoading()) {
              <ng-icon hlm name="lucideLoaderCircle" size="sm" class="mr-2 animate-spin" />
            }
            Sign In
          </button>
        </form>
        <div class="relative">
          <div class="absolute inset-0 flex items-center">
            <span class="w-full border-t"></span>
          </div>
          <div class="relative flex justify-center text-xs uppercase">
            <span class="bg-background text-muted-foreground px-2">Or continue with</span>
          </div>
        </div>
        <button hlmBtn variant="outline" [disabled]="isLoading()">
          @if (isLoading()) {
            <ng-icon hlm name="lucideLoaderCircle" size="sm" class="mr-2 animate-spin" />
          } @else {
            <ng-icon hlm class="mr-2" size="sm" name="lucideGithub" />
          }
          GitHub
        </button>
      </div>
      <p class="text-muted-foreground text-center text-sm">
        Don't have an account?
        <a
          class="hover:text-primary cursor-pointer underline underline-offset-4"
          [routerLink]="['/auth/register']"
        >
          Sign up
        </a>
      </p>
    </div>
  `,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  public isLoading = signal(false);
  loginForm: FormGroup;

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  async onSubmit(): Promise<void> {
    if (this.loginForm.valid) {
      this.isLoading.set(true);

      try {
        // Simulate login API call
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // On successful login, navigate to dashboard
        this.router.navigate(['/dashboard']);
      } catch (error) {
        console.error('Login failed:', error);
        // Handle login error
      } finally {
        this.isLoading.set(false);
      }
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.loginForm.controls).forEach((key) => {
        this.loginForm.get(key)?.markAsTouched();
      });
    }
  }
}
