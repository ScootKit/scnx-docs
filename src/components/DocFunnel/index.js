import React from 'react';
import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {funnelFor, ctaHref, normalizeDocPath} from '@site/src/funnel/lookup';
import guideLinks from '@site/src/data/guide-links.json';
import styles from './styles.module.css';

const MAX_GUIDES = 3;

/**
 * One quiet panel at the end of a docs page: the guides that match the page, a link to the product
 * hub, and one sentence with a button to the dashboard. `funnel: false` in the front matter hides it all.
 */
export default function DocFunnel() {
    const {metadata, frontMatter} = useDoc();
    const {i18n, siteConfig} = useDocusaurusContext();
    const locale = i18n.currentLocale;

    if (frontMatter && (frontMatter.funnel === false || frontMatter.funnel === 'false')) return null;

    const docPath = normalizeDocPath(metadata.permalink, siteConfig.baseUrl);
    const {guides, hub} = funnelFor(docPath, locale, guideLinks || {}, frontMatter);
    const shownGuides = guides.slice(0, MAX_GUIDES);
    const showMatches = shownGuides.length > 0 || hub !== null;

    return (
        <section className={styles.panel}>
            {showMatches && (
                <div className={styles.matches}>
                    {shownGuides.length > 0 && (
                        <>
                            <h2 className={styles.heading}>
                                <Translate id="funnel.guides.title">Step-by-step guides for this topic</Translate>
                            </h2>
                            <ul className={styles.list}>
                                {shownGuides.map((guide) => (
                                    <li key={guide.slug}>
                                        <a className={styles.link} href={guide.href}>{guide.title}</a>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                    {hub && (
                        <p className={styles.hub}>
                            <a className={styles.link} href={hub.href}>
                                <Translate id="funnel.hub.link" values={{label: hub.label}}>{'See everything {label} can do'}</Translate>
                            </a>
                        </p>
                    )}
                </div>
            )}
            <div className={styles.cta}>
                <p className={styles.ctaText}>
                    <Translate id="funnel.cta.text">Use this on your own Discord server: SCNX runs it for you, so there is nothing to install or host, and you set it up in the dashboard.</Translate>
                </p>
                <a className={styles.button} href={ctaHref(locale, docPath)}>
                    <Translate id="funnel.cta.button">Open the dashboard</Translate>
                </a>
            </div>
        </section>
    );
}
