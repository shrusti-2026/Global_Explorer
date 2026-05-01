export interface Country {
  name: {
    common: string;
    official: string;
  };
  flags: {
    png: string;
    svg: string;
    alt: string;
  };
  population: number;
  region: string;
  capital?: string[];
  cca2: string;
  cca3: string;
}
