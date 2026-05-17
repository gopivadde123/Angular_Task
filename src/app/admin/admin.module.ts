import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MyProfileComponent } from './my-profile/my-profile.component';
import { AboutComponent } from './about/about.component';
import { DashboardService } from '../dashboard.service';
import { ProjectsComponent } from './projects/projects.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    DashboardComponent,
    MyProfileComponent,
    AboutComponent,
    ProjectsComponent,
  ],
  // CommonModule - provides common directives,pipes,services in templates
  // CommonModule - this helps use *ngIf,*ngFor, event binding (click) etc...
  // FormsModule is an Angular module that enables template-driven forms, -
  //  - including two-way data binding using [(ngModel)].
  imports: [CommonModule, FormsModule],
  exports: [
    DashboardComponent,
    MyProfileComponent,
    AboutComponent,
    ProjectsComponent,
  ],
  providers: [DashboardService], // "DashboardService" add in child module or can add in root option default one
})
export class AdminModule {}
