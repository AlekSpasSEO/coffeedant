import { beanVideoShelf } from '../../lib/home-videos';

export function GET() {
  return Response.json(beanVideoShelf.library);
}
