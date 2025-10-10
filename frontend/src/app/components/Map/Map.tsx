'use client'

import React from 'react'
import { YMaps, Map } from '@pbe/react-yandex-maps';
// import type {GeolocationControl, ZoomControl } from '@yandex/ymaps3-types';


export default function Maps() {
  return (
<>
  <YMaps
  query={{
    lang: "ru_RU", 
    apikey: "3a4e3a06-2c98-4135-967d-232868377d3a"
  }}
  >
    <div>
     
      <Map defaultState={{ center:  [55.8304, 49.0661], 
      zoom: 11,
     controls: [] }} 
      className='w-[835px] h-[600px]'
      />
      {/* <ZoomControl options={{ float: "right" }} />
       <GeolocationControl options={{ float: "left" }} /> */}

    </div>
  </YMaps>
</>

  )
}
