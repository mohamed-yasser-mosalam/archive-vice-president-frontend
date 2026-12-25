export interface TemplateFile {
  id: number;
  name: string;
  description: string | null;
  /** The name the file is downloaded under. */
  fileName: string;
  size: number;
  createdBy: string;
  createdDate: string;
}
