import { SongNode, SongMetadata } from './SongNode';

export class DoublyLinkedList {
  private head: SongNode | null = null;
  private tail: SongNode | null = null;
  private current: SongNode | null = null;
  private size: number = 0;

  append(data: SongMetadata): void {
    const newNode = new SongNode(data);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      this.current = newNode;
    } else {
      newNode.prev = this.tail;
      if (this.tail) {
        this.tail.next = newNode;
      }
      this.tail = newNode;
    }
    this.size++;
  }

  getCurrent(): SongNode | null {
    return this.current;
  }

  next(): SongNode | null {
    if (this.current && this.current.next) {
      this.current = this.current.next;
    } else if (this.current) {
      // Loop back to head (Circular behavior)
      this.current = this.head;
    }
    return this.current;
  }

  previous(): SongNode | null {
    if (this.current && this.current.prev) {
      this.current = this.current.prev;
    } else if (this.current) {
      // Loop back to tail
      this.current = this.tail;
    }
    return this.current;
  }

  setCurrentByUrl(url: string): void {
    let temp = this.head;
    while (temp) {
      if (temp.data.url === url) {
        this.current = temp;
        break;
      }
      temp = temp.next;
    }
  }

  getSize(): number {
    return this.size;
  }

  toArray(): SongMetadata[] {
    const list: SongMetadata[] = [];
    let temp = this.head;
    while (temp) {
      list.push(temp.data);
      temp = temp.next;
    }
    return list;
  }
}
