import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Import images directly for Vite to handle properly
// This is the most reliable way to handle assets with GitHub Pages
import cysaImage from '@/assets/images/comptia-cysa.png';
import securityImage from '@/assets/images/comptia-security.png';
import networkImage from '@/assets/images/comptia-network.png';
import googleImage from '@/assets/images/google-cybersecurity.png';

const CertificationsSection: React.FC = () => {
  // Use imported images directly - this works in both dev and production
  const certifications = [
    {
      title: 'CompTIA CySA+',
      imagePath: cysaImage, 
      credlyId: '5d490d6e-c215-4bc2-b009-e1b42bd23375'
    },
    {
      title: 'CompTIA Security+',
      imagePath: securityImage,
      credlyId: '8c0aebe3-fe5b-49f7-8d16-73c8fb5b3131'
    },
    {
      title: 'CompTIA Network+',
      imagePath: networkImage,
      credlyId: 'c06bfb3f-1cce-4fa3-938a-155e9c44e8c2'
    },
    {
      title: 'Google Cybersecurity',
      imagePath: googleImage,
      credlyId: '91a30e25-14c8-4452-899a-7978007f14b6'
    }
  ];

  return (
    <section id="certifications" className="py-16 bg-[#14213D] text-white">
      <div className="container mx-auto px-4">
        <div id="recognition" className="mx-auto mb-16 max-w-4xl scroll-mt-24">
          <h2 className="mb-7 text-center text-3xl font-serif font-bold">Professional Recognition</h2>
          <article className="rounded-xl border border-[#FCA311]/50 bg-white/5 p-6 shadow-lg sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#FCA311]/60 bg-[#FCA311]/10">
                <Award aria-hidden="true" className="h-9 w-9 text-[#FCA311]" />
              </div>
              <div className="flex-1">
                <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#FCA311]">Public acknowledgment · 2026</div>
                <h3 className="text-2xl font-serif font-bold text-white">City of New York | Cybersecurity Researcher Recognition</h3>
                <p className="mt-3 leading-relaxed text-[#E5E5E5]">Publicly acknowledged by the City of New York's Vulnerability Disclosure Program for the responsible disclosure of a valid security vulnerability within municipal digital infrastructure.</p>
                <a
                  href="https://nyc.responsibledisclosure.com/hc/en-us/articles/20413464091155-Acknowledgements"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-[#FCA311] hover:underline focus-visible:outline focus-visible:outline-[#FCA311]"
                >
                  Verify official recognition <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        </div>

        <div className="flex items-center justify-center gap-3 mb-12">
          <Award className="h-8 w-8 text-[#FCA311]" />
          <h2 className="text-3xl font-serif font-bold text-center">
            Professional Certifications & Engineering Exams
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 justify-items-center">
          {certifications.map((cert, index) => (
            <div key={index} className="flex flex-col items-center max-w-[220px]">
              <div className="mb-6 w-40 h-40 flex items-center justify-center">
                <img 
                  src={cert.imagePath} 
                  alt={cert.title} 
                  className="w-full h-full object-contain"
                />
              </div>
              
              <h3 className="text-lg font-medium text-white text-center mb-1">
                {cert.title}
              </h3>
              
              <p className="text-sm text-[#FCA311] mb-3 text-center">
                Verified by Credly
              </p>
              
              <Button 
                asChild
                variant="outline"
                size="sm"
                className="bg-transparent border-[#FCA311] text-[#FCA311] hover:bg-[#FCA311] hover:text-white flex items-center gap-1"
              >
                <a 
                  href={`https://www.credly.com/badges/${cert.credlyId}/public_url`}
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-3.5 w-3.5 mr-1" />
                  Verify
                </a>
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 mx-auto flex max-w-2xl items-center gap-5 rounded-lg border border-[#FCA311]/40 p-6">
          <Award aria-hidden="true" className="h-10 w-10 shrink-0 text-[#FCA311]" />
          <div>
            <h3 className="text-lg font-medium text-white">NCEES Fundamentals of Engineering (FE) Examination</h3>
            <p className="mt-1 text-sm font-medium text-[#FCA311]">Examination Successfully Completed</p>
            <p className="mt-2 text-sm leading-relaxed text-[#E5E5E5]">A nationally recognized engineering examination and a key milestone on the pathway to Professional Engineer (PE) licensure.</p>
          </div>
        </div>

        <div className="mt-14 text-center">
          <p className="text-[#E5E5E5] max-w-2xl mx-auto">
            View my complete certification profile on{' '}
            <a 
              href="https://www.credly.com/users/sums-uz-zaman/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#FCA311] hover:underline"
            >
              Credly
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
