import axios from 'axios';
import { NextResponse } from 'next/server';

export async function POST(request) {
  const body = await request.json();
  const { apiUserId, apiKey } = body;
  const PRIMARY_KEY = process.env.MOMO_PRIMARY_KEY;

  if (!PRIMARY_KEY) {
    return NextResponse.json({
      success: false,
      error: 'MOMO_PRIMARY_KEY environment variable is not set'
    }, { status: 500 });
  }

  if (!apiUserId || !apiKey) {
    return NextResponse.json({
      success: false,
      error: 'Missing required fields: apiUserId or apiKey'
    }, { status: 400 });
  }

  // Create Basic Auth token
  const authString = Buffer.from(`${apiUserId}:${apiKey}`).toString('base64');
  const targetEnvironment = process.env.MOMO_TARGET_ENVIRONMENT || 'production';
  const baseUrl = targetEnvironment === 'production' 
    ? 'https://momodeveloper.mtn.com' 
    : 'https://sandbox.momodeveloper.mtn.com';

  try {
    const response = await axios.post(
      `${baseUrl}/collection/token/`,
      {},
      {
        headers: {
          'Authorization': `Basic ${authString}`,
          'Ocp-Apim-Subscription-Key': PRIMARY_KEY
        }
      }
    );

    return NextResponse.json({ 
      success: true, 
      accessToken: response.data.access_token,
      expiresIn: response.data.expires_in
    });
  } catch (error) {
    const statusCode = error.response?.status || 500;
    const errorDetails = error.response?.data || { message: error.message };
    return NextResponse.json({ 
      success: false,
      error: 'Failed to get token',
      details: errorDetails 
    }, { status: statusCode });
  }
}

