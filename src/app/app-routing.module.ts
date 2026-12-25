import {NgModule} from '@angular/core'
import {RouterModule, Routes} from '@angular/router'
import {LoginComponent} from './Components/authentication/login/login.component'
import {FileHadGoneComponent} from './Components/imports/file-had-gone/file-had-gone.component'
import {UpdateImportComponent} from './Components/imports/update-import/update-import.component'
import {AllFilesComponent} from './Components/all-files/all-files.component'
import {RegisterComponent} from './Components/authentication/users/register/register.component'
import {ResponsExportComponent} from './Components/exports/respons-export/respons-export.component'
import {
  UpdateLoginInformatioComponent
} from './Components/authentication/update-login-informatio/update-login-informatio.component'
import {UsersComponent} from './Components/authentication/users/users/users.component'
import {permissionGuard} from "./Services/Security/permission.guard";
import {RolesComponent} from "./Components/authentication/roles/roles.component";
import {CanActivate} from './auth.guard'
import {ChangePasswordComponent} from './Components/authentication/users/change-password/change-password.component'
import {SpecialfileComponent} from './Components/specials/specialfile/specialfile.component'
import {SpecialPaginationComponent} from './Components/specials/special-pagination/special-pagination.component'
import {UpdateSpecialComponent} from './Components/specials/update-special/update-special.component'
import {AddSpecialComponent} from './Components/specials/add-special/add-special.component'
import {ArchiveSpecialComponent} from './Components/specials/archive-special/archive-special.component'
import {UserActivityComponent} from './Components/authentication/users/user-activity/user-activity.component'
import {
  ChangePasswordByAdminComponent
} from './Components/authentication/users/change-password-by-admin/change-password-by-admin.component'
import {LastSpecialComponent} from './Components/specials/last-special/last-special.component'
import {AuthGuardService} from './Services/guard/auth-guard.service'
import {DeandecisionComponent} from './Components/dean-decisions/deandecision/deandecision.component'
import {SavefileexportComponent} from './Components/exports/savefileexport/savefileexport.component'
import {UpdatedeandecisionComponent} from './Components/dean-decisions/updatedeandecision/updatedeandecision.component'
import {AdddeandecisionComponent} from './Components/dean-decisions/adddeandecision/adddeandecision.component'
import {
  DeanDecisionPaginationComponent
} from './Components/dean-decisions/dean-decision-pagination/dean-decision-pagination.component'
import {LastDeanDecisionComponent} from './Components/dean-decisions/last-dean-decision/last-dean-decision.component'
import {
  LastSpecialPaginationComponent
} from './Components/specials/last-special-pagination/last-special-pagination.component'
import {
  LastDeanDecisionPaginationComponent
} from './Components/dean-decisions/last-dean-decision-pagination/last-dean-decision-pagination.component'
import {ErrorPageComponent} from './Components/error-page/error-page.component'
import {
  ShowUserInformationComponent
} from './Components/authentication/users/show-user-information/show-user-information.component'
import {UserpaginationComponent} from './Components/authentication/users/userpagination/userpagination.component'
import {WelcomeComponent} from './Components/main-components/welcome/welcome.component'
import {BackupManagementComponent} from './Components/main-components/backup-management/backup-management.component'
import {TemplatesComponent} from './Components/main-components/templates/templates.component';
import {ToolsComponent} from './Components/main-components/tools/tools.component'
import {GlobalSearchPageComponent} from './Components/search/global-search-page/global-search-page.component'
import {ImportFilesComponent} from './Components/imports/import-files/import-files.component'
import {ExportFilesComponent} from './Components/exports/export-files/export-files.component'
import {FileHasGoneComponent} from './Components/imports/file-has-gone/file-has-gone.component'
import {FileNotComeComponent} from './Components/imports/file-not-come/file-not-come.component'
import {ImportantLetterComponent} from './Components/imports/important-letter/important-letter.component'
import {TodayExportsComponent} from './Components/exports/today-exports/today-exports.component'
import {TodayImportsComponent} from './Components/imports/today-imports/today-imports.component'
import {AddExportComponent} from './Components/exports/add-export/add-export.component'
import {AddImportComponent} from './Components/imports/add-import/add-import.component'
import {UpdateExportComponent} from './Components/exports/update-export/update-export.component'
import {ExportPaginationComponent} from './Components/exports/export-pagination/export-pagination.component'
import {ImportPaginationComponent} from './Components/imports/import-pagination/import-pagination.component'
import {UrgentExportComponent} from './Components/exports/urgent-export/urgent-export.component'
import {ResponsImportComponent} from './Components/imports/respons-import/respons-import.component'
import {ArchiveExportComponent} from './Components/exports/archive-export/archive-export.component'
import {ArchiveImportComponent} from './Components/imports/archive-import/archive-import.component'
import {LastImportComponent} from './Components/imports/last-import/last-import.component'
import {LastExportComponent} from './Components/exports/last-export/last-export.component'
import {SavefileimportComponent} from './Components/imports/savefileimport/savefileimport.component'
import {
  LastExportPaginationComponent
} from './Components/exports/last-export-pagination/last-export-pagination.component'
import {
  LastImportPaginationComponent
} from './Components/imports/last-import-pagination/last-import-pagination.component'
import {AddFacultyPhoneComponent} from './Components/PhoneDirectory/add-faculty-phone/add-faculty-phone.component'
import {AddTeachingPhoneComponent} from './Components/PhoneDirectory/add-teaching-phone/add-teaching-phone.component'
import {
  FacultyPhoneDirectoryComponent
} from './Components/PhoneDirectory/faculty-phone-directory/faculty-phone-directory.component'
import {
  TeachingPhoneDirectoryComponent
} from './Components/PhoneDirectory/teaching-phone-directory/teaching-phone-directory.component'
import {
  EmployeePhoneDirectoryComponent
} from './Components/PhoneDirectory/employee-phone-directory/employee-phone-directory.component'
import {AddEmployeePhoneComponent} from './Components/PhoneDirectory/add-employee-phone/add-employee-phone.component'
import {AddArchiveFileComponent} from './Components/all-files/add-archive-file/add-archive-file.component'
import {UpdateArchiveFileComponent} from './Components/all-files/update-archive-file/update-archive-file.component'
import {
  LetterOfSpecificYearComponent
} from './Components/main-components/letter-of-specific-year/letter-of-specific-year.component'
import {AllMandateComponent} from './Components/Mandate/all-mandate/all-mandate.component'
import {MandateDashboardComponent} from './Components/Mandate/mandate-dashboard/mandate-dashboard.component'
import {AddMandateComponent} from './Components/Mandate/add-mandate/add-mandate.component'
import {UpdateMandateComponent} from './Components/Mandate/update-mandate/update-mandate.component'
import {AcceptMandateComponent} from './Components/Mandate/accept-mandate/accept-mandate.component'
import {RefusedMandateComponent} from './Components/Mandate/refused-mandate/refused-mandate.component'
import {CurrentMandateComponent} from './Components/Mandate/current-mandate/current-mandate.component'
import {SpecialMandateComponent} from './Components/Mandate/special-mandate/special-mandate.component'
import {
  AddSpecialUniversityComponent
} from './Components/Mandate/add-special-university/add-special-university.component'
import {
  UpdateEmployeePhoneComponent
} from './Components/PhoneDirectory/update-employee-phone/update-employee-phone.component'
import {
  UpdateFacultyPhoneComponent
} from './Components/PhoneDirectory/update-faculty-phone/update-faculty-phone.component'
import {
  UpdateTeachingPhoneComponent
} from './Components/PhoneDirectory/update-teaching-phone/update-teaching-phone.component'
import {UnSpecialMandateComponent} from "./Components/Mandate/un-special-mandate/un-special-mandate.component";
import {AllLastMandateComponent} from "./Components/Mandate/all-last-mandate/all-last-mandate.component";
import {TaskComponent} from "./Components/Task/task/task.component";
import {AddTaskComponent} from "./Components/Task/add-task/add-task.component";
import {UpdateTaskComponent} from "./Components/Task/update-task/update-task.component";
import {InvestigationComponent} from "./Components/investigation/investigation/investigation.component";
import {
  InsertInvestigationComponent
} from "./Components/investigation/insert-investigation/insert-investigation.component";
import {
  UpdateInvestigationComponent
} from "./Components/investigation/update-investigation/update-investigation.component";
import {
  InvestigationPaginationComponent
} from "./Components/investigation/investigation-pagination/investigation-pagination.component";
import {LastInvestigationComponent} from "./Components/investigation/last-investigation/last-investigation.component";
import {
  LastInvestigationPaginationComponent
} from "./Components/investigation/last-investigation-pagination/last-investigation-pagination.component";

const routes: Routes = [
  {path: 'home', component: WelcomeComponent, canActivate: [CanActivate]},
  {path: 'tools', component: ToolsComponent, canActivate: [CanActivate]},
  {path: 'global-search', component: GlobalSearchPageComponent, canActivate: [CanActivate]},
  {path: 'roles', component: RolesComponent, canActivate: [CanActivate, permissionGuard], data: {admin: true}},
  {path: 'templates', component: TemplatesComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'TEMPLATE_READ'}},
  {path: 'backups', component: BackupManagementComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'BACKUP_READ'}},
  {path: 'get-all-imports', component: ImportFilesComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_READ'}},
  {path: 'get-all-exports', component: ExportFilesComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'EXPORT_READ'}},
  {path: 'file-has-gone', component: FileHasGoneComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_READ'}},
  {path: 'file-had-gone', component: FileHadGoneComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_READ'}},
  {path: 'file-not-come', component: FileNotComeComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_READ'}},
  {path: 'important-letter', component: ImportantLetterComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_READ'}},
  {path: 'today-exports', component: TodayExportsComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'EXPORT_READ'}},
  {path: 'today-imports', component: TodayImportsComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_READ'}},
  {path: 'login', component: LoginComponent},
  {path: '', redirectTo: '/login', pathMatch: 'full'},
  {path: 'add-export-file', component: AddExportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'EXPORT_CREATE'}},
  {path: 'add-import-file', component: AddImportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_CREATE'}},
  {path: 'update-import/:id', component: UpdateImportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_EDIT'}},
  {path: 'update-export/:id', component: UpdateExportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'EXPORT_EDIT'}},
  {path: 'all-files', component: AllFilesComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'ARCHIVE_FILE_READ'}},
  {path: 'register', component: RegisterComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'USER_CREATE'}},
  {path: 'export-pagination', component: ExportPaginationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'EXPORT_READ'}},
  {path: 'import-pagination', component: ImportPaginationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_READ'}},
  {path: 'add-urgent/:id', component: UrgentExportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'EXPORT_EDIT'}},
  {path: 'add-export-response/:id', component: ResponsExportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'EXPORT_EDIT'}},
  {path: 'add-import-response/:id', component: ResponsImportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_EDIT'}},
  {path: 'update-user-information/:id', component: UpdateLoginInformatioComponent, canActivate: [CanActivate]},
  {path: 'users', component: UsersComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'USER_READ'}},
  {path: 'change-password/:username', component: ChangePasswordComponent, canActivate: [CanActivate]},
  {path: 'archive-export/:id', component: ArchiveExportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'EXPORT_EDIT'}},
  {path: 'archive-import/:id', component: ArchiveImportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_EDIT'}},
  {path: 'archive-special/:id', component: ArchiveSpecialComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'SPECIAL_EDIT'}},
  {path: 'special-file', component: SpecialfileComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'SPECIAL_READ'}},
  {path: 'special-pagination', component: SpecialPaginationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'SPECIAL_READ'}},
  {path: 'add-special-file', component: AddSpecialComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'SPECIAL_CREATE'}},
  {path: 'user-activity', component: UserActivityComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'USER_ACTIVITY_READ'}},
  {path: 'change-password-by-admin/:id', component: ChangePasswordByAdminComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'USER_EDIT'}},
  {path: 'update-special/:id', component: UpdateSpecialComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'SPECIAL_EDIT'}},
  {path: 'last-exports', component: LastExportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'EXPORT_READ'}},
  {path: 'last-imports', component: LastImportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_READ'}},
  {path: 'last-specials', component: LastSpecialComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'SPECIAL_READ'}},
  {path: 'save-file-export/:id', component: SavefileexportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'EXPORT_EDIT'}},
  {path: 'save-file-import/:id', component: SavefileimportComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_EDIT'}},
  {path: 'dean-decisions', component: DeandecisionComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'DEAN_DECISION_READ'}},
  {path: 'dean-decision-pagination', component: DeanDecisionPaginationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'DEAN_DECISION_READ'}},
  {path: 'update-dean-decision/:page', component: UpdatedeandecisionComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'DEAN_DECISION_EDIT'}},
  {path: 'add-dean-decision', component: AdddeandecisionComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'DEAN_DECISION_CREATE'}},
  {path: 'last-dean-decision', component: LastDeanDecisionComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'DEAN_DECISION_READ'}},
  {path: 'last-export-pagination', component: LastExportPaginationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'EXPORT_READ'}},
  {path: 'last-import-pagination', component: LastImportPaginationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'IMPORT_READ'}},
  {path: 'last-special-pagination', component: LastSpecialPaginationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'SPECIAL_READ'}},
  {path: 'last-dean-decision-pagination', component: LastDeanDecisionPaginationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'DEAN_DECISION_READ'}},
  {path: 'show-user-information/:username', component: ShowUserInformationComponent, canActivate: [CanActivate]},
  {path: 'user-pagination?page=/:page', component: UserpaginationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'USER_READ'}},
  {path: 'add-faculty-phone', component: AddFacultyPhoneComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'PHONE_DIRECTORY_CREATE'}},
  {path: 'add-teaching-phone', component: AddTeachingPhoneComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'PHONE_DIRECTORY_CREATE'}},
  {path: 'add-emoloyee-phone', component: AddEmployeePhoneComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'PHONE_DIRECTORY_CREATE'}},
  {path: 'faculty-phone-directly', component: FacultyPhoneDirectoryComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'PHONE_DIRECTORY_READ'}},
  {path: 'teaching-phone-directly', component: TeachingPhoneDirectoryComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'PHONE_DIRECTORY_READ'}},
  {path: 'employee-phone-directly', component: EmployeePhoneDirectoryComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'PHONE_DIRECTORY_READ'}},
  {path: 'add-archive-file', component: AddArchiveFileComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'ARCHIVE_FILE_CREATE'}},
  {path: 'update-archive-file/:id', component: UpdateArchiveFileComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'ARCHIVE_FILE_EDIT'}},
  {path: 'letter-of-specific-year', component: LetterOfSpecificYearComponent, canActivate: [CanActivate]},
  {path: 'mandate-dashboard', component: MandateDashboardComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'MANDATE_READ'}},
  {path: 'all-mandate', component: AllMandateComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'MANDATE_READ'}},
  {path: 'all-last-mandates', component: AllLastMandateComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'MANDATE_READ'}},
  {path: 'all-accept-mandate', component: AcceptMandateComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'MANDATE_READ'}},
  {path: 'all-refused-mandate', component: RefusedMandateComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'MANDATE_READ'}},
  {path: 'not-special-mandate', component: UnSpecialMandateComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'MANDATE_READ'}},
  {path: 'add-mandate', component: AddMandateComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'MANDATE_CREATE'}},
  {path: 'current-mandate', component: CurrentMandateComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'MANDATE_READ'}},
  {path: 'special-mandate', component: SpecialMandateComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'MANDATE_READ'}},
  {path: 'add-special-university', component: AddSpecialUniversityComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'UNIVERSITY_CREATE'}},
  {path: 'update-mandate/:id', component: UpdateMandateComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'MANDATE_EDIT'}},
  {path: 'update-employee-phone/:id', component: UpdateEmployeePhoneComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'PHONE_DIRECTORY_EDIT'}},
  {path: 'update-faculty-phone/:id', component: UpdateFacultyPhoneComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'PHONE_DIRECTORY_EDIT'}},
  {path: 'update-teaching-phone/:id', component: UpdateTeachingPhoneComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'PHONE_DIRECTORY_EDIT'}},
  {path: 'tasks', component: TaskComponent, canActivate: [CanActivate]},
  {path: 'add-task', component: AddTaskComponent, canActivate: [CanActivate]},
  {path: 'update-task/:id', component: UpdateTaskComponent, canActivate: [CanActivate]},
  {path: 'investigation', component: InvestigationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'INVESTIGATION_READ'}},
  {path: 'add-investigation', component: InsertInvestigationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'INVESTIGATION_CREATE'}},

  {path: 'update-investigation/:id', component: UpdateInvestigationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'INVESTIGATION_EDIT'}},
  {path: 'investigation-pagination', component: InvestigationPaginationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'INVESTIGATION_READ'}},
  {path: 'last-investigations', component: LastInvestigationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'INVESTIGATION_READ'}},
  {path: 'last-investigation-pagination', component: LastInvestigationPaginationComponent, canActivate: [CanActivate, permissionGuard], data: {permission: 'INVESTIGATION_READ'}},


  {path: '**', component: ErrorPageComponent}
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
