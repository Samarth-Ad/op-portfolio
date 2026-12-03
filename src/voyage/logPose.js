import {berth} from './navigation.js';
import {stops} from './ports.js';

export function logPoseReadings(ship, destination) {
  const readings = stops.map(port => {
    const target = berth(port);
    const dx = target.x - ship.x, dz = target.z - ship.z;
    const distance = Math.hypot(dx, dz);
    const degrees = (Math.atan2(dx, dz) - ship.a) * 180 / Math.PI;
    const angle = ((degrees % 360) + 540) % 360 - 180;
    return {port, distance, angle, arrived: distance < 2.15};
  });
  const primary = readings.find(reading => reading.port === destination) || readings[0];
  const others = readings.filter(reading => reading !== primary).sort((a,b) => a.distance - b.distance);
  return [primary, ...others.slice(0,2)];
}

export function describeBearing({angle, arrived}) {
  if (arrived) return 'At berth';
  const degrees = Math.round(Math.abs(angle));
  if (degrees <= 2) return 'Ahead';
  if (degrees >= 178) return 'Astern';
  return degrees + '° ' + (angle < 0 ? 'port' : 'starboard');
}
