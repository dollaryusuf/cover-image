import { NextResponse } from 'next/server';
import { CoverImage } from '../../../../src/lib/types';

const MOCK_COVERS: CoverImage[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1080&auto=format&fit=crop',
    title: 'Orbital Network',
    category: 'Tech',
    color: '#0f172a',
    isDark: true,
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1080&auto=format&fit=crop',
    title: 'Yosemite Valley',
    category: 'Nature',
    color: '#2f3e46',
    isDark: true,
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=1080&auto=format&fit=crop',
    title: 'Minimal Gold',
    category: 'Minimal',
    color: '#fbbf24',
    isDark: false,
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1080&auto=format&fit=crop',
    title: 'Cyberpunk City',
    category: 'Tech',
    color: '#ec4899',
    isDark: true,
  }
];

export async function GET() {
  return NextResponse.json(MOCK_COVERS);
}