import { useState } from "react";

class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }
}

export default function Pila() {
  const [stack] = useState(() => {
    const s = new Stack<number>();
    s.push(1);
    return s;
  });

  return <div>{stack.peek()}</div>;
}