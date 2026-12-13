import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {FileHits} from "../../../Services/search/global-search.service";
import {ActivatedRoute} from "@angular/router";
import {Showallexport} from "../../../Models/showAllExports/showallexport";
import {ExportServiceService} from "../../../Services/ExportsServices/export-service.service";
  @Component({
  selector: 'app-export-files',
  templateUrl:'./export-files.component.html',
  styleUrls: ['./export-files.component.css']
})
export class ExportFilesComponent implements OnInit{
  showAllExport: Showallexport[]
    x:any;
    searchText:string
    fileHits: FileHits = new Map();

    onsearchTextEntered(searchValue){
      this.searchText=searchValue
     }
     constructor(private service: ExportServiceService,private activatedRoute:ActivatedRoute){

  }
  ngOnInit(): void {
    this.getAllExports()
    }

  getAllExports() {
    return this.service.getAllExports().subscribe((getAllExport:any)=>{
      this.showAllExport=getAllExport;
     })
  }



  }
