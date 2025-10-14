'use client'

import { useEffect, useRef } from 'react'

// Declare global google object
declare global {
  interface Window {
    google: any
  }
}

interface GoogleMapProps {
  center?: { lat: number; lng: number }
  zoom?: number
  className?: string
}

export function GoogleMap({ 
  center = { lat: 40.7128, lng: -74.0060 }, // Default to NYC, should be updated to actual location
  zoom = 15,
  className = "w-full h-[400px]"
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const initMap = async () => {
      // Check if API key is available
      const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
      
      if (!apiKey || apiKey === 'your_google_maps_api_key_here') {
        console.warn('Google Maps API key not configured. Showing fallback content.')
        showFallbackContent()
        return
      }

      try {
        // Load Google Maps API script
        if (!window.google) {
          const script = document.createElement('script')
          script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&v=weekly`
          script.async = true
          script.defer = true
          
          script.onload = () => {
            initializeMap()
          }
          
          script.onerror = () => {
            console.error('Failed to load Google Maps script')
            showFallbackContent()
          }
          
          document.head.appendChild(script)
        } else {
          initializeMap()
        }
      } catch (error) {
        console.error('Error loading Google Maps:', error)
        showFallbackContent()
      }
      
      const initializeMap = () => {
        if (!mapRef.current || !window.google) return
        
        const map = new google.maps.Map(mapRef.current, {
          center,
          zoom,
          mapTypeControl: true,
          streetViewControl: true,
          fullscreenControl: true,
          zoomControl: true,
          styles: [
            {
              featureType: 'poi',
              elementType: 'labels',
              stylers: [{ visibility: 'off' }]
            }
          ]
        })

        // Add a marker for the location
        const marker = new google.maps.Marker({
          position: center,
          map,
          title: 'Cains Foundation',
          animation: google.maps.Animation.DROP
        })

        // Add info window
        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div style="padding: 10px; max-width: 200px;">
              <h3 style="margin: 0 0 8px 0; color: #1f2937; font-weight: bold;">Cains Foundation</h3>
              <p style="margin: 0 0 4px 0; color: #6b7280; font-size: 14px;">123 Hope Street</p>
              <p style="margin: 0 0 4px 0; color: #6b7280; font-size: 14px;">Compassion City, CC 12345</p>
              <p style="margin: 0; color: #6b7280; font-size: 14px;">United States</p>
            </div>
          `
        })

        // Open info window by default
        infoWindow.open(map, marker)
      }
    }

    const showFallbackContent = () => {
      if (mapRef.current) {
        mapRef.current.innerHTML = `
          <div class="flex items-center justify-center h-full bg-gradient-to-br from-muted/30 to-muted/50 rounded-lg border border-border/50">
            <div class="text-center p-8 max-w-sm">
              <div class="w-16 h-16 mx-auto mb-6 text-primary/60">
                <svg fill="currentColor" viewBox="0 0 24 24" class="w-full h-full">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <h3 class="text-lg font-semibold text-foreground mb-2">Cains Foundation</h3>
              <div class="space-y-1 text-muted-foreground text-sm">
                <p>123 Hope Street</p>
                <p>Compassion City, CC 12345</p>
                <p>United States</p>
              </div>
              <div class="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                <p class="text-xs text-primary font-medium">Interactive map requires API key configuration</p>
                <p class="text-xs text-muted-foreground mt-1">See GOOGLE_MAPS_SETUP.md for setup instructions</p>
              </div>
            </div>
          </div>
        `
      }
    }

    initMap()
  }, [center, zoom])

  return <div ref={mapRef} className={className} />
}
