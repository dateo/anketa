export interface PushMessage<T> {
  topic: string;
  data: T;
}

export type subscriptionFunction<T> = (message: PushMessage<T>) => void;

export class Subscription<T> {
  subscribers: Set<subscriptionFunction<T>>;
  pattern: string;
  rePattern: RegExp;
  constructor(pattern: string) {
    this.pattern = pattern;
    let rePattern = pattern.replace('*', '[^\\.]+');
    if (rePattern.endsWith('.>')) {
      rePattern = rePattern.replace('.>', '\\..*$');
    }
    this.rePattern = new RegExp(rePattern);
    this.subscribers = new Set<subscriptionFunction<T>>();
  }

  public matches(path: string): boolean {
    return this.rePattern.test(path);
  }

  subscribe(notify: subscriptionFunction<T>): void {
    this.subscribers.add(notify);
  }

  unsubscribe(notify: subscriptionFunction<T>): boolean {
    return this.subscribers.delete(notify);
  }

  public publish(path: string, msg: T): void {
    if (this.rePattern.test(path)) {
      this.subscribers.forEach((sub) => {
        sub({ topic: path, data: msg });
      });
    }
  }
}
