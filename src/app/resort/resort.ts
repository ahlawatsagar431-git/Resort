import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimationDirective } from '../scroll-animation.directive';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-resort',
  standalone: true,
  imports: [CommonModule, ScrollAnimationDirective, RouterLink],
  templateUrl: './resort.html',
  styleUrl: './resort.scss'
})
export class ResortComponent {
  reviews = [
    {
      quote: "News write-ups offer a great way to let clients know about new products and services, events, awards, and more.",
      author: "Traveler's Post"
    },
    {
      quote: "News write-ups offer a great way to let clients know about new products and services, events, awards, and more.",
      author: "Luxe Travels"
    },
    {
      quote: "News write-ups offer a great way to let clients know about new products and services, events, awards, and more.",
      author: "City Journal"
    },
    {
      quote: "News write-ups offer a great way to let clients know about new products and services, events, awards, and more.",
      author: "Escape Magazine"
    },
    {
      quote: "News write-ups offer a great way to let clients know about new products and services, events, awards, and more.",
      author: "Worldwide Explorer Journal"
    },
    {
      quote: "News write-ups offer a great way to let clients know about new products and services, events, awards, and more.",
      author: "Travel Weekly"
    }
  ];

  rooms = [
    {
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=800&auto=format&fit=crop',
      adults: 2,
      child: '1 child below 7',
      title: 'Deluxe Room',
      price: 189
    },
    {
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop',
      adults: 2,
      child: '1 child below 7',
      title: 'Deluxe Sea View',
      price: 209
    },
    {
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop',
      adults: 2,
      child: '1 child below 7',
      title: 'Premier City View',
      price: 209
    },
    {
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=800&auto=format&fit=crop',
      adults: 4,
      child: '2 children below 7',
      title: 'The Grand Family Suite',
      price: 399
    },
    {
      image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=800&auto=format&fit=crop',
      adults: 2,
      child: '2 children below 7',
      title: 'Executive Suite',
      price: 319
    },
    {
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800&auto=format&fit=crop',
      adults: 4,
      child: 'No children',
      title: 'The Grand Penthouse',
      price: 599
    }
  ];

  promos = [
    {
      title: '10% OFF YOUR STAY',
      desc: 'Use the code:GRAND10. New client offer. Valid until December 31, 2030.',
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'COMPLIMENTARY BREAKFAST',
      desc: 'Book 2 nights or more and enjoy breakfast at our expense. Valid until December 31, 2030.',
      image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=800&auto=format&fit=crop'
    }
  ];
}
