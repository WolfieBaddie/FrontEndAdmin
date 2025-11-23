
export enum CrawlerStatus {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive',
  PAUSED = 'Paused',
}

export interface CrawlerConfig {
  domain: string;
  path: string;
  category: string;
  linkSelector: string;
  titleSelector: string;
  descriptionSelector: string;
  contentSelector: string;
  removalSelector: string;
  status: CrawlerStatus;
}
