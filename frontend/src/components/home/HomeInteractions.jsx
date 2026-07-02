import { useHomeInteractions, useHeaderActions, useProductLinks } from '../../hooks/useHomeInteractions';

export default function HomeInteractions() {
  useHomeInteractions();
  useHeaderActions();
  useProductLinks();
  return null;
}
