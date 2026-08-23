import { NextRequest, NextResponse } from 'next/server';
import { getAllProperties, createProperty } from '@/lib/properties-store';

export async function GET() {
  const properties = getAllProperties();
  return NextResponse.json(properties);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const property = createProperty(data);
    return NextResponse.json(property, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Failed to create property' },
      { status: 400 }
    );
  }
}
