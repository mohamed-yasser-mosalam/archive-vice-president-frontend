import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { ImportServiceService } from "../../../Services/ImportsServices/import-service.service";
import { AuthenticationServiceService } from "../../../Services/Security/authentication-service.service";

@Component({
  selector: 'app-import-pagination',
  templateUrl: './import-pagination.component.html',
  styleUrls: ['./import-pagination.component.css']
})
export class ImportPaginationComponent implements OnInit {
  pathOfDeleteImage: any;
  id: any;
  no: number;
  page: number;
  pageLength: any;
  showImports: any;
  size: number = 1;
  paths: string[];
  isHasResponse: boolean;
  isHasSpecial: boolean;
  showImport = new FormGroup({
    createdBy: new FormControl(''),
    numberOfAttachments: new FormControl(''),
    numberOfImages: new FormControl(''),
    sender: new FormControl(''),
    incomeDate: new FormControl(''),
    no: new FormControl(''),
    incomingLetterDate: new FormControl(''),
    incomingLetterNumber: new FormControl(''),
    summary: new FormControl(' '),
    recipientDate: new FormControl(''),
    responseDate: new FormControl(''),
    responseSide: new FormControl(''),
    responseNumber: new FormControl(''),
    recipientName: new FormControl(''),
    num: new FormControl(''),
    expectResponseDate: new FormControl('')
  });

  constructor(
    private importService: ImportServiceService,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private auth: AuthenticationServiceService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.page = +params['page'] || 1;
      this.getImportCount();
      this.showImportFile();
      this.form();
    });
  }



  form() {
    this.importService.getImportPagination(this.page).subscribe((result) => {
      this.showImport.patchValue({
        createdBy: result['createdBy'],
        numberOfAttachments: result['numberOfAttachments'],
        numberOfImages: result['numberOfImages'],
        sender: result['sender'],
        incomeDate: result['incomeDate'],
        no: result['no'],
        incomingLetterDate: result['incomingLetterDate'],
        incomingLetterNumber: result['incomingLetterNumber'],
        summary: result['summary'],
        recipientDate: result['recipientDate'],
        responseDate: result['responseDate'],
        responseSide: result['responseSide'],
        responseNumber: result['responseNumber'],
        recipientName: result['recipientName'],
        num: result['num'],
        expectResponseDate: result['expectResponseDate']
      });
    });
  }

  showImportFile() {
    this.importService.getImportPagination(this.page).subscribe((getImport: any) => {
      this.showImports = getImport;
      this.paths = this.showImports.paths;
      this.pathOfDeleteImage = this.showImports.paths;
      this.id = this.showImports.id;
      this.isHasResponse = this.showImports.hasResponse;
      this.isHasSpecial = this.showImports.hasSpecial;
      this.no = this.showImports.no;
    });
  }

  getImportCount() {
    this.importService.getImportNumber().subscribe((numberOfImportFiles: any) => {
      this.pageLength = numberOfImportFiles;
    });
  }

  change(event: number) {
    this.page = event;
    this.router.navigate(['/import-pagination'], { queryParams: { page: this.page } });
    this.showImportFile();
    this.form();
  }

  deleteImage(index: number): void {
    this.importService.deleteImage(this.pathOfDeleteImage, index).subscribe(() => {
      this.paths.splice(index, 1);
      setTimeout(() => {
        window.location.reload();
      }, 50);
    });
  }

  onAttachmentsUploaded(): void {
    this.showImportFile();
    this.form();
  }
}
