import PublicationCard from '@/components/ui/publication-card';
import { motion } from 'framer-motion';
import { researchMetrics, researchPublications } from '@/data/research-data';

const PublicationsSection = () => {
  const { allTime, since2021, profileUrl, snapshot } = researchMetrics;
  const recentPercent = Math.round((since2021.citations / allTime.citations) * 100);
  const earlierCitations = allTime.citations - since2021.citations;
  const metrics = [
    { label: 'Total Citations', total: allTime.citations, recent: since2021.citations },
    { label: 'h-index', total: allTime.hIndex, recent: since2021.hIndex },
    { label: 'i10-index', total: allTime.i10Index, recent: since2021.i10Index }
  ];

  return (
    <section id="publications" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl font-serif font-bold mb-12 text-[#14213D] text-center"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Publications & Research Impact
        </motion.h2>
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h3 className="text-2xl font-serif font-bold text-[#14213D]">Citation Metrics</h3>
            <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#14213D] hover:underline">Google Scholar Profile →</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {metrics.map(metric => (
              <div key={metric.label} className="bg-[#E5E5E5] p-6 rounded-lg shadow-sm">
                <h4 className="text-sm text-[#14213D] mb-2">{metric.label}</h4>
                <div className="flex items-end flex-wrap gap-2 justify-between">
                  <div className="text-3xl font-bold text-[#14213D]">{metric.total}</div>
                  <div className="text-sm text-[#14213D]"><span className="font-semibold">{metric.recent}</span> since 2021</div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-[#E5E5E5] rounded-lg p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <h4 className="text-lg font-serif font-bold text-[#14213D]">Citation Impact Since 2021</h4>
              <span className="text-2xl font-bold text-[#14213D]">{recentPercent}%</span>
            </div>
            <div className="h-5 rounded-full overflow-hidden bg-[#14213D]/25" role="img" aria-label={since2021.citations + ' citations since 2021; ' + earlierCitations + ' earlier citations'}>
              <motion.div initial={{ width: 0 }} whileInView={{ width: recentPercent + '%' }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="h-full bg-[#FCA311]" />
            </div>
            <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-[#14213D]">
              <span><strong>{since2021.citations}</strong> since 2021</span>
              <span><strong>{earlierCitations}</strong> before 2021</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#14213D]/70">Source: Google Scholar profile, {snapshot} snapshot.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-2xl font-serif font-bold mb-6 text-[#14213D]">Selected Research Publications</h3>
          <div className="space-y-6">
            {researchPublications.map(publication => (
              <PublicationCard key={publication.title} {...publication} />
            ))}
          </div>
          <p className="mt-4 text-xs text-[#14213D]/70">* Asterisk reproduced as displayed by Google Scholar. Citation counts reflect the profile snapshot above.</p>
          <div className="mt-6 text-center">
            <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex px-5 py-3 rounded border border-[#14213D] text-[#14213D] font-semibold hover:bg-[#14213D] hover:text-white transition-colors">View full publication profile →</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PublicationsSection;
