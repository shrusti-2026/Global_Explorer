export interface Country {
  name: {
    common: string;
    official: string;
    nativeName?: Record<string, { common: string; official: string }>;
  };
  flags: {
    png: string;
    svg: string;
    alt: string;
  };
  population: number;
  region: string;
  subregion?: string;
  capital?: string[];
  cca2: string;
  cca3: string;
  languages?: Record<string, string>;
  borders?: string[];
}
