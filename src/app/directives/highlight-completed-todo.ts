import { Directive } from '@angular/core';
import { UpperCasePipe } from '@angular/common';

@Directive({
  selector: '[appHighlightCompletedTodo,UpperCasePipe]'
})
export class HighlightCompletedTodo {

  constructor() { }

}
