import React from "react";
import { Helmet } from "react-helmet";

const DEFAULT_SITE_NAME = 'Perpetua Fitness';
const DEFAULT_DESCRIPTION = 'Perpetua Fitness';
const DEFAULT_IMAGE = 'https://perpetuaie.b-cdn.net/images/perpetua_og.jpg';

// function getCanonicalUrl(rawUrl) {
//     const baseUrl =
//         typeof window !== "undefined" && window.location?.origin
//             ? window.location.origin
//             : "https://perpetua.ie";

//     const normalizedUrl = new URL(rawUrl || "/", baseUrl);

//     // Remove query strings and hashes
//     normalizedUrl.hash = "";
//     normalizedUrl.search = "";

//     // Remove trailing slash except for homepage
//     if (
//         normalizedUrl.pathname !== "/" &&
//         normalizedUrl.pathname.endsWith("/")
//     ) {
//         normalizedUrl.pathname = normalizedUrl.pathname.replace(/\/+$/, "");
//     }

//     return normalizedUrl.toString();
// }

function getCanonicalUrl(rawUrl) {
    const baseUrl =
        typeof window !== "undefined" && window.location?.origin
            ? window.location.origin
            : "https://perpetua.ie";

    const normalizedUrl = new URL(rawUrl || "/", baseUrl);

    // Remove query strings and hashes
    normalizedUrl.hash = "";
    normalizedUrl.search = "";

    // Special canonical mapping
    if (normalizedUrl.pathname === "/corporate-wellness") {
        return "https://corporate.perpetua.ie/";
    }

    // Remove trailing slash except for homepage
    if (
        normalizedUrl.pathname !== "/" &&
        normalizedUrl.pathname.endsWith("/")
    ) {
        normalizedUrl.pathname = normalizedUrl.pathname.replace(/\/+$/, "");
    }

    return normalizedUrl.toString();
}

function MetaTitle(props){
    const pageTitle = props.title || DEFAULT_SITE_NAME;
    const pageDescription = props.content === undefined ? DEFAULT_DESCRIPTION : props.content;
    const pageImage = props.imagePath === undefined ? DEFAULT_IMAGE : props.imagePath;
    const canonicalUrl = getCanonicalUrl(props.url || (typeof window !== 'undefined' ? window.location.href : '/'));
    const ogTitle = props.metaTitle || pageTitle;
    const ogType = props.metaType || 'website';

    return(
        <>
            <Helmet>
                <title>{pageTitle}</title>
                {props.metaKeyword && <meta name="keywords" content={props.metaKeyword} />}
                {pageDescription !== '' && <meta name="description" content={pageDescription} />}
                <meta property="og:title" content={ogTitle} />
                {pageDescription !== '' && <meta property="og:description" content={pageDescription} />}
                <link rel="canonical" href={canonicalUrl} />
                <meta property="og:url" content={canonicalUrl} />
                <meta property="og:type" content={ogType} />
                <meta property="og:site_name" content={DEFAULT_SITE_NAME} />
                <meta property="og:locale" content="en_US" />
                {pageImage && <meta property="og:image" content={pageImage} />}
                {pageImage && <meta name="twitter:image" content={pageImage} />}
                {pageImage && <meta name="twitter:card" content="summary_large_image" />}

            </Helmet>        
        </>
    )
}
export default MetaTitle;