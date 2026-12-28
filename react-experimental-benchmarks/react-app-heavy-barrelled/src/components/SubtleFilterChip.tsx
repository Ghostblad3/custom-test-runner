import { Chip } from '@mui/material';
import { Heavy0735 } from '../barrel-components';

export interface SubtleFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleFilterChip({ label = 'SubtleFilterChip', onDelete }: SubtleFilterChipProps) {
  return (
    <>
      <Heavy0735 />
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
