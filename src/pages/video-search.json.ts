import { coffeeVideoShelf } from '../lib/home-videos';

export function GET() {
  return Response.json(coffeeVideoShelf.library);
}
