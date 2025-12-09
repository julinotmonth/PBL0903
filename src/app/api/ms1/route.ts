import { NextRequest, NextResponse } from 'next/server';
import { getAllCars, createCarByMs, updateCar, deleteCar, getCarById, searchCars } from '@/lib/database';

const MS = 'MS1';
// MS1 -> Only DB-A

// GET all cars or search
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('search');
    const id = searchParams.get('id');
    const db = searchParams.get('db') as 'DB-A' | 'DB-B' | null;

    if (id && db) {
      const car = getCarById(db, parseInt(id));
      if (!car) {
        return NextResponse.json({ error: 'Car not found' }, { status: 404 });
      }
      return NextResponse.json(car);
    }

    if (query) {
      const cars = searchCars(MS, query);
      return NextResponse.json(cars);
    }

    const cars = getAllCars(MS);
    return NextResponse.json(cars);
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch cars' }, { status: 500 });
  }
}

// POST create new car
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { carname, carbrand, carmodel, carprice, description } = body;

    if (!carname || !carbrand || !carmodel || !carprice) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // MS1 can only write to DB-A
    const newCar = createCarByMs(MS, {
      carname,
      carbrand,
      carmodel,
      carprice,
      description: description || `Input from ${MS} to DB-A`,
    }, 'DB-A');

    return NextResponse.json(newCar, { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ error: 'Failed to create car' }, { status: 500 });
  }
}

// PUT update car
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, carname, carbrand, carmodel, carprice, description, source } = body;

    if (!id || !source) {
      return NextResponse.json({ error: 'Car ID and source database are required' }, { status: 400 });
    }

    // MS1 can only update DB-A
    if (source !== 'DB-A') {
      return NextResponse.json({ error: 'MS1 can only update DB-A' }, { status: 403 });
    }

    const updated = updateCar(source, id, {
      carname,
      carbrand,
      carmodel,
      carprice,
      description,
    });

    if (!updated) {
      return NextResponse.json({ error: 'Car not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Car updated successfully' });
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ error: 'Failed to update car' }, { status: 500 });
  }
}

// DELETE car
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const source = searchParams.get('source') as 'DB-A' | 'DB-B' | null;

    if (!id || !source) {
      return NextResponse.json({ error: 'Car ID and source database are required' }, { status: 400 });
    }

    // MS1 can only delete from DB-A
    if (source !== 'DB-A') {
      return NextResponse.json({ error: 'MS1 can only delete from DB-A' }, { status: 403 });
    }

    const deleted = deleteCar(source, parseInt(id));

    if (!deleted) {
      return NextResponse.json({ error: 'Car not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Car deleted successfully' });
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete car' }, { status: 500 });
  }
}
