import {Component, OnInit} from '@angular/core';
import {FileHits} from "../../../Services/search/global-search.service";
import {Showallimport} from "../../../Models/showAllImports/showallimport";
import {ImportServiceService} from "../../../Services/ImportsServices/import-service.service";


@Component({
  selector: 'app-import-files',
  templateUrl: './import-files.component.html',
  styleUrls: ['./import-files.component.css']
})
export class ImportFilesComponent implements OnInit{
  showAllImport: Showallimport[]=[]
  searchText:string
  fileHits: FileHits = new Map();

  constructor(private importService:ImportServiceService) {
  }
  ngOnInit(): void {
    this.getAllImports();

  }
  getAllImports() {
    return this.importService.getAllImports().subscribe((getAllImport:any)=>{
      this.showAllImport=getAllImport;
    })
  }
  onsearchTextEntered(searchValue){
    this.searchText=searchValue
  }

}
