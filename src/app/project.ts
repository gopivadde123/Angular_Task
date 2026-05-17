// This model class
// All the properties should be same as baskend response properties
export class Project {
  'projectID': any;
  'project_name': any; // using any because updated typescript do not accept null for string
  'domain_name': any; // / using any because updated typescript do not accept null for string
  'total_resources': any;
  'clientLocationId': any;
  'clientLocationName': any;
  constructor(init?: Partial<Project>) {
    // this.projectID = 0;
    // this.project_name = null;
    // this.domain_name = null;
    // this.total_resources = 0;
    Object.assign(this, init); // This made optional all properties
  }
}
