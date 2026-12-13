import {Component, OnInit} from '@angular/core';
import {FileHits} from "../../../Services/search/global-search.service";
import {Showallexport} from "../../../Models/showAllExports/showallexport";
import {ExportServiceService} from "../../../Services/ExportsServices/export-service.service";


@Component({
  selector: 'app-last-export',
  templateUrl: './last-export.component.html',
  styleUrls: ['./last-export.component.css']
})
export class LastExportComponent implements OnInit{
  showAllExport: Showallexport[]
  x:any;
  searchText:string
  fileHits: FileHits = new Map();

  onsearchTextEntered(searchValue){
    this.searchText=searchValue
  }
  constructor(private service: ExportServiceService ){

  }
  ngOnInit(): void {
    this.getAllExports()

  }

  getAllExports() {
    return this.service.getAllLastExports().subscribe((getAllLastExport:any)=>{
      this.showAllExport=getAllLastExport;
    })
  }

}
