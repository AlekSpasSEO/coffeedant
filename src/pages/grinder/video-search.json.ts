import { grinderVideoShelf } from '../../lib/home-videos';

export function GET() {
  return Response.json(grinderVideoShelf.library);
}
