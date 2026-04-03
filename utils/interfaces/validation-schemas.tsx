export interface MessagesOptionsI {
  required?: string;
  ref?: string;
  min?: string;
  max?: string;
  matches?: string;
}

export interface FieldOptionsI {
  label?: string;
}

export type ValidatorOptionsI = {
  required?: boolean;
  email?: boolean;
  min?: number | Date | string;
  max?: number | Date | string;
  matches?: RegExp;
  nullable?: boolean;
  positive?: boolean;
  integer?: boolean;
  ref?: string;
  strip?: boolean;
  messages?: MessagesOptionsI;
  field?: FieldOptionsI;
  dependsOn?: {
    field: string | string[];
    is: any;
    then?: ValidatorOptionsI;
    otherwise?: ValidatorOptionsI;
  };
};
