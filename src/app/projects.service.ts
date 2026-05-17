import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project } from './project';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  urlPrefix: string = 'http://localhost:9020';
  // 'httpClient' reference type
  // adding private becomes property of the current working service class
  // can access to all the methods
  constructor(private httpClient: HttpClient) {}
  //  Observable<Project[]> ready to return array of projects recivied from server as res
  // Project[] - make sure backend-data should be same as in model
  // Project - this model class which we created
  // Here each service component will call
  getAllProjects(): Observable<Project[]> {
    return this.httpClient.get<Project[]>(this.urlPrefix + '/api/project').pipe(
      // data parameter represents the actual res recieved from server that is Project[]
      map((data: Project[]) => {
        // we can put code for cal or automatic convertions
        for (var j = 0; j < data.length; j++) {
          // here overriding the data coming from backed to display
          // data[j].total_resources = data[j].total_resources * 2;
        }
        // this given back to component as response
        return data;
      })
    );
  }
  insertProject(newProject: Project): Observable<Project> {
    return this.httpClient.post<Project>(
      this.urlPrefix + '/api/project',
      newProject
    );
  }
  // Observable<Project> - component recives directly response
  // after compnent recives changes the component.html accordingly
  // service provides data to the observable
  updateProject(existingProject: Project): Observable<Project> {
    return this.httpClient.put<Project>(
      this.urlPrefix + '/api/project' + '/' + existingProject.projectID,
      existingProject,
      { responseType: 'json' }
    );
  }
  // Delete the project
  // getting res as array after deletion
  // Observable<Project> - project is return type
  // this.httpClient.delete<Project>- project is return type
  // Here Observables  notifies the component when the data is ready.
  deleteProject(deleteProject: Project): Observable<Project[]> {
    return this.httpClient.delete<Project[]>(
      this.urlPrefix + '/api/project' + '/' + deleteProject.projectID
    );
  }
  // Search projects
  SearchProjects(searchBy: string, searchText: string): Observable<Project[]> {
    return this.httpClient.get<Project[]>(
      this.urlPrefix +
        '/api/project' +
        '/search?' +
        searchBy +
        '=' +
        searchText,
      { responseType: 'json' }
    );
  }
}
