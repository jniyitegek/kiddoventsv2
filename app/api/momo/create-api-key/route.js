import axios from 'axios';
import { NextResponse } from 'next/server';

export async function POST(request) {
  const body = await request.json();
  const { apiUserId } = body;
  const PRIMARY_KEY = process.env.MOMO_PRIMARY_KEY;

  if (!PRIMARY_KEY) {
    return NextResponse.json({
      success: false,
      error: 'MOMO_PRIMARY_KEY environment variable is not set'
    }, { status: 500 });
  }

  if (!apiUserId) {
    return NextResponse.json({
      success: false,
      error: 'Missing required field: apiUserId'
    }, { status: 400 });
  }

  const targetEnvironment = process.env.MOMO_TARGET_ENVIRONMENT || 'production';
  const baseUrl = targetEnvironment === 'production' 
    ? 'https://momodeveloper.mtn.com' 
    : 'https://sandbox.momodeveloper.mtn.com';

  try {
    const response = await axios.post(
      `${baseUrl}/v1_0/apiuser/${apiUserId}/apikey`,
      {},
      {
        headers: {
          'Ocp-Apim-Subscription-Key': PRIMARY_KEY
        }
      }
    );

    return NextResponse.json({ 
      success: true, 
      apiKey: response.data.apiKey 
    });
  } catch (error) {
    const statusCode = error.response?.status || 500;
    const errorDetails = error.response?.data || { message: error.message };
    return NextResponse.json({ 
      success: false,
      error: 'Failed to create API key',
      details: errorDetails 
    }, { status: statusCode });
  }
}

