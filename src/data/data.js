import Insurance from '../assets/Insurance_Icon.png';
import Lending from '../assets/Lending_Icon.png';
import Healthcare from '../assets/Healthcare_Icon.png';
import DocSimImg from '../assets/big-images-on-homepage-1.png';
import DotsBg from '../assets/bg-dots-2.png';
import ShapeBg from '../assets/Combined-Shape-2.png';
import ShapeBg3Img from '../assets/Combined-Shape-3.png';
import DotsBg3Img from '../assets/bg-dots-3.png';
import ShapeBg4Img from '../assets/Combined-Shape-4.png';
import DotsBg4Img from '../assets/bg-dots-4.png';
import CombinedShapeImg from '../assets/Combined-Shape.png';
import Dots1Img from '../assets/bg-dots-1.png';
import Dots5Img from '../assets/bg-dots-5.png';
import Dots6Img from '../assets/bg-dots-6.png';
import Dots7Img from '../assets/bg-dots-7.png';
import HeroImg from '../assets/Hero.png';
import BackgroundImg from '../assets/background.png';
import LogoImg from '../assets/logo.svg';

import VisionIconImg from '../assets/Vision_Icon.svg';
import MissionIconImg from '../assets/Mission_Icon.svg';

import RectangleImg from '../assets/Rectangle.png';

import Mansi_Shukla from '../assets/Mansi_Shukla.jpg';
import Alex_Johnson from '../assets/Alex_Johnson.jpg';
import Sarah_Williams from '../assets/Sarah_Williams.jpg';

import Dots8Img from '../assets/bg-dots-8.png';

export const ImageData = {
    DocSim: DocSimImg,
    DotsBgData: DotsBg,
    ShapeBgData: ShapeBg,
    ShapeBg3: ShapeBg3Img,
    DotsBg3: DotsBg3Img,
    ShapeBg4: ShapeBg4Img,
    DotsBg4: DotsBg4Img,
    CombinedShapeData: CombinedShapeImg,
    Dots1Data: Dots1Img,
    Dots2Data: DotsBg, // Reusing DotsBg as it is bg-dots-2.png
    Dots5Data: Dots5Img,
    Dots6Data: Dots6Img,
    Dots7Data: Dots7Img,
    Dots8Data: Dots8Img,
    HeroImageData: HeroImg,
    BackgroundImageData: BackgroundImg,
    LogoData: LogoImg,
    VisionIconData: VisionIconImg,
    MissionIconData: MissionIconImg,
    RectangleData: RectangleImg,
};

export const features = [
    {
        img: Insurance,
        title: 'Insurance',
        desc: 'Automate claims processing with accurate document validation.',
    },
    {
        img: Lending,
        title: 'Lending',
        desc: 'Ensure faster loan approvals with fraud detection and instant verification.',
    },
    {
        img: Healthcare,
        title: 'Healthcare',
        desc: 'Streamline patient record management and ensure compliance with HIPAA standards.',
    },
];

export const menuItems = [
    {
        name: 'Home',
        link: '/',
    },
    {
        name: 'Industries',
        link: '/industries',
    },
    {
        name: 'Products',
        link: '/products',
    },
    {
        name: 'Blog',
        link: '/blog',
    },
    {
        name: 'Contact Us',
        link: '/contact',
    },
    {
        name: 'About Us',
        link: '/about',
    },
];

export const blogs = [
    {
        id: 1,
        title: 'How AI is Revolutionizing Document Management for Enterprises',
        desc: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and...`,
        date: '24 July, 2023',
    },
    {
        id: 2,
        title: 'Top 5 Fraud Prevention Strategies for Financial Institutions',
        desc: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and...`,
        date: 'Nov 12, 2024',
    },
    {
        id: 3,
        title: 'The Future of OCR: From Basic Extraction to AI-Driven Intelligence',
        desc: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and...`,
        date: 'Dec 05, 2024',
    },
    {
        id: 4,
        title: 'How AI is Revolutionizing Document Management for Enterprises',
        desc: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and...`,
        date: 'Jan 15, 2025',
    },
];

export const teamMembers = [
    {
        id: 1,
        name: 'MANSI SHUKLA',
        role: 'CEO FutureSphere',
        desc: `For this time-constrained generation in a NOW economy, we would want to play our parts. We intend to make Banking not feel out of place.`,
        image: Mansi_Shukla,
    },
    {
        id: 2,
        name: 'ALEX JOHNSON',
        role: 'CTO FutureSphere',
        desc: 'Driving innovation through scalable technology solutions and leading our engineering teams to new heights.',
        image: Alex_Johnson,
    },
    {
        id: 3,
        name: 'SARAH WILLIAMS',
        role: 'CPO FutureSphere',
        desc: 'Crafting user-centric product strategies that align with our mission to revolutionize the industry.',
        image: Sarah_Williams,
    },
];
