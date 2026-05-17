import { Component, OnInit } from '@angular/core';
import { ProjectsService } from '../../projects.service';
import { Project } from '../../project';
import { ClientLocation } from '../../client-location';
import { ClientLocationsService } from '../../client-locations.service';

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements OnInit {
  // projects - same name have to give in ngFor
  projects: Project[] = [];
  // an array of clientLocations type
  clientLocations: ClientLocation[] = [];
  showLoading: boolean = true; // this for annimation while loading
  newProject: Project = new Project();
  editProject: Project = new Project();
  deleteProject: Project = new Project();
  deleteIndex: any = null;
  searchBy: string = 'ProjectName';
  searchText: string = '';

  editIndex: any = null;
  // to fetch data from clientLocation table inject below
  constructor(
    private projectsService: ProjectsService,
    private clientLocationsService: ClientLocationsService
  ) {}
  ngOnInit() {
    // Calling AJAX Calls from sserver
    // subscribe to the observable
    this.projectsService.getAllProjects().subscribe((response: Project[]) => {
      this.projects = response;
      // this false stops the annimation after response..

      this.showLoading = false;
    });
    // need to fetch the data from the clientLocation table to bind in drop-down list
    // subscribe to the observable
    this.clientLocationsService.getClientLocations().subscribe((response) => {
      // clientLocations refers client-location if property miss-match from backend res angular not throw error
      // better align properties with backed-response...
      this.clientLocations = response;
    });
  }
  onSaveClick() {
    console.log('this.newProject', this.newProject);
    // Add Project to Grid
    this.newProject = new Project({
      project_name: this.newProject.project_name,
      domain_name: this.newProject.domain_name,
      total_resources: this.newProject.total_resources,
      clientLocationId: this.newProject.clientLocationId,
      clientLocationName: this.newProject.clientLocationName,
    });
    // Create a new object excluding projecproject_nametID
    // const { projectID, ...postDataWithoutID } = this.newProject;
    // delete postDataWithoutID.projectID;
    this.projectsService
      .insertProject(this.newProject)
      .subscribe((response) => {
        console.log('response', response);
        // Add Project to Grid
        // Here we creating new obj because in javascript-
        //- objects are stored by refrence if we change response will affect projects also
        // So we are using new
        var p: Project = new Project();
        // this.projects.push(new Project(response.project_name, response.domain_name, response.total_resources));
        p.projectID = response.projectID;
        p.project_name = response.project_name;
        p.domain_name = response.domain_name;
        p.total_resources = response.total_resources;
        p.clientLocationId = response.clientLocationId;
        p.clientLocationName = response.clientLocationName;
        this.projects.push(p);
        // To clear the values in the popup assign null to that
        this.newProject.project_name = null;
        this.newProject.domain_name = null;
        this.newProject.total_resources = null;
        this.newProject.clientLocationId = null;
        this.newProject.clientLocationName = null;
      });
  }
  onEditClick(event: any, index: number) {
    // this.editProject.projectID = this.projects[index]? this.projects[index].projectID:null;
    this.editProject.projectID = this.projects[index].projectID;
    this.editProject.project_name = this.projects[index].project_name;
    this.editProject.domain_name = this.projects[index].domain_name;
    this.editProject.total_resources = this.projects[index].total_resources;
    this.editProject.clientLocationId = this.projects[index].clientLocationId;
    this.editProject.clientLocationName =
      this.projects[index].clientLocationName;
    this.editIndex = index;
  }
  onUpdateClick() {
    this.projectsService
      .updateProject(this.editProject)
      .subscribe((response: Project) => {
        var p: Project = new Project();
        p.project_name = response.project_name;
        p.domain_name = response.domain_name;
        p.total_resources = response.total_resources;
        p.clientLocationId = response.clientLocationId;
        p.clientLocationName = response.clientLocationName;
        this.projects[this.editIndex] = p;

        this.editProject.project_name = null;
        this.editProject.domain_name = null;
        this.editProject.total_resources = null;
        this.editProject.clientLocationId = null;
        this.editProject.clientLocationName = null;
      });
  }
  onDeleteClick(event: any, index: number) {
    this.deleteIndex = index;
    this.deleteProject.projectID = this.projects[index].projectID;
    this.deleteProject.project_name = this.projects[index].project_name;
    this.deleteProject.domain_name = this.projects[index].domain_name;
    this.deleteProject.total_resources = this.projects[index].total_resources;
    // as displaying projectName and projectId only no need of adding of new property in onDeleteClick method..
  }
  onDeleteConfirmClick() {
    // By subscribing to Observable<Project[]>, the UI gets refreshed only when the API responds.
    this.projectsService.deleteProject(this.deleteProject).subscribe(
      (response: Project[]) => {
        this.projects.splice(this.deleteIndex, 1);
        // By this it will transfer backend to the UI array
        this.projects = response;
        // This clears in input field after deletion
        this.deleteProject.projectID = null;
        this.deleteProject.project_name = null;
        this.deleteProject.domain_name = null;
        this.deleteProject.total_resources = null;
      },
      (error) => {
        console.log(error);
      }
    );
  }
  onSearchClick() {
    // here this method returns observable object
    this.projectsService
      .SearchProjects(this.searchBy, this.searchText)
      .subscribe(
        (response: Project[]) => {
          this.projects = response;
        },
        (error) => {
          console.log(error);
        }
      );
  }
}
