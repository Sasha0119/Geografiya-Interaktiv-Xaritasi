/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Country {
  id: string;
  name: string;
  capital: string;
  population: number;
  continentId: string;
  continentName: string;
  area: number; // km²
  language: string;
  flag: string;
  x: number; // 0-100 SVG coordinate
  y: number; // 0-100 SVG coordinate
  funFact: string;
  imageUrl: string;
}

export interface Continent {
  id: string;
  name: string;
  countriesCount: number;
  population: string;
  area: string;
  highestPoint: string;
  longestRiver: string;
  description: string;
  color: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface GeographyFact {
  id: number;
  title: string;
  category: 'Yer' | 'Okean' | 'Togʻlar' | 'Iqlim' | 'Gʻaroyibot';
  text: string;
  icon: string;
}
