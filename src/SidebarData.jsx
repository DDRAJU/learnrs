import React from 'react';
import { FaHome, FaInfoCircle, FaEnvelope } from 'react-icons/fa'; // Example icons

export const SidebarData = [
  {
    title: 'Profile',
    icon: <FaHome />,
    link: '/profile',
  },
  {
    title: 'Contact',
    icon: <FaInfoCircle />,
    link: '/contact',
  },
  {
    title: 'Help',
    icon: <FaEnvelope />,
    link: '/help',
  },
];