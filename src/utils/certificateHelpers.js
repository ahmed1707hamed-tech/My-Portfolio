export const extractDriveFileId = (url) => {
  if (typeof url !== 'string') {
    return null;
  }

  const trimmed = url.trim();
  if (!trimmed) {
    return null;
  }

  const pathMatch = trimmed.match(/\/(?:file\/d|d)\/([a-zA-Z0-9_-]+)/);
  if (pathMatch) {
    return pathMatch[1];
  }

  const queryMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return queryMatch ? queryMatch[1] : null;
};

export const getCertificateFileType = (cert) => {
  if (cert?.type === 'pdf' || cert?.type === 'image') {
    return cert.type;
  }

  const source = cert?.fileUrl || cert?.image || cert?.link || '';
  if (/\.pdf(\?|$)/i.test(source)) {
    return 'pdf';
  }
  if (/\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(source)) {
    return 'image';
  }

  return 'drive';
};

export const getCertificateThumbnailUrl = (cert, width = 1200) => {
  if (typeof cert?.image === 'string' && cert.image.trim().length > 0) {
    return cert.image.trim();
  }

  const fileId = extractDriveFileId(cert?.link);
  if (!fileId) {
    return '';
  }

  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w${width}`;
};

export const getCertificateDrivePreviewUrl = (cert) => {
  const fileId = extractDriveFileId(cert?.link);
  if (!fileId) {
    return '';
  }

  return `https://drive.google.com/file/d/${fileId}/preview`;
};

export const getCertificateOpenUrl = (cert) => {
  if (typeof cert?.fileUrl === 'string' && cert.fileUrl.trim().length > 0) {
    return cert.fileUrl.trim();
  }

  if (typeof cert?.image === 'string' && cert.image.trim().length > 0) {
    return cert.image.trim();
  }

  const fileId = extractDriveFileId(cert?.link);
  if (fileId) {
    return getCertificateFileType(cert) === 'pdf'
      ? `https://drive.google.com/file/d/${fileId}/preview`
      : `https://drive.google.com/file/d/${fileId}/view?usp=sharing`;
  }

  return cert?.link || '#';
};

export const formatBookCounter = (index, total) => {
  const pad = (value) => String(value).padStart(2, '0');
  return `${pad(index + 1)} / ${pad(total)}`;
};

export const PORTFOLIO_CERTIFICATES = [
  {
    id: 'ccna-ccic',
    title: 'CCNA (Routing & Switching)',
    issuer: 'Consulting of Computers and Information Center (CCIC)',
    icon: 'fas fa-network-wired',
    type: 'image',
    image: '/certificates/ccna-routing-switching.jpg',
    link: 'https://drive.google.com/file/d/1YD5qmAfey_g-_9aaK0REpA1g1hiqJrZq/view?usp=sharing',
    verified: true,
  },
  {
    id: 'cloud-architect-nti',
    title: 'Cloud Architect',
    issuer: 'NTI & ITIDA',
    icon: 'fas fa-cloud',
    type: 'image',
    image: '/certificates/cloud-architect-nti.jpg',
    link: 'https://drive.google.com/file/d/1NOJIJPQBwv1wz5SvVMm1efic2YsoWwX9/view?usp=sharing',
    verified: true,
  },
  {
    id: 'redhat-iti',
    title: 'Red Hat System Administration',
    issuer: 'ITI & Mahara-Tech',
    icon: 'fab fa-redhat',
    type: 'image',
    image: '/certificates/redhat-system-admin.jpg',
    link: 'https://drive.google.com/file/d/1VKZByN-wcojpIwogLKwrp8nxNXabviHY/view?usp=sharing',
    verified: true,
  },
  {
    id: 'aws-udacity',
    title: 'Introduction to AWS Cloud',
    issuer: 'Udacity',
    icon: 'fab fa-aws',
    type: 'image',
    image: '/certificates/aws-cloud-udacity.jpg',
    link: 'https://drive.google.com/file/d/1punmTy1jZu4A9qIShVFX2CCAhm2r_Ber/view?usp=sharing',
    verified: true,
  },
  {
    id: 'cloud-sim-forage',
    title: 'Cloud Platform Job Simulation',
    issuer: 'Forage (Verizon Collaboration)',
    icon: 'fas fa-laptop-code',
    link: 'https://drive.google.com/file/d/1XlUoaxBmO_QXthSftTze-Bz5vlVK1hdE/view?usp=sharing',
    verified: true,
    requiresAccessFix: true,
  },
  {
    id: 'devops-gdg',
    title: 'DevOps Course Completion',
    issuer: 'GDG on Campus - Al-Azhar University (Season 7, 2026)',
    date: 'Season 7, 2026',
    icon: 'fas fa-code-branch',
    type: 'image',
    image: '/certificates/devops-gdg-2026.jpg',
    link: 'https://drive.google.com/file/d/1uZRWb-p4IJBqOuhkpoc82o--yiOxtCA9/view?usp=sharing',
    verified: true,
  },
];
