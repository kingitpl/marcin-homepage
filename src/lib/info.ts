import rawSiteInfo from "../../public/0user.yaml";
import rawEnglishInfo from "../../public/0user.en.yaml";
import type { Locale } from "./i18n";

export interface ContactLink {
    label: string;
    text: string;
    href: string;
    target?: string;
    rel?: string;
}

export interface ExperienceItem {
    role: string;
    company?: string;
    location?: string;
    period: string;
    description: string[];
}

export interface EducationItem {
    degree: string;
    institution: string;
    period: string;
    details?: string[];
}

export interface CertificationItem {
    title: string;
    issuer?: string;
    year: string;
}

export interface SkillCategory {
    category: string;
    items: string[];
}

export interface ResumeData {
    summary?: string;
    labels: {
        title: string;
        connect: string;
        summary: string;
        experience: string;
        skills: string;
        education: string;
        certifications: string;
    };
    experience: ExperienceItem[];
    skills: SkillCategory[];
    education?: EducationItem[];
    certifications?: CertificationItem[];
}

export interface SiteMeta {
    name: string;
    url: string;
    title: string;
    description: string;
    locale?: string;
    ogImage?: string;
}

export interface HomeContent {
    heading: string;
    bioLanguage: string;
    bio: string;
    services?: {
        heading: string;
        contactPrompt: string;
        contactLabel: string;
        items: {
            icon?: 'recruitment' | 'product' | 'website' | 'launch';
            title: string;
            description: string;
        }[];
    };
}

interface PageCopy {
    title: string;
    description: string;
}

export interface SiteInfo {
    name: string;
    role: string;
    site: SiteMeta;
    contacts: ContactLink[];
    resume: ResumeData;
    home: HomeContent;
    navigation: Record<'home' | 'archives' | 'resume', string>;
    archive: PageCopy;
}

export const info: SiteInfo = rawSiteInfo as SiteInfo;

const siteInfo = { pl: info, en: rawEnglishInfo as SiteInfo };

export function getInfo(locale: Locale): SiteInfo {
    return siteInfo[locale];
}

export default info;