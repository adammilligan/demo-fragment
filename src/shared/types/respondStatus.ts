export type TRespondCastingStatus = 'pending' | 'approved' | 'rejected';

export type TCastingStatusCounts = {
  [K in TRespondCastingStatus]: number;
};
