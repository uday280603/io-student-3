import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istudent } from '../../model/Istudent';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
 @Input() getAllStudent!: Istudent[];
  @Output() emitEditObj: EventEmitter<Istudent> = new EventEmitter<Istudent>();
  @Output() emitRemoveId: EventEmitter<number> = new EventEmitter<number>();

  constructor(private _matDialog: MatDialog) {}

  ngOnInit(): void {}

  oneditStudent(ediObj: Istudent) {
    this.emitEditObj.emit(ediObj);
  }

  onRemove(rId: number) {
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you sure to remove the student with id ${rId}...?`;
    let _matRef = this._matDialog.open(GetConfirmComponent, config);
    _matRef.afterClosed().subscribe((getConfirm) => {
      if (getConfirm) {
        this.emitRemoveId.emit(rId);
      }
    });
  }

  trackByFun(index : number , item : Istudent){
    return item.stdId;
  }

}
