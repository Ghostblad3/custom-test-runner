import { Chip } from '@mui/material';
import { Heavy0764 } from '../barrel-components';

export interface CompactTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactTagChip({ label = 'CompactTagChip', onDelete }: CompactTagChipProps) {
  return (
    <>
      <Heavy0764 />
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
