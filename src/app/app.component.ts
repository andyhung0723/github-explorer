import { Component, linkedSignal, resource, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
})
export class AppComponent {
  public searchQuery = signal('angular');

  public userResource = resource({
    request: () => ({ query: this.searchQuery() }),
    loader: async ({ request }) => {
      const res = await fetch(`https://api.github.com/users/${request.query}`);
      if (!res.ok) throw new Error('找不到使用者');
      return await res.json();
    },
  });

  public showDetails = linkedSignal({
    source: this.searchQuery,
    computation: () => false,
  });

  public reposResource = resource({
    request: () => ({ query: this.searchQuery() }),
    loader: async ({ request }) => {
      const res = await fetch(
        `https://api.github.com/users/${request.query}/repos?sort=stars`,
      );
      return await res.json();
    },
  });
}
