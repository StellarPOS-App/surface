import { api } from '@/lib/api';
import { fetchAllOrders } from '@/lib/exportOrders';
import type { Transaction } from '@/types';

export interface SettlementReportRow {
  reference: string;
  cashier: string;
  totalCents: number;
  taxCents: number;
  discountCents: number;
  tipCents: number;
  status: string;
  completedAt: string;
}

export interface SettlementReport {
  date: string; // YYYY-MM-DD in merchant timezone
  timezone: string;
  currency: string;
  transactionCount: number;
  grossRevenueCents: number;
  taxCents: number;
  discountCents: number;
  tipCents: number;
  netRevenueCents: number;
  rows: SettlementReportRow[];
}

/** Returns the YYYY-MM-DD date string for a UTC ISO timestamp in a given IANA timezone. */
export function toLocalDate(isoUtc: string, timezone: string): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: timezone, dateStyle: 'short' }).format(
    new Date(isoUtc),
  );
}

/** Minutes the zone is offset from UTC at `instant`, positive east of it. */
function zoneOffsetMinutes(instant: Date, timezone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(instant);
  const valueOf = (type: string): number => {
    const part = parts.find((entry) => entry.type === type);
    return part === undefined ? 0 : Number(part.value);
  };
  const wallClock = Date.UTC(
    valueOf('year'),
    valueOf('month') - 1,
    valueOf('day'),
    valueOf('hour'),
    valueOf('minute'),
    valueOf('second'),
  );
  return (wallClock - instant.getTime()) / 60_000;
}

/**
 * Returns midnight of `date` (YYYY-MM-DD) in `timezone` as a UTC ISO string.
 * The zone offset is read at the guessed instant and applied again, so the
 * result lands on the zone's wall-clock midnight instead of the machine's.
 */
export function localMidnightUtc(date: string, timezone: string): string {
  const [year, month, day] = date.split('-').map(Number);
  const wallClock = Date.UTC(year, month - 1, day, 0, 0, 0);
  let guess = wallClock;
  for (let step = 0; step < 3; step += 1) {
    guess = wallClock - zoneOffsetMinutes(new Date(guess), timezone) * 60_000;
  }
  return new Date(guess).toISOString();
}

/** Returns the calendar date that follows `date` (YYYY-MM-DD). */
export function nextDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day + 1)).toISOString().slice(0, 10);
}

/**
 * Returns the UTC window that covers `date` in `timezone`: from midnight on
 * that date to midnight on the next calendar date. Adding a day to the UTC
 * timestamp instead would land back on the same date for any zone east of
 * UTC and hand the report an empty window.
 */
export function settlementWindow(
  date: string,
  timezone: string,
): { from: string; to: string } {
  return {
    from: localMidnightUtc(date, timezone),
    to: localMidnightUtc(nextDate(date), timezone),
  };
}

function txTipCents(tx: Transaction): number {
  return Math.max(0, tx.paidCents - tx.totalCents);
}

export function buildReport(
  transactions: Transaction[],
  date: string,
  timezone: string,
  currency: string,
): SettlementReport {
  const completed = transactions.filter(
    (tx) => tx.status === 'completed' && tx.completedAt !== null,
  );

  let grossRevenueCents = 0;
  let taxCents = 0;
  let discountCents = 0;
  let tipCents = 0;

  const rows: SettlementReportRow[] = completed.map((tx) => {
    const tip = txTipCents(tx);
    grossRevenueCents += tx.totalCents;
    taxCents += tx.taxCents;
    discountCents += tx.discountCents;
    tipCents += tip;
    return {
      reference: tx.reference,
      cashier: tx.cashierName ?? '—',
      totalCents: tx.totalCents,
      taxCents: tx.taxCents,
      discountCents: tx.discountCents,
      tipCents: tip,
      status: tx.status,
      completedAt: tx.completedAt!,
    };
  });

  return {
    date,
    timezone,
    currency,
    transactionCount: completed.length,
    grossRevenueCents,
    taxCents,
    discountCents,
    tipCents,
    netRevenueCents: grossRevenueCents - taxCents - discountCents,
    rows,
  };
}

/**
 * Fetches all completed transactions for `date` (YYYY-MM-DD, merchant timezone),
 * builds the settlement report, and posts it to the API, which emails it.
 */
export async function generateAndSendSettlementReport(
  date: string,
  timezone: string,
  currency: string,
  signal?: AbortSignal,
): Promise<SettlementReport> {
  const { from, to } = settlementWindow(date, timezone);

  const transactions = await fetchAllOrders(
    { from, to, status: 'completed' },
    undefined,
    signal,
  );

  const report = buildReport(transactions, date, timezone, currency);

  await api.post('/store/settlement-report', report);

  return report;
}
