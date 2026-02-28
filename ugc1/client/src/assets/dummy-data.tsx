import { UploadIcon, VideoIcon, ZapIcon } from 'lucide-react';

export const featuresData = [
    {
        icon: <UploadIcon className="w-6 h-6" />,
        title: 'Smart Upload',
        desc: 'Drag & drop your assets. We auto-otimize formats and sizes.'
    },
    {
        icon: <ZapIcon className="w-6 h-6" />,
        title: 'Instant Generation ',
        desc: 'Optimized models deliver output in second with great fidelity.'
    },
    {
        icon: <VideoIcon className="w-6 h-6" />,
        title: 'Video Synthesis',
        desc: 'Bring product shorts to life with short-form, social-ready videos.'
    }
];

export const plansData = [
    {
        id: 'starter',
        name: 'Starter',
        price: '$10',
        desc: 'Try the plateform at no cost.',
        credits: '25',
        features: [
            '25 Credits',
            'Standard quality',
            'No Watermark',
            'Slower generation speed ',
            'Email support'
        ]
    },
    {
        id: 'pro',
        name: 'pro',
        price: '$29',
        desc: 'Creators & small terms.',
        credits: '80',
        features: [
            '80 Credits',
            'HD quality',
            'No watermark',
            'video generation ',
            'Priority support'
        ],
        popular: true
    },
    {
        id: 'ultra',
        name: 'Ultra',
        price: '$99',
        desc: 'Scale across terms and agencies .',
        credits: '300',
        features: [
            '300 Credits',
            'FHD quality',
            'No watermark',
            'Fast generation speed',
            'Chat + Email support'
        ]
    }
];

export const faqData = [
    {
        question: 'how does the AI generation work?',
        answer: 'We leverrage state-of-the-art diffusion models trained on millions of the product images to blend your product into realistic scence while preserving detail, lighting and reflections.'
    },
    {
        question: 'Do I own the generate images?',
        answer: 'Yes - you receive full commercial right to any images and videos generated on the plateform. Use them for ads, ecommerce, social media and more.'
    },
    {
        question: 'Can I cancel anytime ?',
        answer: 'Yes. We offer maintenance, optimization and growth support packages to ensure your product continues to perform and evolve.'
    },
    {
        question:'What input formate do you support?',
        answer:'We accept JPG, PNG, and WEBP. Output are high-resolution PNGs and MP4s optimized for social plateforms.'

    }
];

export const footerLinks = [
    {
        title: "Quick Links",
        links: [
            { name: "Home", url: "#" },
            { name: "Features", url: "#" },
            { name: "Pricing", url: "#" },
            { name: "FAQ", url: "#" }
        ]
    },
    {
        title: "Legal",
        links: [
            { name: "Privacy Policy", url: "#" },
            { name: "Terms of Service", url: "#" }
        ]
    },
    {
        title: "Connect",
        links: [
            { name: "Twitter", url: "#" },
            { name: "LinkedIn", url: "#" },
            { name: "GitHub", url: "#" }
        ]
    }
];