import { Link } from '@mui/material';
import { splitCertText } from '@/lib/products/certificates';

/** Id of the certificates block on a product page. All links go to its title, not to one certificate. */
export const CERT_BLOCK_ID = 'certificates-block';

interface CertLinkedTextProps {
    text: string;
    /** Ids shown in the page's certificates block. Only these become links, so no link points to nothing. */
    ids: readonly string[];
}

/** Plain-hash links (no client JS): the page already scrolls smoothly and the block has scroll-margin. */
export function CertLinkedText({ text, ids }: CertLinkedTextProps) {
    return (
        <>
            {splitCertText(text, ids).map((segment, i) =>
                segment.id ? (
                    <Link key={i} href={`#${CERT_BLOCK_ID}`} color="primary" underline="hover">
                        {segment.text}
                    </Link>
                ) : (
                    segment.text
                )
            )}
        </>
    );
}
