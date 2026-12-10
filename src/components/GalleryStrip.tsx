"use client";
import React from 'react';

const galleryImages = [
{
  src: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&q=75',
  alt: 'MEDIFEED broiler chickens in a modern poultry facility'
},
{
  src: '/assets/images/Alimentation-poulets-de-chair-Soproda-Poultry-Feed-1790083277717.png',
  alt: 'MEDIFEED laying hens producing eggs in a free-range farm'
},
{
  src: 'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=400&q=75',
  alt: 'MEDIFEED dairy cows in a modern milking facility'
},
{
  src: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=400&q=75',
  alt: 'MEDIFEED beef cattle in a fattening feedlot'
},
{
  src: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=400&q=75',
  alt: 'MEDIFEED feed manufacturing plant and production line'
}];


export default function GalleryStrip() {
  return (
    <section className="py-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {galleryImages?.map((img, i) =>
          <div
            key={i}
            className="flex-shrink-0 w-52 h-36 rounded-xl overflow-hidden group cursor-pointer">
            
              <img
              src={img?.src}
              alt={img?.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            
            </div>
          )}
        </div>
      </div>
    </section>);

}