export interface Country {
  id: string;
  isoCode: string;
  name: Array<{
    text: string;
    language: string;
  }>;
}

export interface Holiday {
  id: string;
  startDate: string;
  endDate: string;
  name: Array<{
    text: string;
    language: string;
  }>;
}