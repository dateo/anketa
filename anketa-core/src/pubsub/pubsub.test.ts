import { Publisher } from "./publisher"
import { PushMessage } from "./subscription"

describe('testing PubSub ', () => {
    test('basic setup', () => {
        const publisher = new Publisher<any>()
        let received: PushMessage<any>
        publisher.subscribe('test', (msg) => {
            received = msg
        })

        const data =  { some: 'data' } as any
        publisher.publish('test',data)
        expect(received!.data).toEqual(data)
        expect(publisher.unsubscribe('test')).toBeTruthy()
    })

    test('sub and unsub', () => {
        const publisher = new Publisher<any>()
        let received
        const f = (msg: PushMessage<any>) => {
            received = msg
        }
        publisher.subscribe('test', f)
        expect(publisher.unsubscribe('test', f)).toBeTruthy()
    })

    
    test('pattern sub', () => {
        const publisher = new Publisher<any>()
        let received
        let receivedCount = 0
        const data =  { some: 'data' } as any
        const f = (msg: PushMessage<any>) => {
            received = msg
            receivedCount++
        }
        publisher.subscribe('test.*.bar', f)
        publisher.subscribe('test.foo.>', f)
        publisher.subscribe('test.>', f)
      
        publisher.publish('test.foo.bar', data)

        expect(receivedCount).toBe(3)
        expect(publisher.unsubscribe('test.*.bar', f)).toBeTruthy()
        expect(publisher.unsubscribe('test.foo.>', f)).toBeTruthy()
        expect(publisher.unsubscribe('test.>', f)).toBeTruthy()
    })
})