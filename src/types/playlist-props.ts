export interface PlaylistItem {
  id: number | string;
  /** `MediaClip` or `Project`; `MediaClipList` in a collection. */
  type: string;
}

export interface PlaylistProps {
  title?: string;
  description?: string;
  status?: string;
  type?: string;
  query?: string;
  mediatype?: string;
  usetype?: string;
  copyright?: string;
  author?: string;
  deeplinkUrl?: string;
  shortTitle?: string;
  externalUrl?: string;
  shuffleOrder?: boolean;
  useSuggest?: boolean;
  extraSuggestQuery?: string;
  allowDatasource?: boolean;
  limit?: number;
  sort?: string;
  /** `static`, `dynamic` or `collection`. An update without it makes the playlist static. */
  listtype?: string;
  /** The contents of a static playlist or a collection. */
  items?: PlaylistItem[];
  /** Tag names. */
  cat?: string[];
}
