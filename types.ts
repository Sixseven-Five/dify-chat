export enum AppMode {
  WORKFLOW = 'WORKFLOW',
  CHAT = 'CHAT'
}

export enum FileType {
  IMAGE = 'image',
  DOCUMENT = 'document'
}

export interface UploadedFile {
  id: string;
  name: string;
  size: string;
  type: FileType;
  base64?: string; // For API consumption
  mimeType?: string;
}

export interface FormDataState {
  textInput: string;
  paragraphInput: string;
  selectInput: string;
  numberInput: number;
  singleFile: UploadedFile | null;
  fileList: UploadedFile[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface WorkflowResult {
  raw: string;
  json?: any;
  timestamp: number;
}
