import { Chip } from '@mui/material';
import { Heavy0191 } from '../barrel-components';

export interface GhostCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostCategoryChip({ label = 'GhostCategoryChip', onDelete }: GhostCategoryChipProps) {
  return (
    <>
      <Heavy0191 />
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
