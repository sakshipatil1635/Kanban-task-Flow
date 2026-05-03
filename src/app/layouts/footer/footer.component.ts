import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer', standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './footer.component.html', styleUrl: './footer.component.css'
})
export class FooterComponent {
  socials = [
    { icon: 'code', url: 'https://github.com' },
    { icon: 'work', url: 'https://linkedin.com' },
    { icon: 'message', url: 'https://twitter.com' },
    { icon: 'public', url: '#' },
  ];
}
