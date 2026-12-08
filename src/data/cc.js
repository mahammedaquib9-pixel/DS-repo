// Cloud Computing course handout (CHO). Module titles, periods and topic text
// follow the supplied handout; nothing is inferred beyond that text.
export const ccCourse = {
  code: "CC",
  title: "Cloud Computing",
  shortLine: "Course handout for Cloud Computing.",
  faculty: "Not specified",
  modules: [
    {
      number: "01",
      title: "Fundamental Cloud Computing and Virtualization",
      periods: 10,
      sections: [
        {
          heading: "Cloud Computing",
          topics: [
            "Origin and influences",
            "Basic concepts and terminology",
            "Goals and benefits",
            "Risks and challenges",
            "Roles and boundaries",
            "Cloud characteristics",
          ],
        },
        {
          heading: "Introduction to Virtualization",
          topics: [
            "Characteristics",
            "Taxonomy of virtualization technologies",
            "Pros and cons of virtualization",
            "Virtualization technologies: Xen, VMware and Hyper-V",
          ],
        },
      ],
    },
    {
      number: "02",
      title: "Understanding Cloud Models and Architectures",
      periods: 8,
      sections: [
        {
          heading: "Cloud Models",
          topics: [
            "NIST model",
            "Cloud Cube model",
            "Deployment models: Public, Private, Hybrid and Community",
            "Service models: IaaS, PaaS and SaaS",
          ],
        },
        {
          heading: "Understanding Cloud Architecture",
          topics: [
            "Exploring the Cloud Computing Stack: Composability, Infrastructure, Platforms, Virtual Appliances, Communication Protocols, Applications",
            "Connecting to the Cloud: The Jolicloud Netbook OS and Chromium OS — The Browser as an Operating System",
          ],
        },
      ],
    },
    {
      number: "03",
      title: "Understanding Cloud Services, Applications and Capacity Planning",
      periods: 9,
      sections: [
        {
          heading: "Understanding Cloud Services and Applications",
          topics: [
            "Infrastructure as a Service (IaaS): workloads, pods, aggregation and silos",
            "Platform as a Service (PaaS)",
            "Software as a Service (SaaS): SaaS characteristics, Open SaaS and SOA, Salesforce.com and CRM SaaS",
            "Identity as a Service (IDaaS): identity, networked identity service classes, identity system codes of conduct, IDaaS interoperability",
            "Compliance as a Service (CaaS)",
          ],
        },
        {
          heading: "Capacity Planning",
          topics: [
            "Defining baseline and metrics: baseline measurements, system metrics, load testing, resource ceilings, server and instance types",
            "Network capacity and scaling",
          ],
        },
      ],
    },
    {
      number: "04",
      title: "Exploring Platform as a Service (PaaS)",
      periods: 10,
      sections: [
        {
          heading: "PaaS Application Frameworks",
          topics: [
            "Drupal",
            "Eccentex AppBase 3.0",
            "LongJump",
            "Squarespace",
            "WaveMaker",
            "Wolf Frameworks",
          ],
        },
        {
          heading: "Exploring PaaS using Google Web Services",
          topics: [
            "Surveying the Google application portfolio",
            "Google Toolkit",
            "Working with Google App Engine",
          ],
        },
        {
          heading: "Exploring PaaS using Microsoft Cloud Services",
          topics: [
            "Exploring Microsoft Cloud Services",
            "Defining the Windows Azure Platform",
            "Windows Live: Windows Live Essentials, Windows Live Home and Windows Live for Mobile",
          ],
        },
      ],
    },
    {
      number: "05",
      title: "Exploring Infrastructure as a Service (IaaS)",
      periods: 8,
      sections: [
        {
          heading: "Amazon Web Services",
          topics: ["Amazon Web Service components and services"],
        },
        {
          heading: "Elastic Compute Cloud (EC2)",
          topics: [
            "Amazon Machine Images",
            "Pricing models",
            "System images and software",
            "Creating an account and instance on EC2",
          ],
        },
        {
          heading: "Amazon Storage Systems",
          topics: [
            "Amazon Simple Storage System (S3)",
            "Amazon Elastic Block Store (EBS)",
            "CloudFront",
          ],
        },
        {
          heading: "Amazon Database Services",
          topics: [
            "Amazon SimpleDB",
            "Amazon Relational Database Service (RDS)",
            "Choosing a database for AWS",
          ],
        },
      ],
    },
  ],
};

export const ccTotalPeriods = ccCourse.modules.reduce((sum, m) => sum + m.periods, 0);
