import { Component } from '@angular/core';
 

@Component({
  selector: 'app-root',
  template: `<app-tree [tree]="tree" [root]="'a'" [isRoot]="true"></app-tree>`,
})
export class AppComponent {

    tree: { [key: string]: string[] } = {
    "a": ["b", "c"],
    "b": ["d", "e"],
    "c": ["f", "g"],
    "e": ["h", "i"],
    "f": ["j", "k"]
  };
}





