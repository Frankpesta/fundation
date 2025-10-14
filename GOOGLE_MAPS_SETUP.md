# Google Maps Setup Guide

## Overview
The contact page includes an interactive Google Maps component. The map will show a fallback content if the API key is not configured, but for full functionality, you need to set up a Google Maps API key.

## Current Status
✅ **Fallback Content**: The map shows a beautiful fallback with organization details when API key is missing  
❌ **Interactive Map**: Requires API key configuration for full functionality

## Setup Instructions

### 1. Get a Google Maps API Key
1. Go to the [Google Cloud Console](https://console.cloud.google.com/google/maps-apis)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - **Maps JavaScript API** (required)
   - **Places API** (optional, for enhanced functionality)
4. Create credentials (API Key)
5. **Important**: Restrict the API key to your domain for security

### 2. Configure Environment Variables
Create a `.env.local` file in your project root with the following content:

```env
# Google Maps API Key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_actual_api_key_here

# EmailJS Configuration (if not already set)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
NEXT_PUBLIC_EMAILJS_DONATION_TEMPLATE=donation_template
NEXT_PUBLIC_EMAILJS_MEMBERSHIP_TEMPLATE=membership_template
NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE=contact_template
```

### 3. Update Map Coordinates
In `app/contact/page.tsx`, update the map center coordinates to your actual location:

```tsx
<GoogleMap 
  center={{ lat: YOUR_LATITUDE, lng: YOUR_LONGITUDE }} // Update with actual coordinates
  zoom={15}
  className="w-full h-[400px]"
/>
```

### 4. Features Included
- **Interactive Google Maps** with marker and info window
- **Responsive design** with glass card styling
- **Graceful fallback** when API key is missing
- **Custom map styling** for better visual appeal
- **Error handling** with helpful setup instructions

## Security Best Practices
- ✅ **Restrict API Key**: Limit to specific domains/IPs
- ✅ **Monitor Usage**: Set up billing alerts in Google Cloud Console
- ✅ **Regular Rotation**: Update API keys periodically
- ✅ **Environment Variables**: Never commit API keys to version control

## Troubleshooting

### Common Issues

#### 1. "ApiProjectMapError" Error
**Cause**: Missing or invalid API key  
**Solution**: 
- Check if `.env.local` file exists
- Verify `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is set correctly
- Ensure API key is not restricted to wrong domains

#### 2. Map Shows Fallback Content
**Cause**: API key not configured or invalid  
**Solution**:
- Add valid API key to `.env.local`
- Restart development server
- Check browser console for specific errors

#### 3. Map Loads But Shows Wrong Location
**Cause**: Incorrect coordinates  
**Solution**:
- Update coordinates in `app/contact/page.tsx`
- Use Google Maps to find exact coordinates

### Debug Steps
1. **Check Environment Variables**:
   ```bash
   echo $NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
   ```

2. **Verify API Key**:
   - Test in Google Cloud Console
   - Check API restrictions
   - Ensure billing is enabled

3. **Browser Console**:
   - Look for specific error messages
   - Check network requests to Google Maps API

## Current Fallback Content
When the API key is not configured, users will see:
- Organization name and address
- Professional styling matching the site design
- Clear instructions for setup
- No broken or empty map area

This ensures a great user experience even without the interactive map functionality.
