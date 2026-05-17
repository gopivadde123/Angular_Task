import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdminModule } from './admin/admin.module';
import { provideHttpClient } from '@angular/common/http';
// import { ProjectsComponent } from './admin/projects/projects.component';
// src/app/app.module.ts - imported projects.compoent
// project component can accessiable by app module
// Modules groups set of components, directives and pipes
@NgModule({
  // @NgModule - decorators
  declarations: [AppComponent],
  imports: [BrowserModule, AppRoutingModule, AdminModule],
  // provideHttpClient - it gives service httpClient we are using in projectsService
  providers: [provideHttpClient()], // all components can use
  bootstrap: [AppComponent],
})
export class AppModule {}
