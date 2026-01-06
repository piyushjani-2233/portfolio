import { NextResponse } from 'next/server'

// Health check endpoint
export async function GET(request) {
  const { pathname } = new URL(request.url)

  if (pathname === '/api/health') {
    return NextResponse.json({
      status: 'ok',
      message: '3D Landing Page API is running',
      timestamp: new Date().toISOString(),
    })
  }

  return NextResponse.json(
    { message: 'Welcome to 3D Landing Page API' },
    { status: 200 }
  )
}

// Example POST endpoint
export async function POST(request) {
  try {
    const body = await request.json()
    
    return NextResponse.json({
      success: true,
      message: 'Data received',
      data: body,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}