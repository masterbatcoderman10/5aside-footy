type VerticalZone = 'forward' | 'mid' | 'defense' | 'goalie';
type HorizontalZone = 'left' | 'center' | 'right';

export interface ParsedPosition {
  horizontal: HorizontalZone;
  vertical: VerticalZone;
}

export const PITCH_VIEWBOX = {
  width: 100,
  height: 150,
  insetX: 2,
  insetY: 2,
};

export const PITCH_OVERLAY_INSET_PCT = {
  x: (PITCH_VIEWBOX.insetX / PITCH_VIEWBOX.width) * 100,
  y: (PITCH_VIEWBOX.insetY / PITCH_VIEWBOX.height) * 100,
};

export const ZONE_Y: Record<VerticalZone, number> = {
  forward: 15,
  mid: 38,
  defense: 61,
  goalie: 85,
};

export const ZONE_X: Record<HorizontalZone, number> = {
  left: 22,
  center: 50,
  right: 78,
};

export function parsePosition(position: string): ParsedPosition {
  const normalized = position.trim().toLowerCase();
  const compact = normalized.replace(/[\s-]/g, '');

  if (compact === 'goalie' || compact === 'goalkeeper' || compact === 'gk') {
    return { horizontal: 'center', vertical: 'goalie' };
  }

  const shorthandMap: Record<string, ParsedPosition> = {
    lf: { horizontal: 'left', vertical: 'forward' },
    cf: { horizontal: 'center', vertical: 'forward' },
    rf: { horizontal: 'right', vertical: 'forward' },
    lm: { horizontal: 'left', vertical: 'mid' },
    cm: { horizontal: 'center', vertical: 'mid' },
    rm: { horizontal: 'right', vertical: 'mid' },
    ld: { horizontal: 'left', vertical: 'defense' },
    cd: { horizontal: 'center', vertical: 'defense' },
    rd: { horizontal: 'right', vertical: 'defense' },
  };

  if (shorthandMap[compact]) {
    return shorthandMap[compact];
  }

  let horizontal: HorizontalZone = 'center';
  if (normalized.includes('left')) horizontal = 'left';
  if (normalized.includes('right')) horizontal = 'right';

  let vertical: VerticalZone = 'mid';
  if (normalized.includes('forward') || normalized.includes('fwd')) vertical = 'forward';
  if (normalized.includes('defense') || normalized.includes('def')) vertical = 'defense';
  if (normalized.includes('goalie') || normalized.includes('gk')) vertical = 'goalie';

  return { horizontal, vertical };
}

export function getZoneBounds(position: string): { x: number; y: number; width: number; height: number } {
  const { horizontal, vertical } = parsePosition(position);

  return {
    x: ZONE_X[horizontal],
    y: ZONE_Y[vertical],
    width: 25,
    height: 18,
  };
}

const MAX_SPREAD = 32;

export function spreadHorizontally(
  count: number,
  centerX: number,
  maxSpread: number = MAX_SPREAD,
): number[] {
  if (count === 0) return [];
  if (count === 1) return [centerX];

  const spreadWidth = Math.min(maxSpread, 12 * count);
  const startX = centerX - spreadWidth / 2;
  const spacing = count > 1 ? spreadWidth / (count - 1) : 0;

  return Array.from({ length: count }, (_, index) => startX + (spacing * index));
}

export function calculatePlayerPositions(
  count: number,
  centerX: number,
  centerY: number
): Array<{ x: number; y: number }> {
  if (count === 0) return [];
  if (count === 1) {
    return [{ x: centerX, y: centerY }];
  }

  if (count <= 4) {
    const xPositions = spreadHorizontally(count, centerX);
    return xPositions.map(x => ({ x, y: centerY }));
  }

  const rowCount = count <= 8 ? 2 : 3;
  const baseCount = Math.floor(count / rowCount);
  const remainder = count % rowCount;
  const rowSpacing = 18;
  const rowMaxSpread = Math.min(MAX_SPREAD + 2, 34);

  const positions: Array<{ x: number; y: number }> = [];

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
    const playersInRow = baseCount + (rowIndex < remainder ? 1 : 0);
    const rowCenterY = centerY + (rowIndex - (rowCount - 1) / 2) * rowSpacing;
    const xPositions = spreadHorizontally(playersInRow, centerX, rowMaxSpread);

    xPositions.forEach((x) => {
      positions.push({ x, y: rowCenterY });
    });
  }

  return positions;
}
