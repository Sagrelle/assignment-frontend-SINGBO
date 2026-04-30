export interface Prof {
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  photo: string;
}

export interface Matiere {
  nom: string;
  image: string;
  prof: Prof;
}

export interface Assignment {
  _id: string;
  nom: string;
  dateDeRendu: Date;
  rendu: boolean;

  matiere?:  any;
  note?: number;
  remarques?: string;
}