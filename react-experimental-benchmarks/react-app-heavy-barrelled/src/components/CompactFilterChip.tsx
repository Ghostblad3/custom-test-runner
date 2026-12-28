import { Chip } from '@mui/material';
import { Heavy0876 } from '../barrel-components';

export interface CompactFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactFilterChip({ label = 'CompactFilterChip', onDelete }: CompactFilterChipProps) {
  return (
    <>
      <Heavy0876 />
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
