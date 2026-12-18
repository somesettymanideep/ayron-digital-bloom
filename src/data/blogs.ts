import blogShopifyVsWordpress from "@/assets/blog/difference-between-shopify-vs-wordpress.png";
import blogMostTrustedAgency from "@/assets/blog/top-digital-marketing-agency.jpeg";
import blogLongTermSuccess from "@/assets/blog/digital-marketing-company.webp";
import blogBestAgency from "@/assets/blog/ayron-digital-solutions.webp";
import blogBenefitsHiring from "@/assets/blog/digital-marketing-agency.png";
import blogBestAgencyVijayawada from "@/assets/blog/best-digital-marketing-agency-vijayawada.png";
import blogBestEcommerceDesign from "@/assets/blog/best-ecommerce-design-in-vijayawada.jpg";
import blogHowToChooseAgency2027 from "@/assets/blog/how-to-choose-digital-marketing-agency-vijayawada.jpg";
import blogLeadGenerationGuide from "@/assets/blog/digital-marketing-agency-vijayawada-lead-generation-guide.jpg";
import blogGrowthStrategyVijayawada from "@/assets/blog/digital-marketing-growth-strategy-vijayawada.jpg";

export interface Blog {
    slug: string;
    category: string;
    title: string;
    excerpt: string;
    date: string;
    author: string;
    readTime: string;
    image: string;
}

export const allBlogs: Blog[] = [
    {
        slug: "digital-marketing-growth-strategy-vijayawada",
        category: "Digital Marketing",
        title: "Digital Marketing in Vijayawada: A Complete Growth Strategy for Local Businesses",
        excerpt: "Discover how SEO, social media, website design, paid ads and AI marketing can help Vijayawada businesses improve visibility and generate qualified leads.",
        date: "December 2026",
        author: "Team Ayron",
        readTime: "12 min read",
        image: blogGrowthStrategyVijayawada,
    },
    {
        slug: "digital-marketing-agency-vijayawada-lead-generation-guide",
        category: "Digital Marketing",
        title: "Looking for the Best Digital Marketing Agency in Vijayawada? Focus on Leads, Not Just Likes",
        excerpt: "Choosing a digital marketing agency in Vijayawada? Learn how to evaluate lead quality, SEO, advertising costs and campaign performance before investing.",
        date: "December 2026",
        author: "Team Ayron",
        readTime: "10 min read",
        image: blogLeadGenerationGuide,
    },
    {
        slug: "how-to-choose-digital-marketing-agency-vijayawada",
        category: "Digital Marketing",
        title: "How to Choose the Best Digital Marketing Agency in Vijayawada in 2027",
        excerpt: "Looking for the best digital marketing agency in Vijayawada? Compare SEO, Google Ads, social media services, costs and expert hiring tips for 2027.",
        date: "December 2026",
        author: "Team Ayron",
        readTime: "10 min read",
        image: blogHowToChooseAgency2027,
    },
    {
        slug: "best-ecommerce-design-in-vijayawada",
        category: "Ecommerce",
        title: "Launch an eCommerce store that helps Vijayawada retail brands increase online sales",
        excerpt: "Discover how the best eCommerce website design in Vijayawada can transform your retail business, attract local customers, and increase online sales with mobile-friendly features and secure checkout.",
        date: "August 2026",
        author: "Team Ayron",
        readTime: "8 min read",
        image: blogBestEcommerceDesign,
    },
    {
        slug: "best-digital-marketing-agency-vijayawada-growing-businesses",
        category: "Digital Marketing",
        title: "The Best Digital Marketing Agency in Vijayawada for Growing Businesses – AYron Digital Solutions",
        excerpt: "Discover why AYron Digital Solutions is the best digital marketing agency in Vijayawada, helping startups, retail, and eCommerce brands drive measurable online growth with SEO, PPC, and web development.",
        date: "July 2026",
        author: "Team Ayron",
        readTime: "8 min read",
        image: blogBestAgencyVijayawada,
    },
    {
        slug: "10-benefits-of-hiring-the-best-digital-marketing-company-in-vijayawada",
        category: "Digital Marketing",
        title: "10 Benefits of Hiring the Best Digital Marketing Company in Vijayawada for Your Brand",
        excerpt: "A strong digital presence is essential for a growing business. Partnering with the best digital marketing agency in Vijayawada is a way to improve your business's online presence and gain more potential customers.",
        date: "July 2026",
        author: "Team Ayron",
        readTime: "8 min read",
        image: blogBenefitsHiring,
    },
    {
        slug: "best-digital-marketing-agency-vijayawada-ayron-wins",
        category: "Digital Marketing",
        title: "Best Digital Marketing Agency in Vijayawada? Why Ayron Digital Solutions Wins",
        excerpt: "Ayron Digital Solutions stands out as a top digital marketing agency in Vijayawada because it offers everything under one roof—web design, SEO, paid ads, WhatsApp marketing, e-commerce listing, quick commerce, logo design, product shoots, and content creation.",
        date: "June 2026",
        author: "Team Ayron",
        readTime: "10 min read",
        image: blogBestAgency,
    },
    {
        slug: "digital-marketing-services-in-vijayawada",
        category: "Digital Marketing",
        title: "The Secret Behind Long-Term Business Success with a Leading Digital Marketing Agency",
        excerpt: "Every successful business has a strong digital foundation behind it. In today's competitive landscape, building a sustainable brand requires more than just launching a website—it demands a strategic, data-driven approach to online growth.",
        date: "June 2026",
        author: "Team Ayron",
        readTime: "7 min read",
        image: blogLongTermSuccess,
    },
    {
        slug: "most-trusted-digital-marketing-agency-vijayawada",
        category: "Digital Marketing",
        title: "Why Ayron Digital Solutions is the Most Trusted Digital Marketing Agency in Vijayawada",
        excerpt: "In the rapidly evolving digital landscape of Vijayawada, businesses of all sizes are increasingly recognizing the necessity of a robust online presence. The journey from being just visible online to actually driving measurable growth requires not just a digital marketer, but a trusted partner who understands the local nuances, possesses deep expertise, and consistently delivers results.",
        date: "June 2026",
        author: "Team Ayron",
        readTime: "8 min read",
        image: blogMostTrustedAgency,
    },
    {
        slug: "shopify-vs-wordpress",
        category: "Ecommerce",
        title: "Shopify vs. WordPress: Which Ecommerce Platform Fits Your Business?",
        excerpt: "In today's hyper-competitive digital marketplace, launching an online store is no longer just about having a great product; it is about choosing the right foundation for your business to grow.",
        date: "May 2026",
        author: "Team Ayron",
        readTime: "6 min read",
        image: blogShopifyVsWordpress,
    },
];
