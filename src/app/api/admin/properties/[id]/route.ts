import { NextRequest, NextResponse } from 'next/server';
import { getPropertyById, updateProperty, deleteProperty } from '@/lib/properties-store';

interface Props {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: Props) {
  const { id } = await params;
  const property = getPropertyById(id);
  
  if (!property) {
    return NextResponse.json(
      { error: 'Property not found' },
      { status: 404 }
    );
  }
  
  return NextResponse.json(property);
}

export async function PUT(request: NextRequest, { params }: Props) {
  try {
    const { id } = await params;
    const data = await request.json();
    const property = updateProperty(id, data);
    
    if (!property) {
      return NextResponse.json(
        { error: 'Property not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(property);
  } catch {
    return NextResponse.json(
      { error: 'Failed to update property' },
      { status: 400 }
    );
  }
}

export async function PATCH(request: NextRequest, { params }: Props) {
  try {
    const { id } = await params;
    const data = await request.json();
    const property = updateProperty(id, data);
    
    if (!property) {
      return NextResponse.json(
        { error: 'Property not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(property);
  } catch {
    return NextResponse.json(
      { error: 'Failed to update property' },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: Props) {
  const { id } = await params;
  const success = deleteProperty(id);
  
  if (!success) {
    return NextResponse.json(
      { error: 'Property not found' },
      { status: 404 }
    );
  }
  
  return NextResponse.json({ success: true });
}
