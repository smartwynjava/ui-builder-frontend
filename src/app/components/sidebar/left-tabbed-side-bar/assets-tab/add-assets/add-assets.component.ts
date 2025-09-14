import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-add-assets',
  templateUrl: './add-assets.component.html',
  styleUrls: ['./add-assets.component.scss']
})
export class AddAssetsComponent implements OnInit {
  @Output() getNewAssets = new EventEmitter();
  files: File[] = [];
  constructor() { }

  ngOnInit(): void {
  }
  /**
   * on file drop handler
   */
  onFileDropped($event) {
    this.files = [];
    this.prepareFilesList($event);
  }
  /**
   * handle file from browsing
   */
  fileBrowseHandler(files) {
    this.files = [];
    this.prepareFilesList(files);
  }
  /**
   * Convert Files list to normal array list
   * @param files (Files List)
   */
  prepareFilesList(files: Array<File>) {
    for (const item of files) {
      this.files.push(item);
    }
    this.getNewAssets.emit(this.files);
  }
}
