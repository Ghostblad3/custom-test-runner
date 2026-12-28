import { Chip } from '@mui/material';
import { Heavy0894 } from '../barrel-components';

export interface SoftUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftUserChip({ label = 'SoftUserChip', onDelete }: SoftUserChipProps) {
  return (
    <>
      <Heavy0894 />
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
