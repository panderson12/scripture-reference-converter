export enum FormatType {
  Reference = 'Reference',
  Hyperlink = 'Hyperlink',
  Tuple = 'Tuple',
}

// [vol_slug, book_slug, chapter, verse]
export type ScriptureTuple = [string, string, number, number];

export interface BookMeta {
  book_id: number;
  book_title: string;
  book_long_title: string;
  book_subtitle: string;
  book_short_title: string;
  volume_lds_url: string;
}

export interface VolumeMeta {
  volume_id: number;
  volume_title: string;
  volume_long_title: string;
  volume_subtitle: string;
  volume_short_title: string;
}

export type BookMetaDict = Record<string, BookMeta>;
export type VolumeMetaDict = Record<string, VolumeMeta>;