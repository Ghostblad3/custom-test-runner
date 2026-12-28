import { Chip } from '@mui/material';
import { Heavy0437 } from '../barrel-components';

export interface FloatingUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingUserChip({ label = 'FloatingUserChip', onDelete }: FloatingUserChipProps) {
  return (
    <>
      <Heavy0437 />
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
