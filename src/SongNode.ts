export class SongMetadata {
  constructor(
    public title: string,
    public artist: string,
    public url: string,
    public cover: string
  ) {}
}

export class SongNode {
  public data: SongMetadata;
  public next: SongNode | null = null;
  public prev: SongNode | null = null;

  constructor(data: SongMetadata) {
    this.data = data;
  }
}
