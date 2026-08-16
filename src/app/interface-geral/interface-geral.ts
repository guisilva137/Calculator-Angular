import { Component } from '@angular/core';

@Component({
  selector: 'app-interface-geral',
  imports: [],
  templateUrl: './interface-geral.html',
  styleUrl: './interface-geral.css',
})
export class InterfaceGeral {
  display = '';

  insertToDisplay(value: string): void {
    this.display += value;
  }

  clearDisplay(): void {
    this.display = '';
  }

  backspace(): void {
    this.display = this.display.slice(0, -1);
  }

  calculate(): void {
    try {
      const result = eval(this.display);
      this.display = result.toString();
    } catch (error) {
      this.display = 'Error';
    }
  }
  
}
