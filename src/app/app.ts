import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InterfaceGeral } from './interface-geral/interface-geral';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InterfaceGeral],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('calculadora');
}
