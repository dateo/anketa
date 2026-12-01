/* eslint-disable @typescript-eslint/no-unused-vars */
import { NumberFact, type Fact } from '../base';
import { type PushMessage } from '../pubsub';
import { InMemoryStore } from './inmemory_store';

describe('testing InMemoryStore class ', () => {
  test('name configuration', () => {
    const store = new InMemoryStore();
    expect(store.name).toBe('inMemory');
    store
      .open({ name: 'test' })
      .then(() => {
        expect(store.name).toBe('test');
      })
      .catch((reason: any) => {
        expect(false).toBeTruthy();
      });
  });

  test('open and close', () => {
    const store = new InMemoryStore();
    store
      .open()
      .then(() => {
        store.close();
      })
      .catch((reason: any) => {
        expect(false).toBeTruthy();
      });
  });

  test('add, set and remove', () => {
    const store = new InMemoryStore();
    store
      .open()
      .then(() => {
        store
          .set('some.key.number', new NumberFact(100))
          .then((origFact) => {
            store
              .get('some.key.number')
              .then((receivedFact) => {
                expect(origFact.raw).toEqual(receivedFact?.raw);
                store
                  .delete('some.key.number')
                  .then((success) => {
                    expect(success).toBeTruthy();
                    store.close();
                  })
                  .catch((reason: any) => {
                    expect(false).toBeTruthy();
                  });
              })
              .catch((reason: any) => {
                expect(false).toBeTruthy();
              });
          })
          .catch((reason: any) => {
            expect(false).toBeTruthy();
          });
      })
      .catch((reason: any) => {
        expect(false).toBeTruthy();
      });
  });

  test('add, set and remove with asynct', async () => {
    const store = new InMemoryStore();
    await store.open();
    const origFact = await store.set('some.key.number', new NumberFact(100));
    const receivedFact = await store.get('some.key.number');
    expect(origFact.raw).toEqual(receivedFact?.raw);
    store.close();
  });

  test('add, set - get not found', async () => {
    const store = new InMemoryStore();
    await store.open();
    const reveived = await store.get('some.key.number2');
    expect(reveived).toBe(null);
    store.close();
  });

  test('subscription', async () => {
    const store = new InMemoryStore();
    await store.open();
    let receivedFact: Fact<any> | undefined;
    let receivedCount = 0;
    const f = (msg: PushMessage<Fact<any>>): void => {
      receivedFact = msg.data;
      receivedCount++;
    };
    await store.subscribe('some.>', f, false);
    const origFact = await store.set('some.key.number', new NumberFact(100));
    expect(origFact.raw).toEqual(receivedFact?.raw);
    expect(receivedCount).toEqual(1);
    store.close();
  });

  test('subscription with sync', async () => {
    const store = new InMemoryStore();
    await store.open();
    let receivedCount = 0;
    const f = (msg: PushMessage<Fact<any>>): void => {
      receivedCount++;
    };
    const origFact = await store.set('some.key.number1', new NumberFact(100));
    const origFact1 = await store.set('some.otherKey.number2', new NumberFact(100));
    const origFact2 = await store.set('some.otherKey.number3', new NumberFact(100));
    await store.subscribe('some.>', f, true);
    expect(receivedCount).toEqual(3);
    receivedCount = 0;
    await store.subscribe('some.key.>', f, true);
    expect(receivedCount).toEqual(1);
    receivedCount = 0;
    await store.subscribe('some.otherKey.>', f, true);
    expect(receivedCount).toEqual(2);

    origFact.setValue(111);
    origFact1.setValue(222);
    origFact2.setValue(333);
    store.close();
  });
});
