import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  NbCardComponent,
  NbCardModule,
  NbDatepickerModule,
} from '@nebular/theme';

@Component({
  selector: 'app-datepicker',
  standalone: true,
  imports: [NbDatepickerModule, CommonModule, NbCardModule],
  templateUrl: './datepicker.component.html',
  styleUrl: './datepicker.component.scss',
})
export class DatepickerComponent {}
