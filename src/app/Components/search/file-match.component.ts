import {Component, Input} from '@angular/core';
import {Params} from '@angular/router';
import {FileMatch} from '../../Services/search/global-search.service';
import {attachmentKind, KIND_BADGES} from '../../Services/attachments/attachment-types';

/**
 * An attachment whose text matched a search: type badge, file name and the text around the match.
 * With {@link route}, links to the record page with that attachment opened (?file=).
 */
@Component({
  selector: 'app-file-match',
  template: `
    <a *ngIf="route; else plain" class="search-file" [routerLink]="route" [queryParams]="linkParams" title="فتح الملف">
      <ng-container *ngTemplateOutlet="body"></ng-container>
    </a>
    <ng-template #plain><span class="search-file"><ng-container *ngTemplateOutlet="body"></ng-container></span></ng-template>
    <ng-template #body>
      <span class="file-kind" [attr.data-kind]="kind">{{ badges[kind] }}</span>
      <span class="search-file-text"><bdi class="search-file-name">{{ file.name }}</bdi><bdi dir="auto">{{ file.before }}<mark>{{ file.match }}</mark>{{ file.after }}</bdi></span>
    </ng-template>
  `
})
export class FileMatchComponent {
  @Input({required: true}) file!: FileMatch;
  @Input() route?: string;
  @Input() queryParams: Params = {};

  readonly badges = KIND_BADGES;

  get kind() {
    return attachmentKind(this.file.path);
  }

  get linkParams(): Params {
    return {...this.queryParams, file: this.file.path};
  }
}
