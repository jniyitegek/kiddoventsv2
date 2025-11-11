# MTN MoMo Payment Setup Guide

## Error: "Unauthorized due to invalid key for active subscription"

This error means you need to set up your MTN MoMo API subscription key. Follow these steps:

## Step 1: Get Your Subscription Key

1. **Sign up for MTN MoMo Developer Portal**
   - Go to: https://momodeveloper.mtn.com/
   - Create an account or log in

2. **Create a Product Subscription**
   - Navigate to "Products" in the dashboard
   - Subscribe to the "Collection" product (for receiving payments)
   - This will give you access to the sandbox environment

3. **Get Your Primary Key**
   - Go to your subscription details
   - Copy the **Primary Key** (also called Subscription Key)
   - It should look like a long alphanumeric string

## Step 2: Set Up Environment Variables

1. **Create a `.env.local` file** in the `frontend` directory (if it doesn't exist)

2. **Add your subscription key:**
   ```env
   MOMO_PRIMARY_KEY=your_primary_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   
   # Production settings (default)
   MOMO_CURRENCY=RWF
   MOMO_TARGET_ENVIRONMENT=production
   ```

3. **Replace `your_primary_key_here`** with your actual Primary Key from Step 1

**Important:** 
- **Production environment uses RWF currency** - this is the default setting
- **For testing/sandbox**, change to `MOMO_CURRENCY=EUR` and `MOMO_TARGET_ENVIRONMENT=sandbox`
- **Use production subscription key** - make sure you have a production subscription from MTN Developer Portal

## Step 3: Restart Your Development Server

After creating/updating `.env.local`:
1. Stop your development server (Ctrl+C)
2. Start it again: `npm run dev`
3. The environment variables will be loaded

## Important Notes

- **Never commit `.env.local`** to git (it's already in `.gitignore`)
- The **Primary Key** is different from the **API Key** (which is generated later)
- **Production mode is the default** - make sure you have a production subscription key
- For testing, switch to sandbox mode with `MOMO_TARGET_ENVIRONMENT=sandbox`

## Production Usage

After setting up:
1. Go to your payment page (e.g., http://localhost:3000/pay)
2. Enter an amount in **RWF** (Rwandan Francs)
3. **Enter a real MTN MoMo phone number** (e.g., 250788123456)
4. The user will receive a payment request on their phone
5. Once approved, the payment will be processed

## Production Mode Behavior

**✅ Production Mode:**
- **Real money is transferred** - actual payments are processed
- **Phone notifications are sent** - users receive MoMo popups on their phones
- **Use real phone numbers** - customers enter their actual MTN MoMo numbers
- **Real transactions** - all payments are processed through MTN MoMo
- **Check MTN Developer Portal** - view all payment transactions in your dashboard

## Testing in Sandbox Mode

If you need to test before going live:
1. Update `.env.local`:
   ```env
   MOMO_CURRENCY=EUR
   MOMO_TARGET_ENVIRONMENT=sandbox
   ```
2. Use test phone numbers from MTN Developer Portal
3. No real money will be transferred

## Troubleshooting

- **Still getting unauthorized?** 
  - Double-check that your Primary Key is correct
  - Make sure there are no extra spaces in `.env.local`
  - Restart your dev server after changing `.env.local`

- **Can't find Primary Key?**
  - Check your MTN Developer Portal subscription page
  - Make sure your subscription is active
  - Contact MTN Developer Support if needed

- **Currency not supported error?**
  - **Production uses RWF** - make sure `MOMO_CURRENCY=RWF` in your `.env.local`
  - For sandbox testing, use `MOMO_CURRENCY=EUR`
  - Restart your dev server after changing environment variables

- **Payment not appearing on phone?**
  - Make sure you're using a valid MTN MoMo phone number
  - Check that the phone number is registered with MTN MoMo
  - Verify your production subscription is active
  - Check the MTN Developer Portal for transaction logs

- **Getting 404 error from MTN Developer Portal?**
  - **Most common cause**: You don't have a production subscription yet
  - **Solution**: Switch to sandbox mode for testing:
    ```env
    MOMO_TARGET_ENVIRONMENT=sandbox
    MOMO_CURRENCY=EUR
    ```
  - **To get production access**:
    1. Log into https://momodeveloper.mtn.com/
    2. Navigate to Products → Subscribe to Collection product
    3. Request production access (may require approval)
    4. Get your production Primary Key
    5. Then switch back to production mode
  - **Alternative**: The production API endpoints might be different - check MTN Developer Portal documentation for your country/region

