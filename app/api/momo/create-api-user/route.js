import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { NextResponse } from 'next/server';

export async function POST(request) {
  const PRIMARY_KEY = process.env.MOMO_PRIMARY_KEY;
  const apiUserId = uuidv4();

  if (!PRIMARY_KEY) {
    return NextResponse.json({
      success: false,
      error: 'MOMO_PRIMARY_KEY environment variable is not set'
    }, { status: 500 });
  }

  const targetEnvironment = process.env.MOMO_TARGET_ENVIRONMENT || 'production';
  const baseUrl = targetEnvironment === 'production' 
    ? 'https://momodeveloper.mtn.com' 
    : 'https://sandbox.momodeveloper.mtn.com';

  const apiUrl = `${baseUrl}/v1_0/apiuser`;
  console.log('Creating API user:', { apiUrl, targetEnvironment, hasKey: !!PRIMARY_KEY });

  try {
    await axios.post(
      apiUrl,
      {
        providerCallbackHost: process.env.NEXT_PUBLIC_APP_URL || 'webhook.site'
      },
      {
        headers: {
          'X-Reference-Id': apiUserId,
          'Ocp-Apim-Subscription-Key': PRIMARY_KEY,
          'Content-Type': 'application/json'
        }
      }
    );

    return NextResponse.json({ success: true, apiUserId });
  } catch (error) {
    const statusCode = error.response?.status || 500;
    const errorDetails = error.response?.data || { message: error.message };
    const errorUrl = error.config?.url || apiUrl;
    
    console.error('API User creation failed:', {
      statusCode,
      url: errorUrl,
      error: errorDetails,
      message: error.message
    });

    // Check if it's a 404 - likely means production endpoint doesn't exist
    if (statusCode === 404) {
      return NextResponse.json({ 
        success: false,
        error: 'API endpoint not found. You may need to: 1) Verify you have a production subscription, 2) Check if production endpoints are different, or 3) Use sandbox mode for testing.',
        details: {
          attemptedUrl: errorUrl,
          environment: targetEnvironment,
          suggestion: 'Try setting MOMO_TARGET_ENVIRONMENT=sandbox in your .env.local file'
        }
      }, { status: 404 });
    }

    return NextResponse.json({ 
      success: false,
      error: 'Failed to create API user',
      details: errorDetails 
    }, { status: statusCode });
  }
}

