export interface ClientDto {
    id: number;
    name: string;
    noteCount: number;
  }
  
  export interface NoteDto {
    id: number;
    body: string;
    createdAt: string; // ISO from DateTimeOffset
  }
  
  export interface ClientDetailDto {
    id: number;
    name: string;
    notes: NoteDto[];
  }
  
  export interface CreateNoteDto {
    body: string;
  }