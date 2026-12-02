import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TbaService } from '../../services/tba.service';

@Component({
  selector: 'app-menu-lore',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './menu-lore.html',
})
export class HomeLore {
  private tbaService = inject(TbaService);
  loreLista = this.tbaService.lore;
}
