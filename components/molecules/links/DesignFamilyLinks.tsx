import { Stack, Typography } from '@mui/material';
import { Link } from '@/i18n/navigation';

type FamilyLink = { name: string; href: string };

interface DesignFamilyLinksProps {
    /** Same design in another category (e.g. "SPC подове" for an LVT product). */
    otherBuilds: { label: string; items: FamilyLink[] }[];
    /** Same design in other series of the same category. */
    sameLine: FamilyLink[];
    title: string;
    sameLineTitle: string;
}

function LinkList({ items }: { items: FamilyLink[] }) {
    return (
        <>
            {items.map((item, i) => (
                <span key={item.href}>
                    {i > 0 ? ', ' : ''}
                    <Link href={item.href} style={{ color: 'inherit', textDecoration: 'underline' }}>
                        {item.name}
                    </Link>
                </span>
            ))}
        </>
    );
}

/** Small "also available as" block. Shows nothing when the design has no public sibling. */
export default function DesignFamilyLinks({ otherBuilds, sameLine, title, sameLineTitle }: DesignFamilyLinksProps) {
    if (otherBuilds.length === 0 && sameLine.length === 0) return null;

    return (
        <Stack spacing={1.5}>
            {otherBuilds.length > 0 && (
                <Stack spacing={0.5}>
                    <Typography variant="subtitle1" fontWeight={600}>
                        {title}
                    </Typography>
                    {otherBuilds.map((build) => (
                        <Typography key={build.label} variant="body1" color="info.400">
                            {build.label} → <LinkList items={build.items} />
                        </Typography>
                    ))}
                </Stack>
            )}
            {sameLine.length > 0 && (
                <Stack spacing={0.5}>
                    <Typography variant="subtitle1" fontWeight={600}>
                        {sameLineTitle}
                    </Typography>
                    <Typography variant="body1" color="info.400">
                        <LinkList items={sameLine} />
                    </Typography>
                </Stack>
            )}
        </Stack>
    );
}
