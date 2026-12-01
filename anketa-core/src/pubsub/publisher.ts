import { Subscription, type subscriptionFunction } from './subscription';

export class Publisher<T> {
  private readonly subscriptions: Map<string, Subscription<T>>;

  constructor() {
    this.subscriptions = new Map<string, Subscription<T>>();
  }

  public subscribe(pattern: string, notify: subscriptionFunction<T>): Subscription<T> {
    let sub: Subscription<T>;
    if (!this.subscriptions.has(pattern)) {
      sub = new Subscription<T>(pattern);
      this.subscriptions.set(pattern, sub);
    } else {
      sub = this.subscriptions.get(pattern) as Subscription<T>;
    }
    sub.subscribe(notify);
    return sub;
  }

  public unsubscribe(pattern: string, notify?: subscriptionFunction<T>): boolean {
    if (!this.subscriptions.has(pattern)) {
      return false;
    }
    const sub = this.subscriptions.get(pattern);
    if (!sub) {
      return false;
    }
    if (!notify) {
      return this.subscriptions.delete(pattern);
    }

    return sub.unsubscribe(notify);
  }

  public publish(path: string, msg: T): void {
    this.subscriptions.forEach((element): void => {
      element.publish(path, msg);
    });
  }
}
