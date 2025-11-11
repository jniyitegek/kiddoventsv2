import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { NextResponse } from 'next/server';

export async function POST(request) {
  const body = await request.json();
  const { amount, phoneNumber, accessToken } = body;
  const PRIMARY_KEY = process.env.MOMO_PRIMARY_KEY;
  const referenceId = uuidv4();

  if (!PRIMARY_KEY) {
    return NextResponse.json({
      success: false,
      error: 'MOMO_PRIMARY_KEY environment variable is not set'
    }, { status: 500 });
  }

  if (!amount || !phoneNumber || !accessToken) {
    return NextResponse.json({
      success: false,
      error: 'Missing required fields: amount, phoneNumber, or accessToken'
    }, { status: 400 });
  }

  // Production uses RWF, sandbox uses EUR
  // Use environment variable to set currency, default to RWF for production
  const currency = process.env.MOMO_CURRENCY || 'RWF';
  const targetEnvironment = process.env.MOMO_TARGET_ENVIRONMENT || 'production';
  const baseUrl = targetEnvironment === 'production' 
    ? 'https://momodeveloper.mtn.com' 
    : 'https://sandbox.momodeveloper.mtn.com';
  const apiUrl = `${baseUrl}/collection/v1_0/requesttopay`;

  try {
    await axios.post(
      apiUrl,
      {
        amount: amount.toString(),
        currency: currency,
        externalId: Date.now().toString(),
        payer: {
          partyIdType: 'MSISDN',
          partyId: phoneNumber
        },
        payerMessage: 'Payment for Hingaguru service',
        payeeNote: 'Thank you for your payment'
      },
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'X-Reference-Id': referenceId,
          'X-Target-Environment': targetEnvironment,
          'Ocp-Apim-Subscription-Key': PRIMARY_KEY,
          'Content-Type': 'application/json'
        }
      }
    );

    return NextResponse.json({ 
      success: true, 
      referenceId,
      message: 'Payment request sent successfully' 
    });
  } catch (error) {
    const statusCode = error.response?.status || 500;
    const errorDetails = error.response?.data || { message: error.message };
    const errorUrl = error.config?.url || apiUrl;
    
    console.error('Payment request failed:', {
      statusCode,
      url: errorUrl,
      environment: targetEnvironment,
      error: errorDetails
    });

    // Check if it's a 404 - likely means production endpoint doesn't exist
    if (statusCode === 404) {
      return NextResponse.json({ 
        success: false,
        error: 'Payment API endpoint not found. Verify you have a production subscription or use sandbox mode for testing.',
        details: {
          attemptedUrl: errorUrl,
          environment: targetEnvironment,
          suggestion: 'Set MOMO_TARGET_ENVIRONMENT=sandbox in .env.local for testing'
        }
      }, { status: 404 });
    }

    return NextResponse.json({ 
      success: false,
      error: 'Payment request failed',
      details: errorDetails 
    }, { status: statusCode });
  }
}

