import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ServiceService } from 'src/app/provider/service.service';
import { AssetsService } from '../assets.service';
interface deleteData{
  id: string;
}
@Component({
  selector: 'app-delete-assets',
  templateUrl: './delete-assets.component.html',
  styleUrls: ['./delete-assets.component.scss']
})
export class DeleteAssetsComponent implements OnInit {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  constructor(
    public dialogRef: MatDialogRef<DeleteAssetsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: deleteData,
    private assetsService: AssetsService
  ) { }

  ngOnInit(): void {
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
  deleteYes() {
    this.assetsService.deleteAsset(this.data?.id).subscribe(res=>{
      if(res){
        this.dialogRef.close(this.data?.id)
      }
    })
  }

}
