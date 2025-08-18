import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SigninComponent } from './signin/signin'; 
import { TableComponent } from './table/table';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, SigninComponent, TableComponent ], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App { }
