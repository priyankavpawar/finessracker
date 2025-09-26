import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HomeRoutingModule } from './home-routing-module';
import { Home } from './home/home';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    HomeRoutingModule,FormsModule
  ]
})
export class HomeModule { }
