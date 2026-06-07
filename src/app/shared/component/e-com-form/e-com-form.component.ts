import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-e-com-form',
  templateUrl: './e-com-form.component.html',
  styleUrls: ['./e-com-form.component.scss']
})
export class EComFormComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }


   onSubmit(form: NgForm) {

    if (form.valid) {

      console.log(form.value);

      alert('The Review Submitted Successfully 😊');

      form.reset();
    }
  }

}
