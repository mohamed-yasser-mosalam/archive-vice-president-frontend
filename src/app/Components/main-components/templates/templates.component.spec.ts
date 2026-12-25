import {ComponentFixture, TestBed} from '@angular/core/testing';
import {FormsModule} from '@angular/forms';
import {of, throwError} from 'rxjs';
import {TemplatesComponent} from './templates.component';
import {CanDirective} from '../../../Directives/can.directive';
import {TemplateFile} from '../../../Models/templates/template-file';
import {TemplateService} from '../../../Services/templates/template.service';
import {AlertService} from '../../../Services/alert/alert.service';
import {PermissionService} from '../../../Services/Security/permission.service';

describe('TemplatesComponent', () => {
  let fixture: ComponentFixture<TemplatesComponent>;
  let c: TemplatesComponent;
  let service: jasmine.SpyObj<TemplateService>;
  let alert: jasmine.SpyObj<AlertService>;
  let granted: string[];

  const complaint: TemplateFile = {
    id: 1, name: 'نموذج شكوى', description: null, fileName: 'نموذج شكوى.docx', size: 2048,
    createdBy: 'admin', createdDate: '2026-12-25T10:00:00'
  };
  const leave: TemplateFile = {...complaint, id: 2, name: 'طلب إجازة', fileName: 'طلب إجازة.pdf'};

  const pick = (file: File) => c.onFile({files: [file]} as unknown as HTMLInputElement);
  const text = () => fixture.nativeElement.textContent as string;

  beforeEach(async () => {
    granted = ['TEMPLATE_READ'];
    service = jasmine.createSpyObj('TemplateService', ['list', 'create', 'update', 'remove', 'download']);
    service.list.and.returnValue(of([complaint, leave]));
    service.create.and.returnValue(of(complaint));
    service.update.and.returnValue(of(complaint));
    service.remove.and.returnValue(of(undefined));
    alert = jasmine.createSpyObj('AlertService', ['success', 'error', 'confirm']);
    await TestBed.configureTestingModule({
      declarations: [TemplatesComponent, CanDirective],
      imports: [FormsModule],
      providers: [
        {provide: TemplateService, useValue: service},
        {provide: AlertService, useValue: alert},
        {provide: PermissionService, useValue: {isAdmin: () => false, canAny: (...p: string[]) => p.some(x => granted.includes(x))}}
      ]
    }).compileComponents();
  });

  function start(): void {
    fixture = TestBed.createComponent(TemplatesComponent);
    c = fixture.componentInstance;
    fixture.detectChanges();
  }

  it('shows only download to someone who may only read', () => {
    start();
    expect(text()).toContain('تحميل');
    expect(text()).not.toContain('إضافة نموذج');
    expect(text()).not.toContain('تعديل');
    expect(text()).not.toContain('حذف');
  });

  it('shows add, edit and delete with those permissions', () => {
    granted = ['TEMPLATE_CREATE', 'TEMPLATE_EDIT', 'TEMPLATE_DELETE'];
    start();
    for (const label of ['إضافة نموذج', 'تعديل', 'حذف']) {
      expect(text()).toContain(label);
    }
  });

  it('filters by name', () => {
    start();
    c.query = ' شكوى ';
    expect(c.filtered).toEqual([complaint]);
  });

  it('adding needs a name and a file', () => {
    start();
    c.openForm(null);
    c.name = 'جديد';
    expect(c.canSave).toBeFalse();
    const file = new File(['x'], 'a.docx');
    pick(file);
    expect(c.canSave).toBeTrue();
    c.save();
    expect(service.create).toHaveBeenCalledOnceWith('جديد', '', file);
    expect(c.formOpen).toBeFalse();
  });

  it('rejects images', () => {
    start();
    c.openForm(null);
    c.name = 'جديد';
    pick(new File(['x'], 'a.png'));
    expect(c.fileError).toContain('غير مدعوم');
    expect(c.canSave).toBeFalse();
  });

  it('edits without replacing the file', () => {
    start();
    c.openForm(complaint);
    c.name = 'اسم آخر';
    c.save();
    expect(service.update).toHaveBeenCalledOnceWith(1, 'اسم آخر', '', null);
  });

  it('keeps the form open when saving fails', () => {
    start();
    service.update.and.returnValue(throwError(() => ({error: {message: 'يوجد نموذج بهذا الاسم'}})));
    c.openForm(complaint);
    c.save();
    expect(alert.error).toHaveBeenCalled();
    expect(c.formOpen).toBeTrue();
    expect(c.busy).toBeFalse();
  });

  it('deletes only after confirmation', async () => {
    start();
    alert.confirm.and.resolveTo(false);
    await c.remove(complaint);
    expect(service.remove).not.toHaveBeenCalled();
    alert.confirm.and.resolveTo(true);
    await c.remove(complaint);
    expect(service.remove).toHaveBeenCalledOnceWith(1);
  });
});
