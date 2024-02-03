import { itemFromAny, type Item } from 'anketa-core'
import { isFact } from 'anketa-core/base'
import { type Request, type Response } from 'express'
import { Configuration } from '../internal/config'

interface PathQuery {
  path: string
}

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface Empty {
}

export async function routeApiStorageGetFact (req: Request<Empty, Empty, Empty, PathQuery>, res: Response): Promise<void> {
  const { query } = req

  const fact = await Configuration.instance.store.get(query.path)
  if (fact == null) {
    res.status(404)
    return
  }
  res.json(await fact.save())
  res.status(200)
}

export async function routeApiStorageSetFact (req: Request<Empty, Empty, Empty, PathQuery>, res: Response<Item>): Promise<void> {
  const { query } = req
  const item = itemFromAny(req.body)
  if (!isFact(item)) {
    res.status(400)
    return
  }
  await Configuration.instance.store.set(query.path, item)
}
