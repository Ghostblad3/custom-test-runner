import { Chip } from '@mui/material';
import { Heavy0903 } from '../barrel-components';

export interface CompactStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactStatusChip({ label = 'CompactStatusChip', onDelete }: CompactStatusChipProps) {
  return (
    <>
      <Heavy0903 />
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
