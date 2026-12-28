import { Chip } from '@mui/material';
import { Heavy0179 } from '../barrel-components';

export interface CompactEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactEmailChip({ label = 'CompactEmailChip', onDelete }: CompactEmailChipProps) {
  return (
    <>
      <Heavy0179 />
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
