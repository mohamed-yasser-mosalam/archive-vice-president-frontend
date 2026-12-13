import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { InvestigationService } from "../../../Services/investigation/investigation.service";
import { AuthenticationServiceService } from "../../../Services/Security/authentication-service.service";

@Component({
  selector: 'app-last-investigation-pagination',
  templateUrl: './last-investigation-pagination.component.html',
  styleUrls: ['../investigation-pagination/investigation-pagination.component.css']
})
export class LastInvestigationPaginationComponent implements OnInit {
  pathOfDeleteImage: any;
  id: number;
  page: number;
  pageLength: number;
  showInvestigation: any;
  size: number = 1;
  paths: string[] = [];

  showForm = new FormGroup({
    id: new FormControl(''),
    studentName: new FormControl(''),
    academicYear: new FormControl(''),
    year: new FormControl(''),
    semester: new FormControl(''),
    department: new FormControl(''),
    exam: new FormControl(''),
    investigationKind: new FormControl(''),
    examDate: new FormControl(''),
    investigationName: new FormControl(''),
    investigationResult: new FormControl(''),
    investigationDate: new FormControl(''),
    belongings: new FormControl(''),
    result: new FormControl(''),
    numberOfImages: new FormControl(''),
  });

  constructor(
    private investigationService: InvestigationService,
    private auth: AuthenticationServiceService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.page = +params['page'] || 1;
      this.loadInvestigation();
      this.getCount();
    });
  }

  loadInvestigation(): void {
    this.investigationService.getAllByPagination(this.page).subscribe((investigation: any) => {
      if (!investigation) {
        this.paths = [];
        return;
      }
      this.showInvestigation = investigation;
      this.paths = investigation.paths || [];
      this.id = investigation.id;
      this.pathOfDeleteImage = this.paths;
      this.showForm.patchValue({
        id: investigation.id,
        studentName: investigation.studentName,
        academicYear: investigation.academicYear,
        year: investigation.year,
        semester: investigation.semester,
        department: investigation.department,
        exam: investigation.exam,
        investigationKind: investigation.investigationKind,
        examDate: investigation.examDate,
        investigationName: investigation.investigationName,
        investigationResult: investigation.investigationResult,
        investigationDate: investigation.investigationDate,
        belongings: investigation.belongings,
        result: investigation.result,
        numberOfImages: investigation.numberOfImages
      });
    });
  }

  getCount(): void {
    this.investigationService.getAllCount().subscribe((count: number) => {
      this.pageLength = count;
    });
  }

  change(event: number): void {
    this.page = event;
    this.router.navigate(['/last-investigation-pagination'], { queryParams: { page: this.page } });
    this.loadInvestigation();
  }

  deleteImage(index: number): void {
    this.investigationService.deleteImage(this.pathOfDeleteImage, index).subscribe(() => {
      this.paths.splice(index, 1);
      this.loadInvestigation();
    });
  }

  onAttachmentsUploaded(): void {
    this.loadInvestigation();
  }
}
