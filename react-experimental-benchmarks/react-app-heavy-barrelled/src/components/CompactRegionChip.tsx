import { Chip } from '@mui/material';
import { Heavy0445 } from '../barrel-components';

export interface CompactRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactRegionChip({ label = 'CompactRegionChip', onDelete }: CompactRegionChipProps) {
  return (
    <>
      <Heavy0445 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
