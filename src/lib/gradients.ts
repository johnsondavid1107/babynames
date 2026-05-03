import { hashString } from './shuffle';

const GRADIENTS = [
  ['#fde2e4', '#fad2e1', '#e2c2f5'],
  ['#ffe5ec', '#ffc2d4', '#ff9eb7'],
  ['#fef6e4', '#f3d2c1', '#f582ae'],
  ['#fff1e6', '#fde2e4', '#cddafd'],
  ['#e0bbe4', '#957dad', '#d291bc'],
  ['#fce1e4', '#daeaf6', '#c1c8e4'],
  ['#fde4cf', '#ffd6a5', '#ffadad'],
  ['#f1e3ff', '#dcd3ff', '#cdb4db'],
  ['#ffd6e0', '#ffeaa7', '#fab1a0'],
  ['#e9d8fd', '#fbb6ce', '#f6ad55'],
  ['#fff0f3', '#ffccd5', '#ffb3c1'],
  ['#fef9c3', '#fbcfe8', '#e9d5ff'],
];

export function gradientFor(id: string): string {
  const idx = hashString(id) % GRADIENTS.length;
  const [a, b, c] = GRADIENTS[idx];
  return `linear-gradient(135deg, ${a} 0%, ${b} 50%, ${c} 100%)`;
}
