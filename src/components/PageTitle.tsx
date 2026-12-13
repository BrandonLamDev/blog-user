import { Helmet } from "react-helmet-async";

export type PageTitleType = {
    /** The page's own title. The header's template adds " · <site name>". */
    title: string;
    /** Optional meta description for this page. */
    description?: string;
};

export const PageTitle = ({ title, description }: PageTitleType) => (
    <Helmet>
        <title>{title}</title>
        {description && <meta name="description" content={description} />}
    </Helmet>
);
