import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-dependency-details',
  templateUrl: './dependency-details.component.html',
  styleUrls: ['./dependency-details.component.scss']
})
export class DependencyDetailsComponent implements OnInit {
  @Input() selectedComponent;
  @Input() pageList;
  constructor() { }

  ngOnInit(): void {
    caches;
  }
  removeDependency() {
      for (let i = 0; i < this.pageList?.length; i++) {
        if (this.pageList[i].hasDependency?.length > 0) {
          this.removeDuplicates(this.pageList[i].hasDependency);
        }
      }
  }
  removeDuplicates(names: string[]): void {
    const uniqueNames = new Set<string>();
    let i = 0;
    while (i < names.length) {
      const name = names[i];
      if (uniqueNames.has(name)) {
        names.splice(i, 1);
      } else {
        uniqueNames.add(name);
        i++;
      }
    }
  }
}
