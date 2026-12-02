import { Component, inject } from '@angular/core';
import { TbaService } from '../../services/tba.service';

@Component({
  selector: 'app-midias',
  standalone: true,
  templateUrl: './midias.html',
})
export class Midias {
  private tbaService = inject(TbaService);
  midiasLista = this.tbaService.midias;
}
