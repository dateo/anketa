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
  const { id, src, scope } = event.data || {};
  if (id !== receiverId) {
    return;
  }
  try {
    const result = new Function(...Object.keys(scope), "'use strict';" + src)(...Object.values(scope));
    const returnResult = result ? JSON.parse(JSON.stringify(result)) : undefined
    console.log('eval Result', src, scope, returnResult)
    window.parent.postMessage({ id: senderId, result: returnResult }, origin);
  } catch (error) {
    window.parent.postMessage({ id: senderId, error }, origin);
  }
  window.removeEventListener('message', handleMessage);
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

  public run (src: string, scope: any): any {
    this.eval(src, scope).then((value: any) => {
      return value
    }).catch((error: any) => {
      console.warn('eval error', error)
      return undefined
    })
  }

  public async eval (src: string, scope: any): Promise<any> {
    if (!scope) {
      scope = {}
    }
    const result = await new Promise((resolve, reject) => {
      const handleMessage = (event: any): void => {
        if (event.source !== this.iframe.contentWindow) {
          return
        }
        const { id, result, error, ready } = event.data ?? {}
        if (id !== this.senderId) {
          return
        }
        if (ready && this.iframe.contentWindow) {
          const sendScope = JSON.parse(JSON.stringify(scope))
          console.log('eval Call', src, scope, sendScope)
          this.iframe.contentWindow.postMessage({ id: this.receiverId, src, scope: sendScope }, '*')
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
    })
    return result
  }
}
