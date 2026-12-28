import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-interest-form',
  imports: [IconComponent],
  template: `
    @if (submitted()) {
      <div class="rounded-xl border border-accent/30 bg-accent/5 px-5 py-6 text-center">
        <p class="text-sm font-semibold text-foreground">Interest registered.</p>
        <p class="mt-2 text-sm text-muted-foreground">
          We will contact you when the Pioneers Release opens.
        </p>
      </div>
    } @else {
      <form class="mx-auto grid max-w-xl gap-3 text-left" (submit)="submit($event)">
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="block text-xs text-muted-foreground">
            Name
            <input
              class="interest-field mt-1.5"
              name="name"
              autocomplete="name"
              required
              [value]="name()"
              (input)="name.set(readValue($event))"
            />
          </label>
          <label class="block text-xs text-muted-foreground">
            Email
            <input
              class="interest-field mt-1.5"
              type="email"
              name="email"
              autocomplete="email"
              required
              [value]="email()"
              (input)="email.set(readValue($event))"
            />
          </label>
        </div>
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="block text-xs text-muted-foreground">
            I am a
            <select
              class="interest-field mt-1.5"
              name="role"
              [value]="role()"
              (change)="role.set(readValue($event))"
            >
              <option value="developer">Developer</option>
              <option value="architect">Architect</option>
              <option value="business">Business / operations</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label class="block text-xs text-muted-foreground">
            Company Name
            <input
              class="interest-field mt-1.5"
              name="company"
              autocomplete="organization"
              [value]="company()"
              (input)="company.set(readValue($event))"
            />
          </label>
        </div>
        <label class="block text-xs text-muted-foreground">
          How would you like to start using EntangleO for your project?
          <textarea
            class="interest-field mt-1.5 min-h-24"
            name="note"
            [value]="note()"
            (input)="note.set(readValue($event))"
          ></textarea>
        </label>
        <input
          class="interest-honeypot"
          tabindex="-1"
          autocomplete="off"
          aria-hidden="true"
          name="website"
          [value]="website()"
          (input)="website.set(readValue($event))"
        />
        @if (error()) {
          <p class="text-center text-sm text-red-400">{{ error() }}</p>
        }
        <button type="submit" class="primary-cta mt-2 justify-self-center" [disabled]="sending()">
          {{ sending() ? 'Sending…' : 'Register your interest' }}
          <app-icon name="arrow-up-right" [size]="16" />
        </button>
      </form>
    }
  `,
})
export class InterestFormComponent {
  private readonly http = inject(HttpClient);

  readonly name = signal('');
  readonly email = signal('');
  readonly role = signal('developer');
  readonly company = signal('');
  readonly note = signal('');
  readonly website = signal('');
  readonly sending = signal(false);
  readonly submitted = signal(false);
  readonly error = signal('');

  readValue(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement).value;
  }

  submit(event: Event): void {
    event.preventDefault();
    const entry = {
      name: this.name().trim(),
      email: this.email().trim(),
      role: this.role(),
      company: this.company().trim(),
      note: this.note().trim(),
      website: this.website().trim(),
    };

    if (!entry.name || !entry.email || this.sending()) {
      return;
    }

    this.sending.set(true);
    this.error.set('');

    this.http.post<{ ok: boolean }>('/api/register-interest.php', entry).subscribe({
      next: () => {
        this.sending.set(false);
        this.submitted.set(true);
      },
      error: () => {
        this.sending.set(false);
        this.error.set('Could not send your registration. Please try again or email info@entangleo.com.');
      },
    });
  }
}
