import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../model/Istudent';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  editObj !: Istudent;
 studentArr : Istudent[] = [
  {
    stdId: 101,
    fname: "priti",
    lname: "kedare",
    contact: 7875990589,
    email: "priti@gmail.com"
  }]

  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {

  }
  getNewStudent(newObj : Istudent){
    this.studentArr.unshift(newObj)
    this._snackbar.openSnackBar(`Student with id ${newObj.stdId} is Added Successfully...!`)

  }
  getEditObj(editObj : Istudent){
    this.editObj = editObj;

  }
  getUpdatedObj(updatedObj : Istudent){
    let  GET_INDEX = this.studentArr.findIndex(s => s.stdId=== updatedObj.stdId);
    this.studentArr[GET_INDEX] = updatedObj;
     this._snackbar.openSnackBar(`Student with id ${updatedObj.stdId} is updated Successfully...!`)

  }
  getRemoveStd(rId : number){
    let GETINDEX  = this.studentArr.findIndex(s => s.stdId === rId);
    this.studentArr.splice(GETINDEX,1);
     this._snackbar.openSnackBar(`Student with id ${rId} is removed Successfully...!`)

  }

}
