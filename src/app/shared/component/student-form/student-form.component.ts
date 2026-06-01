import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Istudent } from '../../model/Istudent';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

  @Input() editObj!: Istudent;
  @ViewChild('stdForm') stdForm!: NgForm;
  @Output() emitNewObj: EventEmitter<Istudent> = new EventEmitter<Istudent>();
  @Output() emitUpdatedObj: EventEmitter<Istudent> = new EventEmitter<Istudent>();

  isInEditMode: boolean = false;

  constructor() {}
  ngOnChanges(changes: SimpleChanges): void {
    if(!!changes['editObj'].currentValue){
      this.stdForm.form.patchValue(this.editObj);
      this.isInEditMode = true;
    }
  }

  ngOnInit(): void {}

  onAddStudent() {
    if (this.stdForm.valid) {
      let NEW_OBJ: Istudent = {
        ...this.stdForm.value,
        stdId: Date.now(),
      };
      this.emitNewObj.emit(NEW_OBJ);
      this.stdForm.reset();
    }
  }

  onUpdate(){
    if (this.stdForm.valid) {
      let UPDATED_OBJ: Istudent = {
        ...this.stdForm.value,
        stdId: this.editObj.stdId,
      };
      this.emitUpdatedObj.emit(UPDATED_OBJ);
      this.stdForm.reset();
      this.isInEditMode = false
    }
  }
}
