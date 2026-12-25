// Case-study detail for the project modal, keyed by GitHub repo name (lowercase).
// Content is based only on each project's existing description and tags.
export const caseStudyLabels = {
  en: { problem: 'The Problem', solution: 'What I Built', result: 'Result' },
  ar: { problem: 'المشكلة', solution: 'ما بنيته', result: 'النتيجة' },
};

export const caseStudies = {
  'telemedicine-devops-project': {
    en: {
      problem: 'A telemedicine service needs a frontend, backend, and database that can scale and stay observable in production, instead of a single manually managed deployment.',
      solution: 'Built a full-stack telemedicine platform (frontend, backend, PostgreSQL) and applied DevOps practices end to end: containerized with Docker, orchestrated on Kubernetes, CI/CD with GitHub Actions, infrastructure provisioned with Terraform, configuration with Ansible, monitoring with Prometheus and Grafana, and Nginx as the entry point, all on AWS.',
      result: 'A scalable telemedicine platform running on AWS with automated delivery, infrastructure as code, and monitoring in place.',
    },
    ar: {
      problem: 'خدمة الطب عن بُعد تحتاج واجهة أمامية وخلفية وقاعدة بيانات قابلة للتوسع وقابلة للمراقبة في بيئة الإنتاج، بدل نشر يدوي واحد.',
      solution: 'بنيت منصة طب عن بُعد متكاملة (واجهة أمامية وخلفية وPostgreSQL) وطبّقت ممارسات DevOps من البداية للنهاية: الحاويات بـ Docker، والتنسيق على Kubernetes، وCI/CD عبر GitHub Actions، والبنية التحتية بـ Terraform، والإعداد بـ Ansible، والمراقبة بـ Prometheus وGrafana، وNginx كنقطة دخول، وكل ذلك على AWS.',
      result: 'منصة طب عن بُعد قابلة للتوسع تعمل على AWS مع تسليم آلي وبنية تحتية ككود ومراقبة جاهزة.',
    },
  },
  'smart-inventory-devops': {
    en: {
      problem: 'Inventory management needs a reliable system that can be deployed and updated consistently, without manual server setup each time.',
      solution: 'Built a cloud-native inventory management system (frontend, backend, PostgreSQL) and deployed it on AWS using Docker containers, Kubernetes orchestration, a Jenkins CI/CD pipeline, Terraform for infrastructure, and Nginx.',
      result: 'An inventory platform deployed on AWS with containerized services, automated pipeline delivery, and infrastructure defined as code.',
    },
    ar: {
      problem: 'إدارة المخزون تحتاج نظامًا موثوقًا يمكن نشره وتحديثه باستمرار، من غير إعداد يدوي للخوادم في كل مرة.',
      solution: 'بنيت نظامًا سحابيًا لإدارة المخزون (واجهة أمامية وخلفية وPostgreSQL) ونشرته على AWS باستخدام حاويات Docker وتنسيق Kubernetes وخط CI/CD عبر Jenkins وTerraform للبنية التحتية وNginx.',
      result: 'منصة مخزون منشورة على AWS بخدمات داخل حاويات وتسليم آلي عبر خط أنابيب وبنية تحتية معرفة ككود.',
    },
  },
  'intelligent-traffic-devops': {
    en: {
      problem: 'Traffic monitoring is only useful if the data is live and the system itself is observable, so failures are visible instead of silent.',
      solution: 'Built a real-time traffic monitoring system (full-stack with PostgreSQL) with CI/CD and observability: Docker and Kubernetes for deployment, Jenkins for the pipeline, and Prometheus, Grafana, and Nginx for monitoring and access.',
      result: 'A real-time traffic dashboard with automated delivery and Prometheus/Grafana observability over the running system.',
    },
    ar: {
      problem: 'مراقبة حركة المرور لا تفيد إلا إذا كانت البيانات لحظية والنظام نفسه قابلًا للمراقبة، حتى تظهر الأعطال بدل أن تمر بصمت.',
      solution: 'بنيت نظام مراقبة حركة مرور لحظيًا (متكامل مع PostgreSQL) مزودًا بـ CI/CD ومراقبة شاملة: Docker وKubernetes للنشر، وJenkins لخط الأنابيب، وPrometheus وGrafana وNginx للمراقبة والوصول.',
      result: 'لوحة متابعة حركة مرور لحظية مع تسليم آلي ومراقبة عبر Prometheus وGrafana للنظام أثناء التشغيل.',
    },
  },
  'migration-app-aws': {
    en: {
      problem: 'A Node.js application running on on-premise infrastructure is limited in scalability and availability compared with cloud hosting.',
      solution: 'Migrated the Node.js application from on-premise infrastructure to AWS, using Terraform to define and provision the cloud infrastructure.',
      result: 'The application running on AWS with improved scalability and availability, and its infrastructure reproducible through Terraform.',
    },
    ar: {
      problem: 'تطبيق Node.js يعمل على بنية تحتية محلية محدود في قابلية التوسع والتوافر مقارنة بالاستضافة السحابية.',
      solution: 'رحّلت تطبيق Node.js من البنية التحتية المحلية إلى AWS، باستخدام Terraform لتعريف البنية التحتية السحابية وتجهيزها.',
      result: 'التطبيق يعمل على AWS بقابلية توسع وتوافر أفضل، وبنيته التحتية قابلة لإعادة الإنشاء عبر Terraform.',
    },
  },
  'student-serverless-api': {
    en: {
      problem: 'Managing student data through an API should not require running and maintaining a server full time.',
      solution: 'Built a serverless REST API using AWS Lambda for the functions and API Gateway as the entry point, handling student data without a managed server.',
      result: 'A working serverless REST API for student data on AWS Lambda and API Gateway.',
    },
    ar: {
      problem: 'إدارة بيانات الطلاب عبر واجهة برمجة تطبيقات لا يجب أن تتطلب تشغيل خادم وصيانته طوال الوقت.',
      solution: 'بنيت واجهة برمجة تطبيقات Serverless REST API باستخدام AWS Lambda للدوال وAPI Gateway كنقطة دخول، لمعالجة بيانات الطلاب من غير خادم مدار.',
      result: 'واجهة برمجة تطبيقات Serverless عاملة لبيانات الطلاب على AWS Lambda وAPI Gateway.',
    },
  },
  'devsecops_project': {
    en: {
      problem: 'Shipping software fast is risky if security checks happen manually or after deployment, instead of inside the delivery pipeline.',
      solution: 'Implemented an end-to-end DevSecOps pipeline: CI/CD automation with GitHub Actions, security scanning with Trivy and Gitleaks, Docker containerization of a Python/FastAPI app, Kubernetes deployment with Helm, GitOps delivery through Argo CD, infrastructure and configuration with Terraform and Ansible, and monitoring with Prometheus and Grafana.',
      result: 'A complete pipeline that builds, scans, and deploys the application to Kubernetes through GitOps, with monitoring over the deployed system.',
    },
    ar: {
      problem: 'إطلاق البرمجيات بسرعة محفوف بالمخاطر إذا كانت فحوصات الأمان تتم يدويًا أو بعد النشر، بدل أن تكون داخل خط التسليم نفسه.',
      solution: 'نفّذت خط DevSecOps متكاملًا: أتمتة CI/CD عبر GitHub Actions، وفحص أمان بـ Trivy وGitleaks، وبناء حاويات Docker لتطبيق Python/FastAPI، والنشر على Kubernetes بـ Helm، والتسليم بأسلوب GitOps عبر Argo CD، والبنية التحتية والإعداد بـ Terraform وAnsible، والمراقبة بـ Prometheus وGrafana.',
      result: 'خط متكامل يبني التطبيق ويفحصه وينشره على Kubernetes عبر GitOps، مع مراقبة للنظام المنشور.',
    },
  },
};

export const getCaseStudy = (project, language) => {
  const repo = (project?.repo || project?.github || '').toLowerCase();
  const slug = repo.split('/').filter(Boolean).pop();
  const entry = slug ? caseStudies[slug] : null;
  if (!entry) return null;
  return entry[language] || entry.en;
};
