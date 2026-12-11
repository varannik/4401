 
'use client';

import React, { useRef, useState, useEffect } from 'react';
import mapboxgl, { type Map } from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Text } from '@repo/ui/text';
import { Button } from '@repo/ui/button';
import { tv } from 'tailwind-variants';
import type { SanityOfficeLocations } from '@/types/sanity-payloads';
import { LogoMark } from '@/components/atoms/icons';
import SanityPortableText from '@/components/atoms/SanityPortableText';

type SanityOfficeLocation = SanityOfficeLocations['locations'][0];

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN!;

const officeLocation = tv({
  slots: {
    textWrapper:
      'py-12 px-10 lg:px-32 flex justify-center flex-col items-start w-full row-start-1 relative lg:col-start-2',
    triangle:
      'w-[75px] h-[75px] transform rotate-45 flex  absolute -bottom-[37.5px] left-1/2 translate -translate-x-1/2 z-0 lg:hidden',
  },
  variants: {
    bgColor: {
      rock: {
        textWrapper: 'bg-rock text-off-white',
        triangle: 'bg-rock',
      },
      serpentine: {
        textWrapper: 'bg-serpentine text-off-white',
        triangle: 'bg-serpentine',
      },
      'off-white': {
        textWrapper: 'bg-off-white text-rock',
        triangle: 'bg-off-white',
      },
      canyon: {
        textWrapper: 'bg-canyon text-rock',
        triangle: 'bg-canyon',
      },
      earth: {
        textWrapper: 'bg-earth text-off-white',
        triangle: 'bg-earth',
      },
      olivine: {
        textWrapper: 'bg-olivine text-off-white',
        triangle: 'bg-olivine',
      },
      sand: {
        textWrapper: 'bg-sand text-rock',
        triangle: 'bg-sand',
      },
      shale: {
        textWrapper: 'bg-shale text-off-white',
        triangle: 'bg-shale',
      },
      calcite: {
        textWrapper: 'bg-calcite text-rock',
        triangle: 'bg-calcite',
      },
    },
  },
});

function OfficeLocation({ title, address, location, bgColor }: SanityOfficeLocation) {
  const { textWrapper, triangle } = officeLocation({ bgColor });

  const [lng] = useState(location.lng);
  const [lat] = useState(location.lat);
  const [zoom] = useState(15);

  const mapContainer = useRef(null);
  const map = useRef<Map | null>(null);

  useEffect(() => {
    if (map.current) {
      return;
    } // initialize map only once
    if (!mapboxgl.accessToken) {
      // eslint-disable-next-line no-console -- explain the missing map in the browser console
      console.warn('Office map hidden: NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN is not set');
      return;
    }
    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current!,
        style: 'mapbox://styles/mapbox/streets-v12',
        zoom,
        touchZoomRotate: false,
        dragRotate: false,
      });
    } catch (error) {
      // No WebGL in this browser, or Mapbox failed: hide the map instead of crashing the page
      // eslint-disable-next-line no-console -- explain the missing map in the browser console
      console.error('Office map could not be shown:', error);
      return;
    }
    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, [lat, lng, zoom]);

  useEffect(() => {
    if (!map.current) {
      return;
    }
    map.current.setCenter([lng, lat]);
    new mapboxgl.Marker({ color: 'black' }).setLngLat([lng, lat]).addTo(map.current);
  }, [lat, lng, map.current]);

  return (
    <article className="w-full lg:[clip-path:polygon(0%_0%,calc(50%-75px)_0%,50%_75px,calc(50%+75px)_0%,100%_0%,100%_100%,0%_100%)] grid lg:grid-cols-2">
      <div className="aspect-[5/4] relative">
        <div className="absolute w-full h-full" ref={mapContainer} />
      </div>
      <div className={textWrapper()}>
        <LogoMark className="w-[20.5px] mb-4" />
        <Text className="mb-4" style="h5">
          {title}
        </Text>
        <SanityPortableText value={address} variant="small" />
        <Button asChild style="typeStyleInherit">
          <a
            href={`https://www.google.com/maps/place/${location.lat},${location.lng}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            Open in maps
          </a>
        </Button>
        <span className={triangle()} />
      </div>
    </article>
  );
}

function OfficeLocations({ title, locations }: SanityOfficeLocations) {
  return (
    <section className="pt-24 lg:pb-48 lg:pt-32 bg-off-white">
      <div className="text-center px-4">
        <Text color="rock" style="h2">
          {title}
        </Text>
      </div>
      <div className="lg:space-y-16 pt-10 lg:pt-24">
        {locations.map((location) => (
          <OfficeLocation key={location._key} {...location} />
        ))}
      </div>
    </section>
  );
}

export default OfficeLocations;
