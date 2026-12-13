import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  /** Rows whose fields contain {@code args}, plus rows whose id is in {@code fileHits} (attachment text matches). */
  transform(value: any,args?:any,fileHits?:Map<number, unknown>): any {
     if(!value)return null;
     if(!args)return value;
     args=args.toLowerCase();
     return value.filter((item)=>{
       return JSON.stringify(item).toLowerCase().includes(args) || !!fileHits?.has(item.id)
     })
  }

}
