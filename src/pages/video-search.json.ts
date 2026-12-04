import { shelfVideos } from '../lib/home-videos';

export function GET() {
  return Response.json(shelfVideos);
}
