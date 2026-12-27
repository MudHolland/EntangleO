import { Component, signal } from '@angular/core';
import { IconComponent } from './icon.component';

const STORAGE_KEY = 'entangleo-pioneers-interest';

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
            Work email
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
          What would you like to execute or investigate?
          <textarea
            class="interest-field mt-1.5 min-h-24"
            name="note"
            [value]="note()"
            (input)="note.set(readValue($event))"
          ></textarea>
        </label>
        <button type="submit" class="primary-cta mt-2 justify-self-center">
          Register your interest
          <app-icon name="arrow-up-right" [size]="16" />
        </button>
      </form>
    }
  `,
})
export class InterestFormComponent {
  readonly name = signal('');
  readonly email = signal('');
  readonly role = signal('developer');
  readonly note = signal('');
  readonly submitted = signal(this.alreadyRegistered());

  readValue(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement).value;
  }

  submit(event: Event): void {
    event.preventDefault();
    const entry = {
      name: this.name().trim(),
      email: this.email().trim(),
      role: this.role(),
      note: this.note().trim(),
      submittedAt: new Date().toISOString(),
    };

    if (!entry.name || !entry.email) {
      return;
    }

    const existing = this.readEntries();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, entry]));
    this.submitted.set(true);
  }

  private alreadyRegistered(): boolean {
    return this.readEntries().length > 0;
  }

  private readEntries(): unknown[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as unknown[]) : [];
    } catch {
      return [];
    }
  }
}
