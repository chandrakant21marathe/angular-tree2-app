import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tree',
  templateUrl: './tree.component.html',
  styleUrls: ['./tree.component.scss']
})
export class TreeComponent {
@Input() tree: { [key: string]: string[] } = {};
  @Input() root: string = '';
  @Input() isRoot: boolean = false;   

  hasChildren(node: string): boolean {
    return this.tree[node] && this.tree[node].length > 0;
  }
}
