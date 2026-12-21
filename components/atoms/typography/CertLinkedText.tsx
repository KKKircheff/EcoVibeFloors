import { Link } from '@mui/material';
import { splitCertText } from '@/lib/products/certificates';

interface CertLinkedTextProps {
    text: string;
    /** Ids shown in the page's certificates block. Only these become links, so no link points to nothing. */
    ids: readonly string[];
}

/** Plain-hash links (no client JS): the page already scrolls smoothly and the targets have scroll-margin. */
export function CertLinkedText({ text, ids }: CertLinkedTextProps) {
    return (
        <>
            {splitCertText(text, ids).map((segment, i) =>
                segment.id ? (
                    <Link key={i} href={`#cert-${segment.id}`} color="primary" underline="hover">
                        {segment.text}
                    </Link>
                ) : (
                    segment.text
                )
            )}
        </>
    );
}
