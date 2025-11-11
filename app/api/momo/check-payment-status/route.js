import axios from 'axios';
import { NextResponse } from 'next/server';

export async function POST(request) {
  const body = await request.json();
  const { referenceId, accessToken } = body;
  const PRIMARY_KEY = process.env.MOMO_PRIMARY_KEY;

  if (!PRIMARY_KEY) {
    return NextResponse.json({
      success: false,
      error: 'MOMO_PRIMARY_KEY environment variable is not set'
    }, { status: 500 });
  }

  if (!referenceId || !accessToken) {
    return NextResponse.json({
      success: false,
      error: 'Missing required fields: referenceId or accessToken'
    }, { status: 400 });
  }

  const targetEnvironment = process.env.MOMO_TARGET_ENVIRONMENT || 'production';

  try {
    const response = await axios.get(
      `https://${targetEnvironment === 'production' ? 'momodeveloper.mtn.com' : 'sandbox.momodeveloper.mtn.com'}/collection/v1_0/requesttopay/${referenceId}`,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'X-Target-Environment': targetEnvironment,
          'Ocp-Apim-Subscription-Key': PRIMARY_KEY
        }
      }
    );

    // Log the full response for debugging
    console.log('Payment status response:', {
      status: response.data.status,
      referenceId,
      fullData: response.data
    });

    return NextResponse.json({ 
      success: true, 
      status: response.data.status,
      paymentData: response.data
    });
  } catch (error) {
    const statusCode = error.response?.status || 500;
    const errorDetails = error.response?.data || { message: error.message };
    return NextResponse.json({ 
      success: false,
      error: 'Failed to check payment status',
      details: errorDetails 
    }, { status: statusCode });
  }
}

