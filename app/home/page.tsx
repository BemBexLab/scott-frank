import AboutTheBook from '@/components/AboutTheBook'
import HomeHero from '@/components/HomeHero'
import ImageList from '@/components/ImageList'
import MeetScott from '@/components/MeetScott'
import MeetTheAuthor from '@/components/MeetTheAuthor'
import PickYourEdition from '@/components/PickYourEdition'
import QouteBanner from '@/components/QouteBanner'
import { WhatReadersAreSaying } from '@/components/WhatReadersAreSaying'
import React from 'react'

const page = () => {
  return (
    <section className='bg-white'>
        <HomeHero />
        <AboutTheBook />
        <QouteBanner />
        <ImageList />
        <PickYourEdition />
        <MeetTheAuthor />
        <WhatReadersAreSaying />
        <MeetScott />
    </section>
  )
}

export default page
