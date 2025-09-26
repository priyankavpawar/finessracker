import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-home',
  standalone : true ,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  // private userWeight = signal<number>(0);
  // private userHeight = signal<number>(0);

  // // computed BMI (safe: avoid division by zero)
  // bmi = computed(() => {
  //   const h = this.userHeight();
  //   return h > 0 ? this.userWeight() / (h * h) : 0;
  // });

  // // expose getter/setter properties to bind with ngModel
  // get weight() {
  //   return this.userWeight();
  // }
  // set weight(v: number) {
  //   this.userWeight.set(Number(v) || 0);
  // }

  // get height() {
  //   return this.userHeight();
  // }
  // set height(v: number) {
  //   this.userHeight.set(Number(v) || 0);
  // }

  private userWeight = signal<number>(0);
private userHeight = signal<number>(0);

// computed BMI
bmi = computed(() => {
  const h = this.userHeight();
  return h > 0 ? this.userWeight() / (h * h) : 0;
});

// expose public properties for ngModel
get weight() { return this.userWeight(); }
set weight(v: number) { this.userWeight.set(Number(v) || 0); }

get height() { return this.userHeight(); }
set height(v: number) { this.userHeight.set(Number(v) || 0); }


}
