import type { ReactNode } from 'react';
import { GoShieldCheck } from 'react-icons/go';
import { SlLayers } from 'react-icons/sl';
import { TbDroplet, TbFileCertificate, TbPuzzle, TbWind } from 'react-icons/tb';
import { TreeIcon } from '@/components/atoms/icons/TreeIcon';
import { WaterResistantIcon } from '@/components/atoms/icons/WaterResistantIcon';
import { ScratchIcon } from '@/components/atoms/icons/ScratchIcon';

// Our own neutral icons on purpose: official FSC / PEFC / Blue Angel logos need a licence.
// One place for the icon of each id: swap an entry here when official Ter Hürne icons are allowed.
const SIZE = 36;

const CERTIFICATE_ICONS: Record<string, ReactNode> = {
    'voc-a-plus': <TbWind size={SIZE} />,
    pefc: <TreeIcon size={SIZE} />,
    fsc: <TreeIcon size={SIZE} />,
    epd: <TbFileCertificate size={SIZE} />,
    'blue-angel': <GoShieldCheck size={SIZE} />,
    'nature-protec-evo': <ScratchIcon size={SIZE} />,
    'multisense-protec': <ScratchIcon size={SIZE} />,
    'corundum-surface': <ScratchIcon size={SIZE} />,
    'nature-protec-olio': <TbDroplet size={SIZE} />,
    clickiteasy: <TbPuzzle size={SIZE} />,
    'clickiteasy-pro': <TbPuzzle size={SIZE} />,
    'clickiteasy-hb': <TbPuzzle size={SIZE} />,
    lockiteasy: <TbPuzzle size={SIZE} />,
    'smartconnect-pro-aqua': <WaterResistantIcon size={SIZE} />,
    'aqua-seal': <WaterResistantIcon size={SIZE} />,
    talcusan: <SlLayers size={SIZE} />,
    'wood-powder': <SlLayers size={SIZE} />,
};

/** Unknown id → neutral shield, so a new id never breaks the page. */
export function certificateIcon(id: string): ReactNode {
    return CERTIFICATE_ICONS[id] ?? <GoShieldCheck size={SIZE} />;
}
