// Google Scholar profile snapshot: December 2026.
// Selected publications use counts from the same snapshot and publisher/Scholar links.
export const researchMetrics = {
  "sourceLabel": "Google Scholar",
  "profileUrl": "https://scholar.google.com/citations?user=WbUqDG8AAAAJ&hl=en",
  "snapshot": "December 2026",
  "allTime": {
    "citations": 383,
    "hIndex": 8,
    "i10Index": 8
  },
  "since2021": {
    "citations": 361,
    "hIndex": 8,
    "i10Index": 7
  }
};

export interface ResearchPublication {
  title: string;
  authors: string;
  tags: string[];
  citations: number;
  citationAsterisk?: boolean;
  link: string;
}

export const researchPublications: ResearchPublication[] = [
  {
    "title": "Resilient Edge Computing Framework for Autonomous, Secure, and Energy-Aware Systems",
    "authors": "SU Zaman, S Afrin, SKA Zaidi, KSA Islam. World Journal of Advanced Engineering Technology and Sciences 18(1), 105–121 (2026).",
    "tags": [
      "Edge Computing",
      "Cybersecurity",
      "Energy-Aware Systems"
    ],
    "citations": 46,
    "link": "https://doi.org/10.30574/wjaets.2026.18.1.1577"
  },
  {
    "title": "Distributed Edge Intelligence for Energy and Transportation Systems",
    "authors": "S Afrin, SU Zaman, KSA Islam, SKA Zaidi. World Journal of Advanced Engineering Technology and Sciences 18(1), 280–297 (2026).",
    "tags": [
      "Edge Intelligence",
      "Transportation",
      "Energy Systems"
    ],
    "citations": 28,
    "link": "https://doi.org/10.30574/wjaets.2026.18.1.0049"
  },
  {
    "title": "Blockchain-Secured Communication for Industrial IoT and Aviation Control Systems",
    "authors": "SKA Zaidi, KSA Islam, SU Zaman, S Afrin. International Journal of Scientific Research and Engineering Development 9(1), 234–250 (2026).",
    "tags": [
      "Blockchain Security",
      "Industrial IoT",
      "Secure Communication"
    ],
    "citations": 28,
    "link": "https://doi.org/10.5281/zenodo.18278261"
  },
  {
    "title": "Federated Learning for Secure Industrial Automation and Grid Optimization",
    "authors": "KSA Islam, SKA Zaidi, S Afrin, SU Zaman. Global Journal of Engineering and Technology Advances 26(1), 25–40 (2026).",
    "tags": [
      "Federated Learning",
      "Industrial Cybersecurity",
      "Smart Grid"
    ],
    "citations": 38,
    "link": "https://doi.org/10.30574/gjeta.2026.26.1.0360"
  },
  {
    "title": "Enhancing Security in Cloud-Based IAM Systems Using Real-Time Anomaly Detection",
    "authors": "SU Zaman. International Journal of Scientific Research and Engineering Development 8(6), 2292–2304 (2025).",
    "tags": [
      "Cloud Security",
      "Identity and Access Management",
      "Anomaly Detection"
    ],
    "citations": 49,
    "citationAsterisk": true,
    "link": "https://doi.org/10.5281/zenodo.17926883"
  },
  {
    "title": "Vulnerability Management and Automated Incident Response in Corporate Networks",
    "authors": "SU Zaman. International Journal of Scientific Research and Engineering Development 8(5), 2275–2286 (2025).",
    "tags": [
      "Vulnerability Management",
      "Incident Response",
      "Enterprise Security"
    ],
    "citations": 43,
    "link": "https://doi.org/10.5281/zenodo.17862320"
  },
  {
    "title": "Detection of Anemia from Image of the Anterior Conjunctiva of the Eye by Image Processing and Thresholding",
    "authors": "A Tamir, CS Jahan, MS Saif, SU Zaman, MM Islam, AI Khan, SA Fattah, et al. 2017 IEEE Region 10 Humanitarian Technology Conference (R10-HTC), 697–701 (2017).",
    "tags": [
      "Computer Vision",
      "Medical Technology",
      "Image Processing"
    ],
    "citations": 105,
    "link": "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=WbUqDG8AAAAJ&citation_for_view=WbUqDG8AAAAJ:u-x6o8ySG0sC"
  },
  {
    "title": "Predictive Real-Time Beat Tracking from Music for Embedded Application",
    "authors": "I Al-Hussaini, AI Humayun, S Alam, SI Foysal, A Al Masud, A Mahmud, SU Zaman, et al. 2018 IEEE Conference on Multimedia Information Processing and Retrieval (2018).",
    "tags": [
      "Signal Processing",
      "Embedded Systems",
      "Audio Analysis"
    ],
    "citations": 11,
    "link": "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=WbUqDG8AAAAJ&citation_for_view=WbUqDG8AAAAJ:d1gkVwhDpl0C"
  },
  {
    "title": "Automatic Rail Crossing Alarming System",
    "authors": "SU Zaman, S Hossairr, C Shahnaz. 2018 IEEE International WIE Conference on Electrical and Computer Engineering (2018).",
    "tags": [
      "Transportation Safety",
      "Embedded Systems",
      "Signal Processing"
    ],
    "citations": 8,
    "link": "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=WbUqDG8AAAAJ&citation_for_view=WbUqDG8AAAAJ:u5HHmVD_uO8C"
  }
];
