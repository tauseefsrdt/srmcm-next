import  { useState, useEffect } from 'react';
import { section, eyebrow, sectionTitle, sectionDesc } from '../../utils/new-home/tw';
const bestPackages = "/new-home/assets/Ramswaroop topper.webp";
import Icon from './Icon';
import Link from "next/link";

const minis = [
  { num: '35% Students', label: 'Multiple Job Offers' },
  { num: '4.52 LPA', label: 'Average Package' },
  { num: '100+ Alumni', label: '₹1 Cr+ CTC' },
];

const rows = [
  { num: '100%', title: 'Placement in Core Engineering', sub: 'Leading core companies recruit our students for career-ready roles across Civil, Mechanical, Electrical & Electronics Engineering.', gold: true },
  { num: '90%', title: 'Placement in Management', sub: 'Gain industry exposure through internships, live projects and corporate mentoring. Our career-focused training helps management graduates secure roles in leading companies across diverse sectors.', gold: true },
  { num: '50+', title: 'Core Engineering Companies', sub: 'Daikin, Torrent Power, Prism Johnson & more', gold: false },
  { num: '8119+', title: 'Alumni Network', sub: 'Placed across TCS, HCL, Wipro, Paytm & beyond', gold: false },
];

const Placements = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedItems, setExpandedItems] = useState({});
  const [isMobile, setIsMobile] = useState(false);

  // Check screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleReadMore = (index:any) => {
    setExpandedItems(prev => ({
      ...prev,
      //@ts-ignore
      [index]: !prev[index]
    }));
  };

  // Truncate text to first line (approximately 50 characters)
  const getTruncatedText = (text:any) => {
    if (!isMobile) return text;
    // Split by words and take first 8-10 words for one line
    const words = text.split(' ');
    if (words.length <= 10) return text;
    return words.slice(0, 10).join(' ') + '...';
  };

  return (
    <section className="bg-[linear-gradient(175deg,#C11E24_0%,#A8181D_50%,#8F171C_100%)]">
      <div className={`${section} overflow-hidden`} id="placements">
        {/* Background depth layers */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_85%_75%,rgba(193,30,36,0.08)_0%,transparent_70%)]" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_45%_at_5%_55%,rgba(27,76,127,0.07)_0%,transparent_65%)]" aria-hidden />

        {/* Watermark */}
        <div className="absolute right-[4vw] top-1/2 -translate-y-1/2 -rotate-90 font-display text-[clamp(120px,18vw,180px)] text-navy-mid/[0.05] pointer-events-none z-0 max-[900px]:hidden select-none">
          PLACEMENTS
        </div>

        {/* Decorative rings */}
        <div className="absolute top-16 right-16 w-72 h-72 rounded-full border border-navy-mid/[0.08] pointer-events-none" aria-hidden />
        <div className="absolute top-20 right-20 w-52 h-52 rounded-full border border-[#C11E24]/[0.15] pointer-events-none" aria-hidden />

        {/* Section header */}
        <div className="mb-5 sm:mb-10 reveal relative z-[1]">
          <div className={`${eyebrow} !text-[#ffc107] before:!bg-[#ffc107]`}>Section 2 · Career Support</div>
          <h2 className={`${sectionTitle} text-white`}>
            Career Success <span className="text-[#ffc107]">From Classroom Learning to Career Opportunities</span>
          </h2>
          <p className={`${sectionDesc} !mx-0 text-white/90 ${isExpanded ? "line-clamp-none" : "line-clamp-3 sm:line-clamp-none"}`}>
            At Shri Ramswaroop Memorial College of Management (SRMCM), Lucknow, career preparation goes beyond the classroom. Through industrial training, internships, skill-development activities, projects, workshops, guest lectures and placement support, students are encouraged to develop the knowledge and professional skills required to succeed in today's workplace.
            <br className="hidden sm:block" />
            Our Training & Placement Cell works towards connecting students with recruitment opportunities while helping them prepare for interviews, workplace expectations and future career pathways across Management, Computer Applications and Commerce.
          </p>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-[#ffc107] text-sm mt-1 sm:hidden"
          >
            {isExpanded ? "Read Less" : "Read More"}
          </button>
        </div>

        {/* Career Pathways Cards (BCA, BBA, B.Com Hons) */}
        <div className="relative z-[1] grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 reveal">
          <div className="p-5 rounded-xl bg-white text-navy-dark shadow-card border border-white/40">
            <h3 className="font-bold text-base text-[#C11E24] mb-2">BCA Career Pathways</h3>
            <p className="text-xs text-brand-gray leading-relaxed">
              Build a foundation for careers across IT, software, computer applications, technical support, web technologies and technology-enabled business roles.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-white text-navy-dark shadow-card border border-white/40">
            <h3 className="font-bold text-base text-[#C11E24] mb-2">BBA Career Pathways</h3>
            <p className="text-xs text-brand-gray leading-relaxed">
              Prepare for opportunities across Marketing, Sales, Human Resources, Finance, Operations, Business Development and Management.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-white text-navy-dark shadow-card border border-white/40">
            <h3 className="font-bold text-base text-[#C11E24] mb-2">B.Com. (Hons.) Career Pathways</h3>
            <p className="text-xs text-brand-gray leading-relaxed">
              Develop knowledge relevant to Accounting, Finance, Banking, Taxation, Insurance and Business Operations.
            </p>
          </div>
        </div>

        {/* Career-Focused Learning at SRMCM & Sectors */}
        <div className="relative z-[1] grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-8 reveal">
          {/* Left: Career-Focused Learning */}
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
            <h3 className="font-serif font-bold text-xl text-white mb-4">Career-Focused Learning at SRMCM</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-sm text-[#ffc107]">Industry Exposure</h4>
                <p className="text-xs text-white/90 mt-1">
                  Industrial visits, corporate interactions and training programmes help students understand how organisations operate beyond the classroom.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#ffc107]">Practical Experience</h4>
                <p className="text-xs text-white/90 mt-1">
                  Projects, presentations, case studies, internships and practical assignments help students apply academic concepts to real-world situations.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#ffc107]">Placement Preparation</h4>
                <p className="text-xs text-white/90 mt-1">
                  Students receive support for developing communication, aptitude, interview and professional skills required during recruitment.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#ffc107]">Alumni Network</h4>
                <p className="text-xs text-white/90 mt-1">
                  Learn from graduates who have progressed into professional careers and higher education.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Career Opportunities Across Sectors */}
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
            <h3 className="font-serif font-bold text-xl text-white mb-4">Career Opportunities Across Sectors</h3>
            <div className="space-y-4">
              <div className="p-3 bg-white/10 rounded-lg">
                <h4 className="font-bold text-sm text-[#ffc107]">IT & Technology</h4>
                <p className="text-xs text-white/90 mt-1 font-medium">
                  Software • IT Services • Technical Support • Web & Applications
                </p>
              </div>
              <div className="p-3 bg-white/10 rounded-lg">
                <h4 className="font-bold text-sm text-[#ffc107]">Management & Business</h4>
                <p className="text-xs text-white/90 mt-1 font-medium">
                  Marketing • Sales • HR • Operations • Business Development
                </p>
              </div>
              <div className="p-3 bg-white/10 rounded-lg">
                <h4 className="font-bold text-sm text-[#ffc107]">Banking & Finance</h4>
                <p className="text-xs text-white/90 mt-1 font-medium">
                  Banking • Accounting • Finance • Insurance • Taxation
                </p>
              </div>
              <div className="p-3 bg-white/10 rounded-lg">
                <h4 className="font-bold text-sm text-[#ffc107]">Commerce & Corporate Services</h4>
                <p className="text-xs text-white/90 mt-1 font-medium">
                  Accounts • Business Operations • Financial Services • Corporate Functions
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-[1] flex justify-center">
          <Link href='/placements/training-placement'>
            <button className="inline-flex items-center justify-center gap-2 px-[30px] py-[14px] text-sm font-semibold rounded-pill transition-all duration-300 bg-white text-[#8F171C] hover:bg-white/90 hover:-translate-y-0.5">
              <Icon name="phone" className="w-4 h-4" />
              Explore Placement Records & Training Cell
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Placements;