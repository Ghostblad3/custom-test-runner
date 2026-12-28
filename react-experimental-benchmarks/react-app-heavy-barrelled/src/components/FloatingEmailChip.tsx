import { Chip } from '@mui/material';
import { Heavy0739 } from '../barrel-components';

export interface FloatingEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingEmailChip({ label = 'FloatingEmailChip', onDelete }: FloatingEmailChipProps) {
  return (
    <>
      <Heavy0739 />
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
