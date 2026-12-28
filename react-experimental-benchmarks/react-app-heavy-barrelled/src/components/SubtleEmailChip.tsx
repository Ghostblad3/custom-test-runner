import { Chip } from '@mui/material';
import { Heavy0012 } from '../barrel-components';

export interface SubtleEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleEmailChip({ label = 'SubtleEmailChip', onDelete }: SubtleEmailChipProps) {
  return (
    <>
      <Heavy0012 />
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
