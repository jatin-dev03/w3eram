import React from "react";

const DynamicSchemaScript = ({ apidata, metadata }: { apidata: any, metadata: any }) => {


    if (!apidata) return null;

    function stripHTML(html: any) {
        return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    }

    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "NewsArticle",
                "url": `https://www.w3era.com/${apidata.page}/${apidata.category_slug}/${apidata.slug_link}`,
                "headline": metadata.title,
                "description": metadata.description,
                "image": [apidata.image],
                "author": {
                    "@type": "Person",
                    "name": apidata.blog_author.name,
                    "url": `https://www.w3era.com/authors/${apidata.blog_author.slug}`,
                    "jobTitle": apidata.blog_author.designation,
                },
                "editor": {
                    "@type": "Person",
                    "name": apidata.blog_author.name,
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "W3Era",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://www.w3era.com/media/images/svg_logo_main.svg",
                    },
                },
                "datePublished": metadata.openGraph?.publishedTime?.replace('T', ' ') || apidata.blog_date,
                "dateModified": metadata.openGraph?.publishedTime?.replace('T', ' ') || apidata.blog_date,
                "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": `https://www.w3era.com/${apidata.page}/${apidata.category_slug}/${apidata.slug_link}`,
                },
                "articleBody": stripHTML(apidata.body),
            },
            {
                "@type": "WebPage",
                "@context": "https://schema.org",
                "url": `https://www.w3era.com/${apidata.page}/${apidata.category_slug}/${apidata.slug_link}`,
                "name": metadata.title,
                "description": metadata.description,
                "datePublished": metadata.openGraph?.publishedTime?.replace('T', ' ') || apidata.blog_date,
                "dateModified": metadata.openGraph?.publishedTime?.replace('T', ' ') || apidata.blog_date,
                "publisher": {
                    "@type": "Organization",
                    "name": "W3Era",
                    "url": "https://www.w3era.com",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://www.w3era.com/media/images/svg_logo_main.svg",
                    },
                },
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://www.w3era.com/",
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": `${apidata.page}`,
                        "item": `https://www.w3era.com/${apidata.page}`,
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": apidata.category,
                        "item": `https://www.w3era.com/${apidata.page}/${apidata.category_slug}`,
                    },
                    {
                        "@type": "ListItem",
                        "position": 4,
                        "name": apidata.title,
                    },
                ],
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

export default DynamicSchemaScript;
