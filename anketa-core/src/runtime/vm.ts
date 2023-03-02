const srcdoc = (origin: string, senderId: string, receiverId: string): string =>
  `<!doctype html>
<html>
<body>
<script>
delete window.fetch;
delete window.XMLHttpRequest;
const origin = '${origin}';
const senderId = '${senderId}';
const receiverId = '${receiverId}';
const handleMessage = (event) => {
  if ((event.source !== window.parent) || (event.origin !== origin)) {
    return;
  }
  const { id, corelationId, src, scope } = event.data || {};
  if (id !== receiverId) {
    return;
  }
  try {
    const result = new Function(...Object.keys(scope), "'use strict';return (" + src + ")")(...Object.values(scope));
    const returnResult = result ? JSON.parse(JSON.stringify(result)) : undefined
    window.parent.postMessage({ id: senderId, ready: true, corelationId: corelationId, result: returnResult }, origin);
  } catch (error) {
    window.parent.postMessage({ id: senderId, ready: true, corelationId: corelationId, error }, origin);
  }
};
window.addEventListener('message', handleMessage);
window.parent.postMessage({ id: senderId, ready: true }, origin);
</script>
</body>
</html>`

function genId (): string {
  return Array.from(crypto.getRandomValues(new Uint32Array(4)))
    .map((n) => n.toString(36))
    .join('')
}

export class VM {
  readonly iframe
  readonly senderId = genId()
  readonly receiverId = genId()

  constructor () {
    this.iframe = document.createElement('iframe')
    this.iframe.srcdoc = srcdoc(window.location.origin, this.senderId, this.receiverId)
    document.body.appendChild(this.iframe)
  }

  public remove (): void {
    document.body.removeChild(this.iframe)
  }

  public async eval (src: string, scope: any): Promise<any> {
    if (!scope) {
      scope = {}
    }
    const _correlationId = genId()
    const result = new Promise((resolve, reject) => {
      const handleMessage = (event: any): void => {
        if (event.source !== this.iframe.contentWindow) {
          return
        }
        const { id, corelationId, result, error } = event.data ?? {}
        if ((id !== this.senderId) || (corelationId !== _correlationId)) {
          return
        }
        if (error) {
          reject(error)
        } else {
          resolve(result)
        }
        window.removeEventListener('message', handleMessage)
      }

      window.addEventListener('message', handleMessage)
      if (this.iframe.contentWindow) {
        const sendScope = JSON.parse(JSON.stringify(scope))
        console.log('eval Call', src, scope, sendScope)
        this.iframe.contentWindow.postMessage({ id: this.receiverId, corelationId: _correlationId, src, scope: sendScope }, '*')
      }
    })
    return await result
  }
}
