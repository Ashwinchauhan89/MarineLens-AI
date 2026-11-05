
'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Database,
  Eye,
  Layers3,
  Minus,
  Microscope,
  Pause,
  Play,
  Plus,
  Radio,
  RotateCcw,
  ThermometerSun,
  Waves,
} from 'lucide-react';
import { WaveDecoration } from './WaveDecoration';

export interface MarineLensGeoPoint {
  lat: number;
  lon: number;
}

export interface MarineLensObservation extends MarineLensGeoPoint {
  /** Sea-surface temperature anomaly in degrees Celsius. */
  anomalyC: number;
  /** Optional measured sea-surface temperature in degrees Celsius. */
  temperatureC?: number;
  /** Optional label supplied by the source. */
  label?: string;
}

/**
 * Adapter contract for data already fetched by the application.
 * Map the existing API/hook response to this shape in the parent component.
 * `currentLines` must preserve the source's vertex order.
 */
export interface MarineLensOceanData {
  source: string;
  mode?: 'live' | 'historical';
  observedAt?: string;
  observations: MarineLensObservation[];
  currentLines?: MarineLensGeoPoint[][];
}

interface ProgramBlueProps {
  /** Kept to preserve the existing parent-component integration. */
  onOpenBooking: () => void;
  oceanData?: MarineLensOceanData | null;
}

interface ProjectedPoint {
  x: number;
  y: number;
  z: number;
}

interface CameraVector {
  x: number;
  y: number;
  z: number;
}

interface GlobeSettings {
  data: MarineLensOceanData | null;
  autoRotate: boolean;
  zoom: number;
  showHeatmap: boolean;
  showCurrents: boolean;
  selectedObservationIndex: number | null;
  maxAbsoluteAnomaly: number;
  reducedMotion: boolean;
}

interface OceanGlobeProps extends GlobeSettings {
  resetSignal: number;
  onZoomChange: (nextZoom: number) => void;
  onObservationSelect: (index: number | null) => void;
  onInteractionStart: () => void;
}

const MIN_ZOOM = 0.78;
const MAX_ZOOM = 1.42;
const MAX_RENDERED_OBSERVATIONS = 240;
const MAX_RENDERED_CURRENT_LINES = 24;
const MAX_POINTS_PER_CURRENT_LINE = 120;
const PICK_RADIUS_PX = 17;
const HORIZON_EPSILON = 0.002;
const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;
const pathLengthsCache = new WeakMap<MarineLensGeoPoint[], number[]>();

// Used only while oceanData is null. These are interaction placeholders,
// not event locations, scientific observations, or measured current paths.
const DEMO_HOTSPOTS: MarineLensGeoPoint[] = [
  { lat: 23, lon: -148 },
  { lat: -18, lon: -92 },
  { lat: 4, lon: 112 },
  { lat: 38, lon: 68 },
  { lat: -37, lon: 154 },
];

// Conceptual paths for demo mode only. Direction and speed are illustrative.
const DEMO_CURRENT_LINES: MarineLensGeoPoint[][] = [
  [
    { lat: 28, lon: -165 },
    { lat: 22, lon: -145 },
    { lat: 15, lon: -125 },
    { lat: 7, lon: -105 },
    { lat: 1, lon: -85 },
  ],
  [
    { lat: -34, lon: 12 },
    { lat: -27, lon: 35 },
    { lat: -17, lon: 58 },
    { lat: -8, lon: 82 },
    { lat: 2, lon: 105 },
  ],
  [
    { lat: 42, lon: 145 },
    { lat: 32, lon: 165 },
    { lat: 19, lon: -175 },
    { lat: 8, lon: -155 },
    { lat: -3, lon: -135 },
  ],
];

// Deliberately simplified silhouettes for visual context, not a navigational basemap.
const LAND_POLYGONS: MarineLensGeoPoint[][] = [
  [
    { lat: 72, lon: -168 }, { lat: 70, lon: -140 }, { lat: 62, lon: -130 },
    { lat: 58, lon: -118 }, { lat: 50, lon: -126 }, { lat: 48, lon: -124 },
    { lat: 40, lon: -125 }, { lat: 32, lon: -117 }, { lat: 25, lon: -108 },
    { lat: 18, lon: -103 }, { lat: 15, lon: -94 }, { lat: 8, lon: -83 },
    { lat: 10, lon: -77 }, { lat: 22, lon: -80 }, { lat: 26, lon: -82 },
    { lat: 30, lon: -90 }, { lat: 30, lon: -97 }, { lat: 25, lon: -100 },
    { lat: 29, lon: -105 }, { lat: 32, lon: -112 }, { lat: 40, lon: -117 },
    { lat: 49, lon: -123 }, { lat: 55, lon: -130 }, { lat: 60, lon: -140 },
    { lat: 67, lon: -155 },
  ],
  [
    { lat: 12, lon: -81 }, { lat: 8, lon: -77 }, { lat: 2, lon: -78 },
    { lat: -5, lon: -81 }, { lat: -14, lon: -76 }, { lat: -20, lon: -70 },
    { lat: -30, lon: -71 }, { lat: -42, lon: -73 }, { lat: -55, lon: -68 },
    { lat: -53, lon: -60 }, { lat: -44, lon: -56 }, { lat: -35, lon: -53 },
    { lat: -23, lon: -43 }, { lat: -10, lon: -37 }, { lat: 0, lon: -50 },
    { lat: 8, lon: -60 }, { lat: 11, lon: -70 },
  ],
  [
    { lat: 70, lon: -10 }, { lat: 72, lon: 40 }, { lat: 68, lon: 70 },
    { lat: 72, lon: 110 }, { lat: 65, lon: 145 }, { lat: 55, lon: 160 },
    { lat: 48, lon: 145 }, { lat: 42, lon: 130 }, { lat: 35, lon: 125 },
    { lat: 30, lon: 120 }, { lat: 22, lon: 110 }, { lat: 10, lon: 105 },
    { lat: 8, lon: 95 }, { lat: 18, lon: 85 }, { lat: 25, lon: 70 },
    { lat: 30, lon: 60 }, { lat: 35, lon: 45 }, { lat: 40, lon: 30 },
    { lat: 45, lon: 20 }, { lat: 55, lon: 10 }, { lat: 60, lon: -5 },
  ],
  [
    { lat: 35, lon: -17 }, { lat: 35, lon: 10 }, { lat: 32, lon: 32 },
    { lat: 20, lon: 42 }, { lat: 10, lon: 50 }, { lat: 0, lon: 42 },
    { lat: -10, lon: 40 }, { lat: -20, lon: 36 }, { lat: -34, lon: 25 },
    { lat: -35, lon: 18 }, { lat: -28, lon: 14 }, { lat: -18, lon: 12 },
    { lat: -5, lon: 10 }, { lat: 5, lon: -5 }, { lat: 15, lon: -16 },
    { lat: 25, lon: -17 },
  ],
  [
    { lat: -10, lon: 113 }, { lat: -17, lon: 122 }, { lat: -33, lon: 115 },
    { lat: -39, lon: 146 }, { lat: -27, lon: 154 }, { lat: -18, lon: 146 },
    { lat: -11, lon: 130 },
  ],
  [
    { lat: 83, lon: -52 }, { lat: 77, lon: -20 }, { lat: 68, lon: -34 },
    { lat: 60, lon: -45 }, { lat: 65, lon: -55 }, { lat: 75, lon: -62 },
  ],
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isValidGeoPoint(value: unknown): value is MarineLensGeoPoint {
  if (!isRecord(value)) return false;
  return (
    typeof value.lat === 'number' &&
    Number.isFinite(value.lat) &&
    value.lat >= -90 &&
    value.lat <= 90 &&
    typeof value.lon === 'number' &&
    Number.isFinite(value.lon) &&
    value.lon >= -180 &&
    value.lon <= 180
  );
}

function isValidObservation(value: unknown): value is MarineLensObservation {
  if (!isValidGeoPoint(value)) return false;
  const record = value as unknown as Record<string, unknown>;
  return (
    typeof record.anomalyC === 'number' &&
    Number.isFinite(record.anomalyC) &&
    (record.temperatureC === undefined ||
      (typeof record.temperatureC === 'number' && Number.isFinite(record.temperatureC)))
  );
}

function normalizeOceanData(
  input: MarineLensOceanData | null | undefined,
): MarineLensOceanData | null {
  if (input == null) return null;

  // Runtime validation matters even when TypeScript types are present: API JSON is untrusted.
  const raw = input as unknown as Record<string, unknown>;
  const rawObservations = Array.isArray(raw.observations) ? raw.observations : [];
  const observations = rawObservations
    .filter(isValidObservation)
    .map((observation) => ({
      lat: observation.lat,
      lon: observation.lon,
      anomalyC: observation.anomalyC,
      temperatureC: observation.temperatureC,
      label: typeof observation.label === 'string'
        ? observation.label.trim().slice(0, 100) || undefined
        : undefined,
    }));

  const rawLines = Array.isArray(raw.currentLines) ? raw.currentLines : [];

  // Reject an entire malformed path. Filtering invalid vertices and joining the remainder
  // could create a geographic segment that the source never supplied.
  const currentLines = rawLines
    .filter(
      (line): line is MarineLensGeoPoint[] =>
        Array.isArray(line) && line.length >= 2 && line.every(isValidGeoPoint),
    )
    .map((line) => {
      if (line.length <= MAX_POINTS_PER_CURRENT_LINE) return line;
      // Keep the complete route shape and both endpoints while bounding per-frame work.
      return Array.from({ length: MAX_POINTS_PER_CURRENT_LINE }, (_, index) => {
        const sourceIndex = Math.round(
          (index * (line.length - 1)) / (MAX_POINTS_PER_CURRENT_LINE - 1),
        );
        return line[sourceIndex];
      });
    });

  const mode = raw.mode === 'live' || raw.mode === 'historical' ? raw.mode : undefined;
  const source = typeof raw.source === 'string' ? raw.source.trim().slice(0, 160) : '';
  const observedAt = typeof raw.observedAt === 'string' ? raw.observedAt.slice(0, 100) : undefined;

  return { source, mode, observedAt, observations, currentLines };
}

function normalizeLongitude(lon: number) {
  return ((lon + 540) % 360) - 180;
}

function toUnitVector(point: MarineLensGeoPoint): CameraVector {
  const latitude = point.lat * DEG_TO_RAD;
  const longitude = point.lon * DEG_TO_RAD;
  const cosLatitude = Math.cos(latitude);
  return {
    x: cosLatitude * Math.sin(longitude),
    y: Math.sin(latitude),
    z: cosLatitude * Math.cos(longitude),
  };
}

function vectorToGeoPoint(vector: CameraVector): MarineLensGeoPoint {
  return {
    lat: Math.atan2(vector.y, Math.hypot(vector.x, vector.z)) * RAD_TO_DEG,
    lon: normalizeLongitude(Math.atan2(vector.x, vector.z) * RAD_TO_DEG),
  };
}

/** Spherical interpolation follows the short great-circle arc across the antimeridian. */
function interpolateGreatCircle(
  start: MarineLensGeoPoint,
  end: MarineLensGeoPoint,
  progress: number,
): MarineLensGeoPoint {
  const a = toUnitVector(start);
  const b = toUnitVector(end);
  const dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
  const angle = Math.acos(dot);

  if (angle < 1e-7) return start;

  // Exactly antipodal points have no unique shortest arc. Use a stable coordinate fallback.
  if (Math.PI - angle < 1e-5) {
    return {
      lat: start.lat + (end.lat - start.lat) * progress,
      lon: normalizeLongitude(start.lon + normalizeLongitude(end.lon - start.lon) * progress),
    };
  }

  const sinAngle = Math.sin(angle);
  const weightA = Math.sin((1 - progress) * angle) / sinAngle;
  const weightB = Math.sin(progress * angle) / sinAngle;
  const vector = {
    x: weightA * a.x + weightB * b.x,
    y: weightA * a.y + weightB * b.y,
    z: weightA * a.z + weightB * b.z,
  };
  const magnitude = Math.hypot(vector.x, vector.y, vector.z) || 1;
  return vectorToGeoPoint({
    x: vector.x / magnitude,
    y: vector.y / magnitude,
    z: vector.z / magnitude,
  });
}

function angularDistance(a: MarineLensGeoPoint, b: MarineLensGeoPoint) {
  const va = toUnitVector(a);
  const vb = toUnitVector(b);
  const dot = Math.max(-1, Math.min(1, va.x * vb.x + va.y * vb.y + va.z * vb.z));
  return Math.acos(dot);
}

function pointAlongPath(points: MarineLensGeoPoint[], progress: number) {
  if (points.length < 2) return points[0];

  let lengths = pathLengthsCache.get(points);
  if (!lengths) {
    lengths = points.slice(1).map((point, index) => angularDistance(points[index], point));
    pathLengthsCache.set(points, lengths);
  }

  const totalLength = lengths.reduce((sum, length) => sum + length, 0);
  if (totalLength < 1e-8) return points[0];

  let remaining = (progress % 1) * totalLength;
  for (let index = 0; index < lengths.length; index += 1) {
    const segmentLength = lengths[index];
    if (remaining <= segmentLength || index === lengths.length - 1) {
      const segmentProgress = segmentLength > 0 ? remaining / segmentLength : 0;
      return interpolateGreatCircle(points[index], points[index + 1], segmentProgress);
    }
    remaining -= segmentLength;
  }
  return points[points.length - 1];
}

function toCameraVector(point: MarineLensGeoPoint, rotation: number, tilt: number): CameraVector {
  const latitude = point.lat * DEG_TO_RAD;
  const longitude = (point.lon + rotation) * DEG_TO_RAD;
  const worldX = Math.cos(latitude) * Math.sin(longitude);
  const worldY = Math.sin(latitude);
  const worldZ = Math.cos(latitude) * Math.cos(longitude);
  const tiltRadians = tilt * DEG_TO_RAD;
  const cosTilt = Math.cos(tiltRadians);
  const sinTilt = Math.sin(tiltRadians);

  // Rotate the sphere around the camera's horizontal axis; this is a real 3D vector rotation,
  // unlike adding a latitude offset to the input coordinate.
  return {
    x: worldX,
    y: worldY * cosTilt - worldZ * sinTilt,
    z: worldY * sinTilt + worldZ * cosTilt,
  };
}

function projectPoint(
  point: MarineLensGeoPoint,
  rotation: number,
  tilt: number,
  centerX: number,
  centerY: number,
  radius: number,
): ProjectedPoint {
  const vector = toCameraVector(point, rotation, tilt);
  return {
    x: centerX + radius * vector.x,
    y: centerY - radius * vector.y,
    z: vector.z,
  };
}

function projectPathSamples(
  points: MarineLensGeoPoint[],
  rotation: number,
  tilt: number,
  centerX: number,
  centerY: number,
  radius: number,
  samplesPerSegment: number,
): ProjectedPoint[] {
  if (points.length < 2) return [];
  if (samplesPerSegment <= 1) {
    return points.map((point) => projectPoint(point, rotation, tilt, centerX, centerY, radius));
  }

  const samples: ProjectedPoint[] = [];

  for (let index = 0; index < points.length - 1; index += 1) {
    const start = points[index];
    const end = points[index + 1];
    const firstStep = index === 0 ? 0 : 1;

    for (let step = firstStep; step <= samplesPerSegment; step += 1) {
      const point = interpolateGreatCircle(start, end, step / samplesPerSegment);
      samples.push(projectPoint(point, rotation, tilt, centerX, centerY, radius));
    }
  }

  return samples;
}

/** Draw only the visible part of a line, clipping each segment at the globe horizon. */
function drawGeoPolyline(
  ctx: CanvasRenderingContext2D,
  points: MarineLensGeoPoint[],
  rotation: number,
  tilt: number,
  centerX: number,
  centerY: number,
  radius: number,
  samplesPerSegment = 1,
) {
  const projected = projectPathSamples(
    points,
    rotation,
    tilt,
    centerX,
    centerY,
    radius,
    samplesPerSegment,
  );
  if (projected.length < 2) return;

  ctx.beginPath();
  let penDown = false;

  for (let index = 1; index < projected.length; index += 1) {
    const a = projected[index - 1];
    const b = projected[index];
    const aVisible = a.z >= HORIZON_EPSILON;
    const bVisible = b.z >= HORIZON_EPSILON;

    if (aVisible && bVisible) {
      if (!penDown) ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      penDown = true;
      continue;
    }

    if (aVisible !== bVisible) {
      const progress = (HORIZON_EPSILON - a.z) / (b.z - a.z);
      const intersection = {
        x: a.x + (b.x - a.x) * progress,
        y: a.y + (b.y - a.y) * progress,
      };

      if (aVisible) {
        if (!penDown) ctx.moveTo(a.x, a.y);
        ctx.lineTo(intersection.x, intersection.y);
        penDown = false;
      } else {
        ctx.moveTo(intersection.x, intersection.y);
        ctx.lineTo(b.x, b.y);
        penDown = true;
      }
      continue;
    }

    penDown = false;
  }

  ctx.stroke();
}

function clipPolygonToVisibleHemisphere(
  points: MarineLensGeoPoint[],
  rotation: number,
  tilt: number,
): CameraVector[] {
  const vertices = points.map((point) => toCameraVector(point, rotation, tilt));
  if (vertices.length < 3) return [];

  const intersection = (a: CameraVector, b: CameraVector): CameraVector => {
    const progress = (HORIZON_EPSILON - a.z) / (b.z - a.z);
    let x = a.x + (b.x - a.x) * progress;
    let y = a.y + (b.y - a.y) * progress;
    const planarLength = Math.hypot(x, y) || 1;
    const targetLength = Math.sqrt(1 - HORIZON_EPSILON * HORIZON_EPSILON);
    x = (x / planarLength) * targetLength;
    y = (y / planarLength) * targetLength;
    return { x, y, z: HORIZON_EPSILON };
  };

  const clipped: CameraVector[] = [];

  for (let index = 0; index < vertices.length; index += 1) {
    const current = vertices[index];
    const previous = vertices[(index + vertices.length - 1) % vertices.length];
    const currentVisible = current.z >= HORIZON_EPSILON;
    const previousVisible = previous.z >= HORIZON_EPSILON;

    if (currentVisible) {
      if (!previousVisible) clipped.push(intersection(previous, current));
      clipped.push(current);
    } else if (previousVisible) {
      clipped.push(intersection(previous, current));
    }
  }

  return clipped;
}

function drawLandPolygon(
  ctx: CanvasRenderingContext2D,
  polygon: MarineLensGeoPoint[],
  rotation: number,
  tilt: number,
  centerX: number,
  centerY: number,
  radius: number,
) {
  const clipped = clipPolygonToVisibleHemisphere(polygon, rotation, tilt);
  if (clipped.length < 3) return;

  ctx.beginPath();
  ctx.moveTo(centerX + clipped[0].x * radius, centerY - clipped[0].y * radius);

  for (let index = 1; index < clipped.length; index += 1) {
    ctx.lineTo(centerX + clipped[index].x * radius, centerY - clipped[index].y * radius);
  }

  ctx.closePath();
  ctx.fillStyle = 'rgba(84, 145, 135, 0.78)';
  ctx.fill();
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = 'rgba(184, 222, 205, 0.42)';
  ctx.stroke();
}

function drawGlobe(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  rotation: number,
  tilt: number,
  settings: GlobeSettings,
  time: number,
) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#061725';
  ctx.fillRect(0, 0, width, height);

  // Quiet background stars; their shimmer is static when reduced motion is enabled.
  for (let index = 0; index < 58; index += 1) {
    const x = ((index * 97.31) % 997) / 997 * width;
    const y = ((index * 61.73 + 23) % 991) / 991 * height;
    const shimmer = settings.reducedMotion ? 0.25 : (Math.sin(time * 0.0005 + index) + 1) * 0.11;
    ctx.fillStyle = `rgba(170, 224, 245, ${0.12 + shimmer})`;
    ctx.beginPath();
    ctx.arc(x, y, index % 9 === 0 ? 1.2 : 0.65, 0, Math.PI * 2);
    ctx.fill();
  }

  const centerX = width * 0.5;
  const centerY = height * 0.51;
  const radius = Math.min(width * 0.405, height * 0.405) * settings.zoom;

  const atmosphere = ctx.createRadialGradient(
    centerX, centerY, radius * 0.82,
    centerX, centerY, radius * 1.2,
  );
  atmosphere.addColorStop(0, 'rgba(34, 211, 238, 0)');
  atmosphere.addColorStop(0.72, 'rgba(34, 211, 238, 0.12)');
  atmosphere.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = atmosphere;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * 1.2, 0, Math.PI * 2);
  ctx.fill();

  const ocean = ctx.createRadialGradient(
    centerX - radius * 0.32,
    centerY - radius * 0.38,
    radius * 0.04,
    centerX,
    centerY,
    radius * 1.12,
  );
  ocean.addColorStop(0, '#176783');
  ocean.addColorStop(0.48, '#0b4562');
  ocean.addColorStop(0.82, '#082e49');
  ocean.addColorStop(1, '#041b30');

  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = ocean;
  ctx.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

  // Latitude and longitude graticule.
  ctx.lineWidth = 0.7;
  ctx.strokeStyle = 'rgba(155, 225, 242, 0.16)';

  for (let latitude = -60; latitude <= 60; latitude += 30) {
    const line: MarineLensGeoPoint[] = [];
    for (let longitude = -180; longitude <= 180; longitude += 5) {
      line.push({ lat: latitude, lon: longitude });
    }
    drawGeoPolyline(ctx, line, rotation, tilt, centerX, centerY, radius, 1);
  }

  for (let longitude = -180; longitude < 180; longitude += 30) {
    const line: MarineLensGeoPoint[] = [];
    for (let latitude = -88; latitude <= 88; latitude += 4) {
      line.push({ lat: latitude, lon: longitude });
    }
    drawGeoPolyline(ctx, line, rotation, tilt, centerX, centerY, radius, 1);
  }

  // Correctly clip simplified silhouettes at the horizon rather than joining
  // disconnected front-side vertices across the globe.
  for (const polygon of LAND_POLYGONS) {
    drawLandPolygon(ctx, polygon, rotation, tilt, centerX, centerY, radius);
  }

  if (settings.showHeatmap) {
    const isDemo = settings.data === null;
    const observations = settings.data?.observations ?? [];

    if (isDemo) {
      DEMO_HOTSPOTS.forEach((point, index) => {
        const projected = projectPoint(point, rotation, tilt, centerX, centerY, radius);
        if (projected.z <= HORIZON_EPSILON) return;

        const strength = 0.52 + (index % 3) * 0.12;
        const warm = index % 2 === 0;
        const color = warm ? '249, 115, 22' : '34, 211, 238';
        const glowRadius = radius * (0.035 + strength * 0.035);
        const gradient = ctx.createRadialGradient(
          projected.x, projected.y, 0,
          projected.x, projected.y, glowRadius,
        );
        gradient.addColorStop(0, `rgba(${color}, ${0.22 * strength})`);
        gradient.addColorStop(0.55, `rgba(${color}, ${0.10 * strength})`);
        gradient.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(projected.x, projected.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(projected.x, projected.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = warm ? '#fdba74' : '#a5f3fc';
        ctx.fill();
      });
    } else if (observations.length > 0) {
      const stride = Math.max(1, Math.ceil(observations.length / MAX_RENDERED_OBSERVATIONS));

      const drawObservation = (index: number) => {
        const observation = observations[index];
        if (!observation || observation.anomalyC === 0) return;

        const strength = settings.maxAbsoluteAnomaly > 0
          ? Math.abs(observation.anomalyC) / settings.maxAbsoluteAnomaly
          : 0;
        if (strength <= 0) return;

        const projected = projectPoint(observation, rotation, tilt, centerX, centerY, radius);
        if (projected.z <= HORIZON_EPSILON) return;

        const positive = observation.anomalyC > 0;
        const color = positive ? '249, 115, 22' : '34, 211, 238';
        const glowRadius = radius * (0.025 + strength * 0.045);
        const gradient = ctx.createRadialGradient(
          projected.x, projected.y, 0,
          projected.x, projected.y, glowRadius,
        );
        gradient.addColorStop(0, `rgba(${color}, ${0.22 + strength * 0.12})`);
        gradient.addColorStop(0.52, `rgba(${color}, ${0.08 + strength * 0.06})`);
        gradient.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(projected.x, projected.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(projected.x, projected.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = positive ? '#fdba74' : '#a5f3fc';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(projected.x, projected.y, 7.5, 0, Math.PI * 2);
        ctx.lineWidth = 1;
        ctx.strokeStyle = positive
          ? 'rgba(253, 186, 116, 0.48)'
          : 'rgba(165, 243, 252, 0.42)';
        ctx.stroke();

        if (index === settings.selectedObservationIndex) {
          ctx.beginPath();
          ctx.arc(projected.x, projected.y, 13, 0, Math.PI * 2);
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = '#f8fafc';
          ctx.stroke();
        }
      };

      for (let index = 0; index < observations.length; index += stride) {
        drawObservation(index);
      }

      const selectedIndex = settings.selectedObservationIndex;
      if (
        selectedIndex !== null &&
        selectedIndex >= 0 &&
        selectedIndex < observations.length &&
        selectedIndex % stride !== 0
      ) {
        drawObservation(selectedIndex);
      }
    }
  }

  if (settings.showCurrents) {
    const currentLines = settings.data === null
      ? DEMO_CURRENT_LINES
      : (settings.data.currentLines ?? []);

    currentLines.slice(0, MAX_RENDERED_CURRENT_LINES).forEach((line, index) => {
      if (line.length < 2) return;
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.38)';
      drawGeoPolyline(ctx, line, rotation, tilt, centerX, centerY, radius, 4);

      // Tracer animation follows source vertex order; it is not a physical velocity estimate.
      if (!settings.reducedMotion) {
        const progress = (time * 0.000035 + index * 0.23) % 1;
        const particlePoint = pointAlongPath(line, progress);
        const particle = projectPoint(particlePoint, rotation, tilt, centerX, centerY, radius);

        if (particle.z > HORIZON_EPSILON) {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = '#a5f3fc';
          ctx.shadowColor = '#22d3ee';
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
    });
  }

  const sheen = ctx.createLinearGradient(
    centerX - radius, centerY - radius,
    centerX + radius, centerY + radius,
  );
  sheen.addColorStop(0, 'rgba(255,255,255,0.08)');
  sheen.addColorStop(0.38, 'rgba(255,255,255,0.012)');
  sheen.addColorStop(1, 'rgba(0,8,24,0.25)');
  ctx.fillStyle = sheen;
  ctx.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(125, 220, 245, 0.62)';
  ctx.lineWidth = 1.15;
  ctx.stroke();
}

function formatObservedAt(value?: string) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

function OceanGlobe({
  data,
  autoRotate,
  zoom,
  resetSignal,
  showHeatmap,
  showCurrents,
  selectedObservationIndex,
  maxAbsoluteAnomaly,
  reducedMotion,
  onZoomChange,
  onObservationSelect,
  onInteractionStart,
}: OceanGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotationRef = useRef(0);
  const tiltRef = useRef(0);
  const draggingRef = useRef(false);
  const gestureRef = useRef({
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    moved: false,
  });
  const invalidateRef = useRef<() => void>(() => undefined);

  const settingsRef = useRef<GlobeSettings>({
    data,
    autoRotate,
    zoom,
    showHeatmap,
    showCurrents,
    selectedObservationIndex,
    maxAbsoluteAnomaly,
    reducedMotion,
  });

  settingsRef.current = {
    data,
    autoRotate,
    zoom,
    showHeatmap,
    showCurrents,
    selectedObservationIndex,
    maxAbsoluteAnomaly,
    reducedMotion,
  };

  useEffect(() => {
    rotationRef.current = 0;
    tiltRef.current = 0;
    invalidateRef.current();
  }, [resetSignal]);

  useEffect(() => {
    if (selectedObservationIndex === null || !data) {
      invalidateRef.current();
      return;
    }

    const selected = data.observations[selectedObservationIndex];
    if (!selected) return;

    // Center the selected observation on the visible hemisphere.
    rotationRef.current = normalizeLongitude(-selected.lon);
    tiltRef.current = Math.max(-85, Math.min(85, selected.lat));
    invalidateRef.current();
  }, [selectedObservationIndex, data]);

  useEffect(() => {
    invalidateRef.current();
  }, [data, autoRotate, zoom, showHeatmap, showCurrents, maxAbsoluteAnomaly, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;

    let frameId = 0;
    let width = 1;
    let height = 1;
    let lastFrameTime = 0;
    let isInViewport = true;
    let isDocumentVisible = !document.hidden;
    let disposed = false;

    const scheduleRender = () => {
      if (disposed || !isInViewport || !isDocumentVisible || frameId !== 0) return;
      frameId = window.requestAnimationFrame(render);
    };

    const cancelRender = () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const render = (time: number) => {
      frameId = 0;
      if (disposed || !isInViewport || !isDocumentVisible) return;

      const settings = settingsRef.current;
      const delta = lastFrameTime ? Math.min(time - lastFrameTime, 40) : 16;
      lastFrameTime = time;

      if (!settings.reducedMotion && settings.autoRotate && !draggingRef.current) {
        rotationRef.current = (rotationRef.current + delta * 0.00072) % 360;
      }

      drawGlobe(
        context,
        width,
        height,
        rotationRef.current,
        tiltRef.current,
        settings,
        settings.reducedMotion ? 0 : time,
      );

      const lineCount = settings.data === null
        ? DEMO_CURRENT_LINES.length
        : (settings.data.currentLines?.length ?? 0);

      const shouldAnimate = !settings.reducedMotion && (
        (settings.autoRotate && !draggingRef.current) ||
        (settings.showCurrents && lineCount > 0)
      );

      if (shouldAnimate) scheduleRender();
    };

    invalidateRef.current = scheduleRender;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);

      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      scheduleRender();
    };

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(resize)
      : null;

    if (resizeObserver) resizeObserver.observe(canvas);
    else window.addEventListener('resize', resize);

    const intersectionObserver = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver((entries) => {
          isInViewport = entries.some((entry) => entry.isIntersecting);
          if (isInViewport) {
            lastFrameTime = 0;
            scheduleRender();
          } else {
            cancelRender();
          }
        }, { threshold: 0.01 })
      : null;

    intersectionObserver?.observe(canvas);

    const handleVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      if (isDocumentVisible) {
        lastFrameTime = 0;
        scheduleRender();
      } else {
        cancelRender();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    resize();
    scheduleRender();

    return () => {
      disposed = true;
      cancelRender();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      if (!resizeObserver) window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      invalidateRef.current = () => undefined;
    };
  }, []);

  const pickObservation = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const settings = settingsRef.current;
    if (!settings.data || !settings.showHeatmap) return null;

    const observations = settings.data.observations;
    if (observations.length === 0) return null;

    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.width * 0.5;
    const centerY = rect.height * 0.51;
    const radius = Math.min(rect.width * 0.405, rect.height * 0.405) * settings.zoom;
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;
    const stride = Math.max(1, Math.ceil(observations.length / MAX_RENDERED_OBSERVATIONS));

    let closestIndex: number | null = null;
    let closestDistance = PICK_RADIUS_PX;

    for (let index = 0; index < observations.length; index += stride) {
      if (observations[index].anomalyC === 0) continue;

      const projected = projectPoint(
        observations[index],
        rotationRef.current,
        tiltRef.current,
        centerX,
        centerY,
        radius,
      );

      if (projected.z <= HORIZON_EPSILON) continue;

      const distance = Math.hypot(projected.x - pointerX, projected.y - pointerY);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    }

    return closestIndex;
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.button !== 0) return;

    draggingRef.current = true;
    gestureRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      moved: false,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current || gestureRef.current.pointerId !== event.pointerId) return;

    const gesture = gestureRef.current;
    const deltaX = event.clientX - gesture.lastX;
    const deltaY = event.clientY - gesture.lastY;
    gesture.lastX = event.clientX;
    gesture.lastY = event.clientY;

    if (Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY) > 4) {
      if (!gesture.moved) onInteractionStart();
      gesture.moved = true;
    }

    rotationRef.current = (rotationRef.current + deltaX * 0.42 + 360) % 360;
    tiltRef.current = Math.max(-85, Math.min(85, tiltRef.current - deltaY * 0.32));
    invalidateRef.current();
  };

  const finishPointer = (
    event: React.PointerEvent<HTMLCanvasElement>,
    allowPick: boolean,
  ) => {
    const gesture = gestureRef.current;
    if (gesture.pointerId !== event.pointerId) return;

    const wasClick = !gesture.moved;
    draggingRef.current = false;
    gestureRef.current.pointerId = -1;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (allowPick && wasClick) {
      const index = pickObservation(event);
      if (index !== null) onObservationSelect(index);
    }

    invalidateRef.current();
  };

  const handleWheel = (event: React.WheelEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    const next = settingsRef.current.zoom - event.deltaY * 0.001;
    onZoomChange(Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, next)));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLCanvasElement>) => {
    if (event.key === 'ArrowLeft') {
      rotationRef.current = (rotationRef.current - 8 + 360) % 360;
    } else if (event.key === 'ArrowRight') {
      rotationRef.current = (rotationRef.current + 8) % 360;
    } else if (event.key === 'ArrowUp') {
      tiltRef.current = Math.min(85, tiltRef.current + 5);
    } else if (event.key === 'ArrowDown') {
      tiltRef.current = Math.max(-85, tiltRef.current - 5);
    } else if (event.key === '+' || event.key === '=') {
      onZoomChange(Math.min(MAX_ZOOM, settingsRef.current.zoom + 0.08));
    } else if (event.key === '-') {
      onZoomChange(Math.max(MIN_ZOOM, settingsRef.current.zoom - 0.08));
    } else if (event.key === 'Home') {
      rotationRef.current = 0;
      tiltRef.current = 0;
      onZoomChange(1);
    } else {
      return;
    }

    event.preventDefault();
    invalidateRef.current();
  };

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full cursor-grab touch-none outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-200"
      role="application"
      aria-label="Interactive ocean globe. Drag to rotate. Click a visible observation marker to inspect it. Use the wheel or plus and minus keys to zoom, and arrow keys to move the globe. Press Home to reset the view."
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(event) => finishPointer(event, true)}
      onPointerCancel={(event) => finishPointer(event, false)}
      onLostPointerCapture={() => {
        draggingRef.current = false;
        gestureRef.current.pointerId = -1;
        invalidateRef.current();
      }}
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
    />
  );
}

export function ProgramBlue({ onOpenBooking, oceanData = null }: ProgramBlueProps) {
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showCurrents, setShowCurrents] = useState(true);
  const [selectedObservationIndex, setSelectedObservationIndex] = useState<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener?.('change', updatePreference);

    return () => mediaQuery.removeEventListener?.('change', updatePreference);
  }, []);

  const safeOceanData = useMemo(() => normalizeOceanData(oceanData), [oceanData]);
  const observations = safeOceanData?.observations ?? [];
  const currentLines = safeOceanData?.currentLines ?? [];
  const hasPayload = safeOceanData !== null;
  const hasUsableRecords = observations.length > 0 || currentLines.length > 0;
  const hasIdentifiedSource = Boolean(safeOceanData?.source);
  const observedAtLabel = formatObservedAt(safeOceanData?.observedAt);

  const maxAbsoluteAnomaly = observations.reduce(
    (maximum, observation) => Math.max(maximum, Math.abs(observation.anomalyC)),
    0,
  );

  const selectedObservation = selectedObservationIndex === null
    ? null
    : observations[selectedObservationIndex] ?? null;

  const dataState = !hasPayload
    ? 'demo'
    : !hasUsableRecords
      ? 'empty'
      : safeOceanData?.mode === 'live' && hasIdentifiedSource
        ? 'source-live'
        : safeOceanData?.mode === 'historical'
          ? 'historical'
          : 'connected';

  const statusLabel = dataState === 'connected' && !hasIdentifiedSource
    ? 'Source not identified'
    : {
        demo: 'Illustrative demo',
        empty: 'No usable records',
        'source-live': 'Source-declared live mode',
        historical: 'Historical payload',
        connected: 'Connected payload',
      }[dataState];

  const attributedPayload = hasUsableRecords && hasIdentifiedSource;
  const sourceName = safeOceanData?.source || 'Source not identified';

  useEffect(() => {
    if (selectedObservationIndex !== null && selectedObservationIndex >= observations.length) {
      setSelectedObservationIndex(null);
    }
  }, [observations.length, selectedObservationIndex]);

  const changeZoom = (nextZoom: number) => {
    setZoom(Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom)));
  };

  const selectObservation = (index: number | null) => {
    setSelectedObservationIndex(index);
    if (index !== null) setAutoRotate(false);
  };

  const resetGlobe = () => {
    changeZoom(1);
    setSelectedObservationIndex(null);
    setResetSignal((current) => current + 1);
  };

  return (
    <section
      id="conservation"
      aria-labelledby="program-blue-heading"
      className="relative isolate overflow-hidden bg-[#041725] text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-48 top-20 h-[30rem] w-[30rem] rounded-full bg-cyan-500/[0.07] blur-[120px]" />
        <div className="absolute -right-48 top-[36rem] h-[34rem] w-[34rem] rounded-full bg-blue-500/[0.08] blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-24 sm:px-8 sm:pb-28 sm:pt-28 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
          <div className="max-w-xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-200/[0.06] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.8)]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-100 sm:text-xs">
                MarineLens AI · Ocean intelligence
              </span>
            </div>

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300/80">
              Explore a changing ocean
            </p>

            <h2
              id="program-blue-heading"
              className="text-4xl font-semibold leading-[1.07] tracking-tight sm:text-5xl lg:text-[3.65rem]"
            >
              The ocean is dynamic.
              <span className="mt-2 block text-cyan-300">Explore its signals.</span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-300 sm:text-lg">
              Rotate the globe, inspect supplied ocean observations, and explore the workflows
              behind marine heatwave analysis. The visual layers distinguish source-provided
              information from the clearly labelled interactive demo.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/overview"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-[#062033] transition hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 focus-visible:ring-offset-2 focus-visible:ring-offset-[#041725]"
              >
                Explore platform <ArrowUpRight size={16} aria-hidden="true" />
              </Link>

              <Link
                href="/detection"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-200/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 focus-visible:ring-offset-2 focus-visible:ring-offset-[#041725]"
              >
                Heatwave detection <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Eye size={15} className="text-cyan-300" /> Interactive exploration
              </span>
              <span className="inline-flex items-center gap-2">
                <Microscope size={15} className="text-cyan-300" /> Scientific context
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-cyan-100/15 bg-[#061725] shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
              <div className="absolute inset-x-0 top-0 z-20 flex flex-wrap items-start justify-between gap-3 p-4 sm:p-5">
                <div className="rounded-xl border border-white/10 bg-[#061725]/75 px-3 py-2 backdrop-blur-md">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                    MarineLens Explorer
                  </p>
                  <p className="mt-1 text-xs text-slate-200">Global ocean view</p>
                </div>

                <div
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[9px] font-bold uppercase tracking-[0.12em] backdrop-blur-md ${
                    attributedPayload
                      ? 'border-emerald-300/25 bg-emerald-950/65 text-emerald-200'
                      : 'border-amber-200/25 bg-amber-950/65 text-amber-100'
                  }`}
                  aria-live="polite"
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${
                    attributedPayload ? 'bg-emerald-300' : 'bg-amber-300'
                  }`} />
                  {statusLabel}
                </div>
              </div>

              <div className="relative h-[390px] sm:h-[500px] lg:h-[570px]">
                <OceanGlobe
                  data={safeOceanData}
                  autoRotate={autoRotate}
                  zoom={zoom}
                  resetSignal={resetSignal}
                  showHeatmap={showHeatmap}
                  showCurrents={showCurrents}
                  selectedObservationIndex={selectedObservationIndex}
                  maxAbsoluteAnomaly={maxAbsoluteAnomaly}
                  reducedMotion={prefersReducedMotion}
                  onZoomChange={changeZoom}
                  onObservationSelect={selectObservation}
                  onInteractionStart={() => setAutoRotate(false)}
                />

                <div className="pointer-events-none absolute bottom-[4.5rem] left-3 z-10 max-w-[170px] rounded-xl border border-white/10 bg-[#061725]/80 px-3 py-2.5 backdrop-blur-md sm:bottom-5 sm:left-5 sm:max-w-[195px]">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-300">
                    Explore the globe
                  </p>
                  <p className="mt-1 text-[10px] leading-5 text-slate-300">
                    {observations.length > 0
                      ? 'Drag to rotate · Click a marker · Scroll to zoom'
                      : 'Drag to rotate · Scroll to zoom'}
                  </p>
                </div>

                <div className="absolute bottom-4 right-3 z-20 flex items-center gap-1 sm:bottom-5 sm:right-5 sm:gap-1.5">
                  <button
                    type="button"
                    onClick={() => changeZoom(zoom - 0.12)}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-[#061725]/85 text-white backdrop-blur transition hover:border-cyan-200/50 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Minus size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => changeZoom(zoom + 0.12)}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Zoom in"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-[#061725]/85 text-white backdrop-blur transition hover:border-cyan-200/50 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Plus size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setAutoRotate((current) => !current)}
                    disabled={prefersReducedMotion}
                    aria-pressed={autoRotate && !prefersReducedMotion}
                    aria-label={autoRotate ? 'Pause automatic rotation' : 'Start automatic rotation'}
                    title={prefersReducedMotion ? 'Automatic motion is disabled by your system preference' : undefined}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-[#061725]/85 text-white backdrop-blur transition hover:border-cyan-200/50 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {autoRotate && !prefersReducedMotion ? <Pause size={14} /> : <Play size={14} />}
                  </button>

                  <button
                    type="button"
                    onClick={resetGlobe}
                    aria-label="Reset globe view"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-[#061725]/85 text-white backdrop-blur transition hover:border-cyan-200/50 hover:text-cyan-200"
                  >
                    <RotateCcw size={14} />
                  </button>
                </div>
              </div>

              <div className="relative z-20 border-t border-white/10 bg-[#081e2e]/95 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      Visualization layers
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      Toggle visual layers on the globe
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      aria-pressed={showHeatmap}
                      onClick={() => setShowHeatmap((value) => !value)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-semibold transition ${
                        showHeatmap
                          ? 'border-orange-300/30 bg-orange-300/10 text-orange-100'
                          : 'border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full bg-orange-300" /> Heat Layer
                    </button>

                    <button
                      type="button"
                      aria-pressed={showCurrents}
                      onClick={() => setShowCurrents((value) => !value)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-semibold transition ${
                        showCurrents
                          ? 'border-cyan-300/30 bg-cyan-300/10 text-cyan-100'
                          : 'border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full bg-cyan-300" /> Current paths
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-start justify-between gap-2 border-t border-white/[0.07] pt-3 text-[10px] text-slate-500">
                  <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-orange-300" /> Positive anomaly
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-cyan-300" /> Negative anomaly
                    </span>
                  </span>
                  <span className="max-w-sm leading-5">
                    Relative to the loaded values only; this overlay is not an MHW classification.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
                <div className="flex items-center gap-2 text-cyan-300">
                  <Database size={15} />
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em]">Data provenance</p>
                </div>

                {hasPayload ? (
                  <>
                    <p className="mt-2 truncate text-sm font-medium text-white" title={sourceName}>
                      {sourceName}
                    </p>
                    <p className="mt-1 text-[10px] leading-5 text-slate-400">
                      {observedAtLabel
                        ? `Source timestamp: ${observedAtLabel}`
                        : 'A valid source timestamp is not available.'}
                    </p>
                    <p className="mt-1 text-[10px] leading-5 text-slate-500">
                      {safeOceanData?.mode ? `Source mode: ${safeOceanData.mode}. ` : ''}
                      Freshness is not independently verified by this component.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-2 text-sm font-medium text-white">Explanatory demo layer</p>
                    <p className="mt-1 text-[10px] leading-5 text-slate-400">
                      Markers and paths demonstrate interactions; they are not measurements or event locations.
                    </p>
                  </>
                )}
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
                <div className="flex items-center gap-2 text-cyan-300">
                  <Activity size={15} />
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em]">Data summary</p>
                </div>

                {hasPayload ? (
                  <div className="mt-2 flex flex-wrap items-end gap-x-6 gap-y-2">
                    <div>
                      <p className="text-2xl font-semibold tabular-nums text-white">{observations.length}</p>
                      <p className="text-[10px] text-slate-400">Valid observations</p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold tabular-nums text-white">{currentLines.length}</p>
                      <p className="text-[10px] text-slate-400">Current paths</p>
                    </div>
                    {maxAbsoluteAnomaly > 0 && (
                      <div>
                        <p className="text-2xl font-semibold tabular-nums text-white">
                          {maxAbsoluteAnomaly.toFixed(2)}°C
                        </p>
                        <p className="text-[10px] text-slate-400">Largest absolute anomaly</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="mt-2 text-xs leading-6 text-slate-300">
                    Demo mode is active. No scientific metrics are generated from the illustrative markers.
                  </p>
                )}

                {hasPayload && !hasUsableRecords && (
                  <p className="mt-2 text-[10px] leading-5 text-amber-100/80">
                    The payload contains no valid records. Demo overlays are not substituted.
                  </p>
                )}
              </div>
            </div>

            {hasPayload && observations.length > 0 && (
              <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-white/[0.025]">
                <div className="border-b border-white/10 px-4 py-3">
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    Observation records · select one to focus the globe
                  </p>
                </div>

                <div className="grid divide-y divide-white/[0.07] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {observations.slice(0, 6).map((item, index) => (
                    <button
                      key={`${item.lat}-${item.lon}-${index}`}
                      type="button"
                      onClick={() => selectObservation(index)}
                      aria-pressed={selectedObservationIndex === index}
                      className={`w-full px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-200 ${
                        selectedObservationIndex === index ? 'bg-cyan-300/[0.09]' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <p className="truncate text-xs font-medium text-white">
                        {item.label || `Observation ${index + 1}`}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {item.lat.toFixed(2)}°, {item.lon.toFixed(2)}°
                      </p>
                      <p className="mt-2 text-sm font-semibold tabular-nums text-cyan-200">
                        {item.anomalyC > 0 ? '+' : ''}{item.anomalyC.toFixed(2)}°C anomaly
                      </p>
                      {typeof item.temperatureC === 'number' && (
                        <p className="mt-1 text-[10px] text-slate-400">
                          SST: {item.temperatureC.toFixed(2)}°C
                        </p>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedObservation && (
              <div
                className="mt-3 rounded-xl border border-cyan-200/20 bg-cyan-300/[0.055] p-4"
                role="status"
                aria-live="polite"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                      Selected source observation
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {selectedObservation.label || 'Ocean observation'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedObservationIndex(null)}
                    className="rounded-md px-2 py-1 text-xs text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
                  >
                    Clear selection
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.14em] text-slate-500">Coordinates</p>
                    <p className="mt-1 text-xs tabular-nums text-slate-200">
                      {selectedObservation.lat.toFixed(3)}°, {selectedObservation.lon.toFixed(3)}°
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.14em] text-slate-500">Temperature anomaly</p>
                    <p className="mt-1 text-xs font-semibold tabular-nums text-cyan-100">
                      {selectedObservation.anomalyC > 0 ? '+' : ''}{selectedObservation.anomalyC.toFixed(2)}°C
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.14em] text-slate-500">Sea-surface temperature</p>
                    <p className="mt-1 text-xs tabular-nums text-slate-200">
                      {typeof selectedObservation.temperatureC === 'number'
                        ? `${selectedObservation.temperatureC.toFixed(2)}°C`
                        : 'Not supplied'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {hasPayload && showHeatmap && observations.length === 0 && (
              <p className="mt-2 text-[10px] text-slate-500">
                No valid temperature-anomaly observations were supplied. The anomaly layer remains empty.
              </p>
            )}

            {hasPayload && showCurrents && currentLines.length === 0 && (
              <p className="mt-2 text-[10px] text-slate-500">
                No valid current-flow paths were supplied. The current layer remains empty.
              </p>
            )}

            {hasPayload && currentLines.length > 0 && showCurrents && (
              <p className="mt-2 text-[10px] leading-5 text-slate-500">
                Current-line direction follows source vertex order. Particle pace is illustrative because velocity is not included in this data contract. Up to {MAX_RENDERED_CURRENT_LINES} paths are drawn at once, with long paths sampled for rendering.
              </p>
            )}

            {hasPayload && !hasIdentifiedSource && (
              <p className="mt-2 text-[10px] leading-5 text-amber-100/75">
                Records were supplied without a source name. Add source attribution in the parent data adapter before presenting this payload as verified provenance.
              </p>
            )}

            {!hasPayload && (
              <p className="mt-2 text-[10px] leading-5 text-amber-100/75">
                Demo disclaimer: all hotspots and paths are illustrative. They do not represent satellite observations, measured ocean currents, or actual marine heatwave events.
              </p>
            )}

            <p className="mt-2 text-[10px] leading-5 text-slate-500">
              Globe geometry is stylized for exploration and is not a navigational map. SST anomaly overlays do not calculate or classify marine heatwaves.
            </p>
          </div>
        </div>

        <div className="mt-24 border-t border-white/10 pt-12 sm:mt-32 sm:pt-16">
          <div className="mb-9 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
              Continue the investigation
            </p>
            <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              From global context to focused analysis.
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Use the existing MarineLens modules to explore historical conditions, detection workflows, and forecast information in more detail.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {[
              {
                number: '01',
                title: 'Explore historical conditions',
                text: 'Investigate past ocean conditions and changes through the historical module.',
                href: '/historical',
                icon: Eye,
                action: 'Open historical data',
              },
              {
                number: '02',
                title: 'Detect marine heatwaves',
                text: 'Move into the platform detection workflow to investigate marine heatwave events.',
                href: '/detection',
                icon: ThermometerSun,
                action: 'Open detection',
              },
              {
                number: '03',
                title: 'Explore forecasts',
                text: 'Continue into forecast information and investigate what the platform makes available.',
                href: '/forecast',
                icon: Activity,
                action: 'Open forecasts',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className="group flex min-h-[255px] flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition hover:border-cyan-200/30 hover:bg-cyan-200/[0.045] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.16em] text-cyan-300/80">/ {item.number}</span>
                    <Icon size={20} strokeWidth={1.5} className="text-cyan-300" aria-hidden="true" />
                  </div>
                  <h4 className="mt-8 text-xl font-semibold text-white">{item.title}</h4>
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">{item.text}</p>
                  <Link
                    href={item.href}
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
                  >
                    {item.action} <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-16 grid gap-6 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:grid-cols-3 sm:p-8">
          <Link
            href="/data-sources"
            className="group flex items-start gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
          >
            <Database size={19} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold text-white">Data sources</span>
              <span className="mt-1 block text-xs leading-5 text-slate-400">Understand where platform data comes from.</span>
            </span>
            <ArrowUpRight size={14} className="ml-auto text-slate-500 transition group-hover:text-cyan-200" aria-hidden="true" />
          </Link>

          <Link
            href="/indicators"
            className="group flex items-start gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
          >
            <Layers3 size={19} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold text-white">Ecosystem indicators</span>
              <span className="mt-1 block text-xs leading-5 text-slate-400">Explore indicators for marine context.</span>
            </span>
            <ArrowUpRight size={14} className="ml-auto text-slate-500 transition group-hover:text-cyan-200" aria-hidden="true" />
          </Link>

          <Link
            href="/monitor"
            className="group flex items-start gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
          >
            <Radio size={19} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold text-white">Monitoring workspace</span>
              <span className="mt-1 block text-xs leading-5 text-slate-400">Continue into the monitoring experience.</span>
            </span>
            <ArrowUpRight size={14} className="ml-auto text-slate-500 transition group-hover:text-cyan-200" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative mt-16 overflow-hidden rounded-3xl border border-cyan-100/15 bg-gradient-to-br from-[#0c3b51] via-[#0a2d42] to-[#092236] p-7 sm:mt-20 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-28 h-72 w-72 rounded-full border border-cyan-200/10"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                <Waves size={15} aria-hidden="true" /> MarineLens AI
              </div>
              <h3 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                Turn ocean data into a clearer picture.
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                Explore the platform, examine available information, and follow the analytical workflows behind marine heatwave investigation.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/overview"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-[#062033] transition hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a2d42]"
              >
                Enter MarineLens <ArrowUpRight size={16} aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-200/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a2d42]"
              >
                Request a walkthrough <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none">
        <WaveDecoration />
      </div>
    </section>
  );
}
