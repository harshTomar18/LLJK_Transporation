const fs = require('fs');
const path = require('path');

// List of all pages to re-theme
const pagesData = [
  {
    fileName: 'CostAndCommercialManagement.jsx',
    className: 'ccm-page',
    prefix: 'ccm',
    color: '#00e5a3',
    subtitleTop: 'LOGISTICS SERVICES',
    heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
    title: 'FREIGHT COST MANAGEMENT',
    tagline: 'Data-driven freight auditing, rate optimization, and fuel expense control.',
    intro: 'Achieving cost certainty and maximizing value across global supply chain networks.',
    highlight: 'We actively manage transportation spend, mitigating volatile carrier rates and optimization risks through advanced data audit analytics.',
    paragraphs: [
      'In today’s global market, managing shipping spend requires deep insight. Our freight cost management service provides an innovative approach to auditing, rate negotiation, and financial control at every node of your distribution network.',
      'We support shippers in facing complex freight tariff issues, using our transport market intelligence to establish robust pricing frameworks. Our systems audit invoices automatically to correct billing errors and prevent overpayments.',
      'By analyzing fuel surcharges, accessorial fees, and spot-market fluctuations, we collaborate with our clients to design smarter procurement models. This ensures high-velocity transport stays within budget while maintaining capacity commitments.'
    ],
    accordions: [
      {
        title: 'Data-Led Cargo Auditing',
        content: 'We cross-reference every carrier invoice against rate contracts and shipping logs, identifying billing errors automatically to secure immediate recovery.'
      },
      {
        title: 'Carrier Rate Negotiation',
        content: 'Leveraging aggregate volume models, we negotiate strategic tariffs with ocean, air, and truck carriers to protect profit margins.'
      },
      {
        title: 'Fuel Surcharge Mitigations',
        content: 'We index fuel adjustments to market metrics, helping shippers mitigate fuel price volatility and forecast transport expenses.'
      },
      {
        title: 'Total Landing Cost Visibility',
        content: 'Our analytics dashboards calculate end-to-end delivery costs down to the SKU level, providing complete transparency into supply chain economics.'
      }
    ]
  },
  {
    fileName: 'PmoAndPlanning.jsx',
    className: 'pmo-page',
    prefix: 'pmo',
    color: '#00e5a3',
    subtitleTop: 'LOGISTICS SERVICES',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop',
    title: 'WAREHOUSE PLANNING & SCHEDULING',
    tagline: 'Optimizing supply chain timelines, slotting strategies, and inventory scheduling.',
    intro: 'Designing high-efficiency schedules to balance warehouse throughput and shipping speeds.',
    highlight: 'No distribution footprint is too complex for our logistics teams to coordinate through a centralized planning control tower.',
    paragraphs: [
      'Efficient warehousing relies on precise timing. Our planning service integrates warehouse layout planning, dock scheduling, and labor forecasting to maximize daily fulfillment volume.',
      'We set up standardized WMS (Warehouse Management System) schedules that coordinate carrier arrivals with internal slotting speeds. This minimizes container detention times and driver wait slots.',
      'Integrating directly with your enterprise resource systems, our planners bring deep operational experience to establish resilient, productive hub environments from day one.'
    ],
    accordions: [
      {
        title: 'Dynamic Dock Slotting',
        content: 'We schedule inbound and outbound trucks in real-time, preventing cargo yard bottlenecks and maximizing bay door utilization.'
      },
      {
        title: 'Inventory Slotting Optimization',
        content: 'Analyzing product velocity, we locate high-demand SKUs near dispatch points, minimizing forklift travel distance and labor times.'
      },
      {
        title: 'Labor Capacity Management',
        content: 'We forecast processing requirements based on supply schedules, ensuring staffing levels match peak shipping hours without overhead.'
      },
      {
        title: 'Central Control Tower Visibility',
        content: 'Our software provides real-time dashboarding of inventory levels, shipment status, and warehouse productivity KPIs.'
      }
    ]
  },
  {
    fileName: 'ProgrammeAndProjectManagement.jsx',
    className: 'ppm-page',
    prefix: 'ppm',
    color: '#00e5a3',
    subtitleTop: 'LOGISTICS SERVICES',
    heroImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop',
    title: 'PROJECT CARGO MANAGEMENT',
    tagline: 'Handling complex, high-value, and out-of-gauge heavy lift shipments.',
    intro: 'Orchestrating specialized shipping methods for complex, non-standard cargo requirements.',
    highlight: 'We move the unmovable. From industrial components to aerospace machinery, we manage heavy-lift shipping with precise engineering.',
    paragraphs: [
      'Certain shipments exceed the bounds of standard container boxes. Our project cargo division designs customized transport schemes for oversized machinery, wind turbines, and industrial assets.',
      'We handle full and part cargo vessel charters, air cargo allocations, and heavy-haul road clearances. We manage permit applications and route surveys to assure safe transit through every transport link.',
      'With hands-on operations experience, our teams coordinate multi-modal transfers under tight timelines, delivering heavy assets safely to their final sites.'
    ],
    accordions: [
      {
        title: 'Out-of-Gauge Logistics',
        content: 'We engineer multi-axle vehicle transfers and vessel deck positioning to ship oversized equipment safely across continents.'
      },
      {
        title: 'Vessel & Aircraft Charters',
        content: 'For urgent or immense cargo, we charter cargo aircraft and bulk carriers, coordinating port operations directly.'
      },
      {
        title: 'Route Engineering & Permitting',
        content: 'We conduct physical route surveys to evaluate road clearances, bridges, and secure local transport authorizations.'
      },
      {
        title: 'End-to-End On-Site Supervision',
        content: 'Our cargo specialists monitor loading, lashing, crane lifting, and installation points, ensuring zero damage.'
      }
    ]
  },
  {
    fileName: 'ResponsibleBusiness.jsx',
    className: 'rb-page',
    prefix: 'rb',
    color: '#00e5a3',
    subtitleTop: 'LOGISTICS SERVICES',
    heroImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=800&auto=format&fit=crop',
    title: 'ETHICAL SUPPLY CHAINS',
    tagline: 'Ensuring human rights, fair labor, and transparent operations across our global network.',
    intro: 'Upholding strict social standards from manufacturing warehouses to last-mile fleets.',
    highlight: 'We believe responsible logistics is built on social accountability, fair treatment, and supply chain transparency.',
    paragraphs: [
      'Global supply chains rely on millions of warehouse operators and drivers. We verify that every supplier and sub-contractor inside our network adheres to ethical labor standards and fair compensation.',
      'Through audits and traceability protocols, we identify and eliminate exploitation risks inside transport routes. We support sub-contractors in maintaining safe vehicle working conditions.',
      'Collaborating with regional logistics partners, we build inclusive supply networks that support local operations and promote ethical growth.'
    ],
    accordions: [
      {
        title: 'Subcontractor Social Code',
        content: 'We enforce strict codes of conduct covering working hours, fair wages, and vehicle safety across all carrier networks.'
      },
      {
        title: 'Traceability & Verification',
        content: 'Using digital cargo tracking systems, we verify the origin and routing of raw materials to guarantee ethical sourcing.'
      },
      {
        title: 'Ethical Logistics Auditing',
        content: 'We conduct unannounced audits at distribution nodes and carrier centers, verifying labor compliance.'
      },
      {
        title: 'Operations Inclusion Programs',
        content: 'We partner with supplier networks to provide training and technical support to local transport operators.'
      }
    ]
  },
  {
    fileName: 'Building.jsx',
    className: 'bld-page',
    prefix: 'bld',
    color: '#e60050',
    subtitleTop: 'INFRASTRUCTURE',
    heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
    title: 'WAREHOUSE INFRASTRUCTURE',
    tagline: 'Building automated, scalable fulfillment centers and logistics hubs.',
    intro: 'Engineering modern distribution structures designed to host high-velocity sorting networks.',
    highlight: 'We build modern fulfillment infrastructure designed to power global commerce and automated storage.',
    paragraphs: [
      'Effective shipping networks start with smart physical layouts. We design and build warehouses, cold stores, and parcel sorting hubs that maximize storage capacity and transit speeds.',
      'Our team coordinates racking setups, automated sorting conveyers, and high-efficiency loading bays to create optimized storage environments.',
      'By integrating structural durability with advanced sorting layouts, we build logistics infrastructures that grow with client demand.'
    ],
    accordions: [
      {
        title: 'Automated Sorting Hubs',
        content: 'We construct high-speed distribution nodes that incorporate parcel scanning, conveyor networks, and robotics space.'
      },
      {
        title: 'Eco-Friendly Storage Hubs',
        content: 'We build warehouse structures utilizing solar energy, water recycling, and energy-efficient lighting systems.'
      },
      {
        title: 'Optimized Racking Systems',
        content: 'We install high-capacity rack bays and automated crane storage systems that maximize warehouse volume.'
      }
    ]
  },
  {
    fileName: 'Infrastructure.jsx',
    className: 'inf-page',
    prefix: 'inf',
    color: '#e60050',
    subtitleTop: 'INFRASTRUCTURE',
    heroImage: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=800&auto=format&fit=crop',
    title: 'TRANSPORT INFRASTRUCTURE',
    tagline: 'Developing sea ports, airport cargo terminals, and rail transport lines.',
    intro: 'Powering intermodal connections by building resilient transport structures.',
    highlight: 'We build the transport structures that enable global logistics to operate smoothly across sea, air, and land.',
    paragraphs: [
      'Global trade depends on infrastructure. We manage the development of cargo terminals, port terminals, rail freight yards, and airport facilities.',
      'We coordinate heavy engineering works to expand cargo handling capacity, installing gantry foundations, airfield tarmac spaces, and rail links.',
      'By integrating multi-modal routes, we build transport infrastructures that reduce cargo transit times and withstand demanding weather conditions.'
    ],
    accordions: [
      {
        title: 'Sea Port Terminals',
        content: 'We develop quay foundations, crane rails, and terminal yards to support ultra-large container ships.'
      },
      {
        title: 'Air Freight Cargo Terminal',
        content: 'We design and construct airside cargo centers, featuring quick-load bays and specialized storage.'
      },
      {
        title: 'Rail Freight Corridors',
        content: 'We install rail spur connections and heavy-load yards to link warehouses directly to main train networks.'
      }
    ]
  },
  {
    fileName: 'MechanicalElectricalAndPlumbing.jsx',
    className: 'mep-page',
    prefix: 'mep',
    color: '#e60050',
    subtitleTop: 'INFRASTRUCTURE',
    heroImage: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?q=80&w=800&auto=format&fit=crop',
    title: 'COLD CHAIN & SPECIALIZED SYSTEMS',
    tagline: 'Temperature-controlled HVAC, backup power, and monitoring systems.',
    intro: 'Engineering temperature-stable environments to protect food and medical cargo.',
    highlight: 'We design and install thermal storage systems that protect vulnerable freight throughout transit.',
    paragraphs: [
      'Perishable cargo requires constant climate conditions. We install specialized refrigeration, air handling, and sensor systems in warehouses and transport containers.',
      'Our team sets up fail-safe backup generators and climate zones to maintain specific temperatures for medical and food supplies.',
      'By deploying advanced environmental controls, we ensure cold chain logistics maintain cargo quality and meet regulatory guidelines.'
    ],
    accordions: [
      {
        title: 'Refrigerated Zones',
        content: 'We install industrial cooling systems that create precise zones, from deep-freeze compartments to mild chilling.'
      },
      {
        title: 'Real-Time Climate Tracking',
        content: 'We deploy connected IoT sensors to track humidity and temperature, alerting operators to any fluctuations.'
      },
      {
        title: 'Fail-Safe Power Backup',
        content: 'We design automatic backup generators to keep cold storage facilities running during power failures.'
      }
    ]
  },
  {
    fileName: 'CitiesAndPlaces.jsx',
    className: 'cap-page',
    prefix: 'cap',
    color: '#f2a900',
    subtitleTop: 'SECTORS',
    heroImage: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop',
    title: 'LAST-MILE URBAN LOGISTICS',
    tagline: 'Optimizing final-mile parcel delivery inside congested metropolitan areas.',
    intro: 'Deploying high-efficiency networks to deliver cargo to homes and storefronts rapidly.',
    highlight: 'We coordinate urban final-mile routes, utilizing mini-fulfillment centers and electric vehicle fleets.',
    paragraphs: [
      'Urban delivery requires speed and clean operation. Our last-mile service utilizes micro-hubs located inside major cities to dispatch parcels quickly.',
      'We implement intelligent routing software to schedule electric delivery vans, avoiding city traffic and cutting transit times.',
      'By placing warehousing closer to consumers, we help businesses achieve reliable same-day deliveries and reduce emissions.'
    ],
    accordions: [
      {
        title: 'Urban Micro-Hubs',
        content: 'We establish small fulfillment locations in city centers, enabling rapid dispatch and short transit times.'
      },
      {
        title: 'Electric Delivery Fleets',
        content: 'We operate low-emission electric vans and cargo bikes to deliver packages cleanly in city zones.'
      },
      {
        title: 'Smart Routing Solutions',
        content: 'Our software optimizes delivery paths in real-time, helping drivers avoid congestion and complete routes on time.'
      }
    ]
  },
  {
    fileName: 'DefenceAndNationalSecurity.jsx',
    className: 'dns-page',
    prefix: 'dns',
    color: '#f2a900',
    subtitleTop: 'SECTORS',
    heroImage: 'https://images.unsplash.com/photo-1579710039814-2fa3972635cc?q=80&w=800&auto=format&fit=crop',
    title: 'DEFENSE & SECURE LOGISTICS',
    tagline: 'High-security transport, tactical supply operations, and military cargo delivery.',
    intro: 'Managing secure shipping routes to move critical defense materials safely.',
    highlight: 'We provide secure transport operations, utilizing vetted personnel and armored transit vehicles.',
    paragraphs: [
      'Security is paramount for defense cargo. Our secure logistics division coordinates armored transport, secure storage, and cleared logistics staff.',
      'We comply with strict military guidelines to transport high-value hardware, technology, and sensitive materials securely.',
      'By using encrypted communication networks, we monitor secure cargo throughout transit, ensuring safe delivery.'
    ],
    accordions: [
      {
        title: 'Secure Cargo Handling',
        content: 'We utilize certified logistics centers and security-vetted personnel to store and pack sensitive cargo.'
      },
      {
        title: 'Tactical Transit Routes',
        content: 'We coordinate secured transport fleets, including armored road vehicles and secure rail cars, to ship materials.'
      },
      {
        title: 'Encrypted Fleet Monitoring',
        content: 'We monitor transport vehicles via encrypted satellite tracking, providing security updates.'
      }
    ]
  },
  {
    fileName: 'HealthAndLifeSciences.jsx',
    className: 'hls-page',
    prefix: 'hls',
    color: '#f2a900',
    subtitleTop: 'SECTORS',
    heroImage: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?q=80&w=800&auto=format&fit=crop',
    title: 'HEALTHCARE & PHARMA LOGISTICS',
    tagline: 'GDP-compliant shipping for medicines, medical equipment, and clinical trials.',
    intro: 'Delivering sensitive healthcare shipments safely through climate-controlled networks.',
    highlight: 'We offer GDP-certified logistics, ensuring medical cargo is transported under stable conditions.',
    paragraphs: [
      'Medical shipments demand clean, temperature-stable transport. We manage healthcare networks that distribute medicines, vaccines, and medical devices.',
      'Our team coordinates GDP-compliant transport vehicles and cold-storage hubs to prevent temperature deviations.',
      'By using monitored packaging, we protect vulnerable pharmaceutical cargo from factory to pharmacy.'
    ],
    accordions: [
      {
        title: 'GDP Transport Standards',
        content: 'We run transport networks that comply with Good Distribution Practices, keeping medicines safe.'
      },
      {
        title: 'Deep-Freeze Capabilities',
        content: 'We store and ship biologics at temperatures down to -80°C, utilizing specialized dry ice packaging.'
      },
      {
        title: 'Clinical Cargo Dispatch',
        content: 'We coordinate clinical trials logistics, delivering sensitive test supplies directly to laboratories.'
      }
    ]
  },
  {
    fileName: 'Mobility.jsx',
    className: 'mob-page',
    prefix: 'mob',
    color: '#f2a900',
    subtitleTop: 'SECTORS',
    heroImage: 'https://images.unsplash.com/photo-1584466977773-e625c37cdd50?q=80&w=800&auto=format&fit=crop',
    title: 'INTERMODAL FREIGHT',
    tagline: 'Coordinating sea, air, rail, and road transport for optimal delivery.',
    intro: 'Combining transport modes to minimize shipping costs and maximize speeds.',
    highlight: 'We integrate multi-modal transport networks, moving container cargo smoothly across transit points.',
    paragraphs: [
      'Single transport modes are not always sufficient. We coordinate intermodal shipping routes that combine trucking, rail, ocean, and air freight.',
      'We handle container transfers at major terminals, moving cargo from ship to train to truck without unpacking.',
      'By analyzing carrier pricing and travel paths, we build intermodal schedules that reduce fuel use and transport costs.'
    ],
    accordions: [
      {
        title: 'Sea-to-Air Shipping',
        content: 'We connect ocean arrivals directly to air freight cargo bays, speeding up transit for time-sensitive cargo.'
      },
      {
        title: 'Road-to-Rail Connections',
        content: 'We move container freight from road trucks to train networks, reducing emissions over long routes.'
      },
      {
        title: 'Container Optimization',
        content: 'We utilize standardized container sizes, maximizing space and saving transport costs.'
      }
    ]
  },
  {
    fileName: 'Resilience.jsx',
    className: 'res-page',
    prefix: 'res',
    color: '#f2a900',
    subtitleTop: 'SECTORS',
    heroImage: 'https://images.unsplash.com/photo-1524522173746-f628baad3644?q=80&w=800&auto=format&fit=crop',
    title: 'SUPPLY CHAIN RESILIENCE',
    tagline: 'Risk assessment, alternative routing, and cargo tracking systems.',
    intro: 'Securing shipping networks against port congestion and weather delays.',
    highlight: 'We analyze logistics networks, building backup routes to keep your supply lines moving during disruptions.',
    paragraphs: [
      'Transport delays can halt supply chains. We identify risks in transport corridors, setting up alternative routes before bottlenecks happen.',
      'We monitor cargo hubs in real-time, redirecting shipments if severe weather or port congestion slows down transport.',
      'By using diverse carrier partners, we protect cargo flows and keep deliveries moving to schedule.'
    ],
    accordions: [
      {
        title: 'Real-Time Redirection',
        content: 'We redirect cargo vehicles in transit to alternative ports or roads if major delays occur.'
      },
      {
        title: 'Redundant Carrier Networks',
        content: 'We maintain contracts with multiple shipping and trucking lines, securing cargo capacity when primary carriers are full.'
      },
      {
        title: 'Disaster Recovery Logistics',
        content: 'We set up emergency logistics teams to handle urgent parts transport and humanitarian deliveries.'
      }
    ]
  },
  {
    fileName: 'TechnologyAndManufacturing.jsx',
    className: 'tam-page',
    prefix: 'tam',
    color: '#f2a900',
    subtitleTop: 'SECTORS',
    heroImage: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=800&auto=format&fit=crop',
    title: 'INDUSTRIAL LOGISTICS',
    tagline: 'Just-In-Time delivery, raw materials tracking, and manufacturing staging.',
    intro: 'Supplying manufacturing lines with precise raw material delivery.',
    highlight: 'We manage industrial parts supply, coordinating truck arrivals to match manufacturing shifts.',
    paragraphs: [
      'Manufacturing relies on precise supplies. We manage warehouse inventories to coordinate JIT deliveries, keeping factories supplied without stocking excess parts.',
      'We handle delicate electronic components, using static-safe packaging and climate-controlled transport.',
      'By organizing parts and packaging, we stage manufacturing supplies to make assembly lines run efficiently.'
    ],
    accordions: [
      {
        title: 'Just-In-Time Logistics',
        content: 'We deliver raw materials to factories exactly when needed, reducing warehouse space costs.'
      },
      {
        title: 'Delicate Electronics Transport',
        content: 'We utilize anti-static packaging and secure transport vehicles to deliver microchips and electronics.'
      },
      {
        title: 'Fulfillment & Staging',
        content: 'We pre-assemble and package components in our hubs, delivering ready-to-use kits directly to assembly lines.'
      }
    ]
  },
  {
    fileName: 'GroupBoard.jsx',
    className: 'gb-page',
    prefix: 'gb',
    color: '#e60050',
    subtitleTop: 'LEADERSHIP',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop',
    title: 'GROUP BOARD',
    tagline: 'Guiding the long-term direction of our global logistics business.',
    intro: 'Directing global corporate governance and transport investment strategies.',
    highlight: 'Our board members steer our company growth, investing in electric transport and WMS technology.',
    paragraphs: [
      'Strategic decisions keep our transport networks growing. Our Group Board guides investments in green shipping tech, automated warehouse sites, and global freight lanes.',
      'We enforce corporate governance standards to make our global trade routes compliant with international laws.',
      'By managing financial risks, we maintain corporate stability and support long-term partnerships with shippers.'
    ],
    accordions: [
      {
        title: 'Green Capital Investments',
        content: 'We direct funding into low-emission cargo ships, electric trucks, and solar energy systems for warehouses.'
      },
      {
        title: 'Customs & Compliance Safety',
        content: 'We monitor trade laws and border guidelines to verify all global shipping lanes comply with regulations.'
      },
      {
        title: 'Long-Term Corporate Growth',
        content: 'We guide financial allocations to expand logistics hubs and acquire new transport assets.'
      }
    ]
  },
  {
    fileName: 'GroupExecutiveCommittee.jsx',
    className: 'gec-page',
    prefix: 'gec',
    color: '#e60050',
    subtitleTop: 'LEADERSHIP',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop',
    title: 'GROUP EXECUTIVE COMMITTEE',
    tagline: 'Managing our daily transport runs, shipping routes, and warehouse hubs.',
    intro: 'Directing daily operational standards across all cargo hubs.',
    highlight: 'Our executive team coordinates daily trucking runs, port terminal operations, and WMS software.',
    paragraphs: [
      'Operations require daily steering. Our executive committee coordinates cargo divisions, regional offices, and warehouse hubs to maintain high delivery speeds.',
      'We deploy enterprise WMS and routing systems to keep parcel hubs operating efficiently and reduce errors.',
      'By managing carrier networks, we maintain cargo capacity and deliver reliable shipping services to clients.'
    ],
    accordions: [
      {
        title: 'Operational Speed & Accuracy',
        content: 'We review hub processing and sorting times daily to locate bottlenecks and optimize deliveries.'
      },
      {
        title: 'WMS & Logistics Software',
        content: 'We manage the deployment of digital systems that track container shipping and optimize driver routes.'
      },
      {
        title: 'Team & Safety Development',
        content: 'We direct hiring and training programs to build safe teams of drivers, coordinators, and operators.'
      }
    ]
  },
  {
    fileName: 'OurValuesAndBehaviours.jsx',
    className: 'ovb-page',
    prefix: 'ovb',
    color: '#00a651',
    subtitleTop: 'WHAT WE CARE ABOUT',
    heroImage: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop',
    title: 'OUR VALUES AND BEHAVIOURS',
    tagline: 'Prioritizing delivery safety, speed, and reliability in every route.',
    intro: 'Guiding every transport run, cargo packing, and carrier contract with clear values.',
    highlight: 'We prioritize cargo safety, delivery speed, and customer-first support throughout our network.',
    paragraphs: [
      'Values keep our logistics networks reliable. We commit to transporting cargo safely, arriving on time, and resolving delivery issues quickly.',
      'We implement safety programs to train vehicle drivers in defensive road practices and keep sorting yards safe.',
      'By using transparent tracking, we keep shippers updated on container locations and build trusted shipping connections.'
    ],
    accordions: [
      {
        title: 'Safe Operations First',
        content: 'We require safe vehicle driving, secure cargo packing, and safe forklift operation across all sorting hubs.'
      },
      {
        title: 'Reliable Shipping Schedules',
        content: 'We track delivery timelines closely, aiming for high on-time delivery rates for every parcel.'
      },
      {
        title: 'Transparent Shipment Tracking',
        content: 'We provide clear cargo locations and status updates to keep customers informed.'
      }
    ]
  },
  {
    fileName: 'Sustainability.jsx',
    className: 'sus-page',
    prefix: 'sus',
    color: '#00a651',
    subtitleTop: 'WHAT WE CARE ABOUT',
    heroImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=800&auto=format&fit=crop',
    title: 'SUSTAINABILITY',
    tagline: 'Reducing emissions through electric truck fleets, solar warehouses, and eco-routing.',
    intro: 'Lowering the carbon footprint of transport networks to protect the environment.',
    highlight: 'We invest in low-emission logistics, striving to achieve net-zero carbon transport.',
    paragraphs: [
      'Logistics operations emit carbon. We acknowledge our role in transport emissions, setting goals to reduce fuel use and transition to clean energy.',
      'We route delivery vehicles efficiently to save fuel, using electric delivery vans in city centers.',
      'By installing solar panels on warehouse roofs and recycling packaging, we lower environmental impacts at our hubs.'
    ],
    accordions: [
      {
        title: 'Low-Emission Logistics',
        content: 'We use electric transport vehicles and optimize truck routes to reduce greenhouse gas emissions.'
      },
      {
        title: 'Green Logistics Hubs',
        content: 'We construct distribution centers utilizing solar power and LED lighting, lowering energy draws.'
      },
      {
        title: 'Recyclable Shipping Materials',
        content: 'We prioritize reusable shipping pallets and recyclable packaging to minimize warehouse waste.'
      }
    ]
  },
  {
    fileName: 'EqualityDiversityAndInclusion.jsx',
    className: 'edi-page',
    prefix: 'edi',
    color: '#00a651',
    subtitleTop: 'WHAT WE CARE ABOUT',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop',
    title: 'EQUALITY, DIVERSITY AND INCLUSION',
    tagline: 'Supporting fair opportunities from warehouse nodes to corporate offices.',
    intro: 'Building diverse team environments across all logistics operations.',
    highlight: 'We foster an inclusive workforce, offering training programs to help everyone advance in logistics.',
    paragraphs: [
      'A diverse team makes our transport networks stronger. We recruit logistics staff from all backgrounds, providing equal opportunities for career growth.',
      'We maintain fair scheduling policies and design safe, supportive warehouse layouts for our operators.',
      'By encouraging diverse viewpoints, we build a creative workplace that solves shipping challenges effectively.'
    ],
    accordions: [
      {
        title: 'Diverse Hiring Pipelines',
        content: 'We partner with local networks to recruit transport planners, drivers, and software engineers from all backgrounds.'
      },
      {
        title: 'Supportive Workplaces',
        content: 'We design warehouses with clean facilities and safety tools that support all team members.'
      },
      {
        title: 'Career Development Pathways',
        content: 'We offer equal access to training programs, helping team members move into leadership roles.'
      }
    ]
  },
  {
    fileName: 'HealthSafetyAndWellbeing.jsx',
    className: 'hsw-page',
    prefix: 'hsw',
    color: '#00a651',
    subtitleTop: 'WHAT WE CARE ABOUT',
    heroImage: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?q=80&w=800&auto=format&fit=crop',
    title: 'HEALTH, SAFETY AND WELLBEING',
    tagline: 'Warehouse safety guidelines, driver health tracking, and wellness support.',
    intro: 'Protecting the health of cargo operators and truck drivers across all routes.',
    highlight: 'We enforce safety standards, striving for zero accidents in warehouses and on roads.',
    paragraphs: [
      'Moving heavy goods carries safety risks. We establish clear warehouse safety lanes, forklift limits, and safety tools.',
      'We manage driver schedules to prevent road fatigue, providing ergonomic vehicle cabins to protect health.',
      'By offering health checkups and wellness programs, we support the physical and mental health of our teams.'
    ],
    accordions: [
      {
        title: 'Warehouse Safety Rules',
        content: 'We paint clear walking lanes, limit forklift speeds, and enforce protective gear rules in all sorting yards.'
      },
      {
        title: 'Road Fatigue Prevention',
        content: 'We monitor driver hours, ensuring regular breaks and safe sleep schedules to prevent road fatigue.'
      },
      {
        title: 'Team Wellness Programs',
        content: 'We offer health resources and counseling services to support our drivers and warehouse workers.'
      }
    ]
  },
  {
    fileName: 'SocialValue.jsx',
    className: 'sv-page',
    prefix: 'sv',
    color: '#00a651',
    subtitleTop: 'WHAT WE CARE ABOUT',
    heroImage: 'https://images.unsplash.com/photo-1524522173746-f628baad3644?q=80&w=800&auto=format&fit=crop',
    title: 'SOCIAL VALUE',
    tagline: 'Supporting communities by offering local jobs and logistics training.',
    intro: 'Creating local social benefits near our main shipping terminals and depots.',
    highlight: 'We invest in local communities, providing logistics apprenticeships and school programs.',
    paragraphs: [
      'Distribution hubs are key parts of local economies. We recruit teams locally to staff our warehouses, terminals, and transport depots.',
      'We offer free logistics and trucking training courses, helping local residents earn professional licenses.',
      'By working with local transport suppliers, we support small business growth and build stronger community connections.'
    ],
    accordions: [
      {
        title: 'Local Hiring Programs',
        content: 'We focus on recruiting local staff to run our sorting terminals, providing stable job opportunities.'
      },
      {
        title: 'Logistics Career Training',
        content: 'We fund apprenticeships that help local residents qualify for driver licenses and WMS certificates.'
      },
      {
        title: 'Local Supplier Partnerships',
        content: 'We contract local trucking owners and suppliers, investing transport funds back into regional economies.'
      }
    ]
  },
  {
    fileName: 'RESISFoundation.jsx',
    className: 'rf-page',
    prefix: 'rf',
    color: '#00a651',
    subtitleTop: 'WHAT WE CARE ABOUT',
    heroImage: 'https://images.unsplash.com/photo-1579710039814-2fa3972635cc?q=80&w=800&auto=format&fit=crop',
    title: 'RESIS FOUNDATION',
    tagline: 'Providing free shipping for aid, funding disaster relief, and green logistics research.',
    intro: 'Using our global transport networks to deliver humanitarian aid during crises.',
    highlight: 'We coordinate relief shipping, moving food, water, and medicines directly to disaster zones.',
    paragraphs: [
      'Emergency events require urgent supply chains. Our foundation organizes cargo containers and trucks to transport aid materials for relief charities.',
      'We fund research into clean bio-fuels and automated recycling tools to make global trade cleaner.',
      'By partnering with non-profit groups, we offer free shipping services to deliver supplies to communities in need.'
    ],
    accordions: [
      {
        title: 'Humanitarian Cargo Runs',
        content: 'We transport aid materials, including shelters, water filters, and food, directly to disaster zones.'
      },
      {
        title: 'Green Transport Research',
        content: 'We fund university projects developing clean engine fuels and recycling methods for shipping containers.'
      },
      {
        title: 'Charity Shipping Support',
        content: 'We provide free cargo space to small non-profits, helping them distribute donations globally.'
      }
    ]
  },
  {
    fileName: 'Perspectives.jsx',
    className: 'per-page',
    prefix: 'per',
    color: '#662483',
    subtitleTop: 'WHAT WE THINK',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop',
    title: 'PERSPECTIVES',
    tagline: 'Expert opinions on global shipping lanes, fleet changes, and automated hubs.',
    intro: 'Analyzing trends in international trade and logistics engineering.',
    highlight: 'Our experts share analysis on warehouse robotics, green shipping fuels, and nearshoring trends.',
    paragraphs: [
      'Logistics routes are changing quickly. We share articles detailing how warehouse automation and robotics speed up parcel processing.',
      'Our team evaluates low-emission shipping options, reviewing hydrogen engines and electric cargo vehicles.',
      'By analyzing trade patterns, we help shippers adjust logistics networks to nearshoring and regional demand changes.'
    ],
    accordions: [
      {
        title: 'Fulfillment Automation',
        content: 'We review how mobile robots and automated racks speed up packing times and reduce warehouse costs.'
      },
      {
        title: 'Hydrogen & Electric Fleets',
        content: 'We evaluate the costs and infrastructure needed to transition long-haul trucks to clean fuel engines.'
      },
      {
        title: 'Nearshoring Cargo Paths',
        content: 'We analyze the shift from long-range shipping to regional hubs, helping shippers redesign networks.'
      }
    ]
  },
  {
    fileName: 'Reports.jsx',
    className: 'rep-page',
    prefix: 'rep',
    color: '#662483',
    subtitleTop: 'WHAT WE THINK',
    heroImage: 'https://images.unsplash.com/photo-1524522173746-f628baad3644?q=80&w=800&auto=format&fit=crop',
    title: 'REPORTS',
    tagline: 'Detailed analyses of global trade corridors, freight rates, and port delays.',
    intro: 'Publishing transport reports to help shippers navigate international logistics.',
    highlight: 'We analyze global shipping volumes, tracking freight index rates and terminal times.',
    paragraphs: [
      'Informed planning requires cargo data. We publish reports tracking ocean freight container pricing and air freight cargo capacity.',
      'Our reports detail terminal delay times at major ports, helping logistics planners bypass congested routes.',
      'By forecasting cold chain transport availability, we support pharmaceutical and food distribution networks.'
    ],
    accordions: [
      {
        title: 'Ocean Container Rates Index',
        content: 'We publish pricing indexes across major sea lanes, helping shippers plan transport budgets.'
      },
      {
        title: 'Port Processing Report',
        content: 'We track wait times at major shipping terminals, identifying cargo bottle-necks.'
      },
      {
        title: 'Cold Storage Capacity Outlook',
        content: 'We forecast available cold chain warehouse space, supporting medical shipment plans.'
      }
    ]
  },
  {
    fileName: 'CaseStudies.jsx',
    className: 'cs-page',
    prefix: 'cs',
    color: '#662483',
    subtitleTop: 'WHAT WE THINK',
    heroImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop',
    title: 'CASE STUDIES',
    tagline: 'Real-world examples of our complex shipping runs and terminal integrations.',
    intro: 'Detailing how we solve difficult logistics problems under tight deadlines.',
    highlight: 'Explore how we delivered cold chain medicines, built sorting terminals, and moved heavy equipment.',
    paragraphs: [
      'Complex shipping runs show our capability. We share case studies explaining how our teams set up massive distribution centers.',
      'We detail how we managed cold chain systems to deliver medical vaccines globally during urgent distribution runs.',
      'By explaining our out-of-gauge shipping methods, we show how we move heavy wind turbine equipment to remote sites.'
    ],
    accordions: [
      {
        title: 'Vaccine Cold Chain Rollout',
        content: 'We transported millions of deep-freeze vaccine doses across continents, keeping temperatures below -70°C.'
      },
      {
        title: 'Automated Hub Integration',
        content: 'We helped an online retailer launch a 1,000,000 square foot warehouse utilizing high-speed sorting robots.'
      },
      {
        title: 'Wind Turbine Cargo Transit',
        content: 'We coordinated ships and multi-axle trailers to transport 80-meter turbine blades to a mountain project.'
      }
    ]
  },
  {
    fileName: 'Corporate.jsx',
    className: 'corp-page',
    prefix: 'corp',
    color: '#f2a900',
    subtitleTop: 'CORPORATE',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop',
    title: 'CORPORATE',
    tagline: 'Information on our corporate structure, logistics goals, and governance.',
    intro: 'Providing reliable, independent cargo transport services globally.',
    highlight: 'As an independent privately-owned logistics company, we focus on building sustainable long-term trade paths.',
    paragraphs: [
      'Corporate stability supports reliable transport. Being privately owned lets us invest in electric trucking fleets and warehouse systems without short-term market pressure.',
      'We follow international trade and customs guidelines, ensuring all shipping routes meet legal standards.',
      'By managing transport networks transparently, we build long-term shipping partnerships with commercial brands.'
    ],
    accordions: [
      {
        title: 'Trade Lane Compliance',
        content: 'We review border rules and cargo laws to ensure all international shipping runs are fully compliant.'
      },
      {
        title: 'Investment in Logistics Assets',
        content: 'We redirect corporate profits into buying electric delivery vans and upgrading warehouse technology.'
      },
      {
        title: 'Carrier Network Standards',
        content: 'We select carrier partners based on driver safety records, vehicle age, and fuel efficiency.'
      }
    ]
  },
  {
    fileName: 'Careers.jsx',
    className: 'car-page',
    prefix: 'car',
    color: '#bd0f75',
    subtitleTop: 'CAREERS',
    heroImage: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?q=80&w=800&auto=format&fit=crop',
    title: 'CAREERS',
    tagline: 'Build your career in logistics, supply chain management, and transport planning.',
    intro: 'Find your career pathway in global shipping and sorting hubs.',
    highlight: 'We are seeking team members who share our dedication to safe, reliable logistics.',
    paragraphs: [
      'Logistics jobs offer opportunities to connect the world. Whether you are a truck driver, cargo analyst, warehouse supervisor, or systems engineer, your work keeps supply chains moving.',
      'We offer apprentice and training programs to help new workers qualify for driving licenses and WMS certificates.',
      'By prioritizing safety and wellness, we maintain a supportive workplace where everyone can build a career.'
    ],
    accordions: [
      {
        title: 'Apprenticeship Programs',
        content: 'Start in transport operations, learning WMS databases, dock scheduling, and terminal management.'
      },
      {
        title: 'Experienced Operations Roles',
        content: 'Advance your career as a dispatch coordinator, route manager, or supply chain systems engineer.'
      },
      {
        title: 'Work Culture & Safety',
        content: 'Join teams that focus on road safety, fair shifts, and supportive logistics environments.'
      }
    ]
  },
  {
    fileName: 'News.jsx',
    className: 'news-page',
    prefix: 'news',
    color: '#005eb8',
    subtitleTop: 'NEWS',
    heroImage: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop',
    title: 'NEWS',
    tagline: 'Company announcements regarding route expansion, fleet upgrades, and partnerships.',
    intro: 'Stay updated on progress across our global logistics network.',
    highlight: 'Discover how we expand transport lanes, electrify trucking fleets, and launch new hubs.',
    paragraphs: [
      'Our newsroom provides updates on our shipping runs and hub developments across the globe.',
      'We share news regarding our new warehouse openings, cargo volume records, and green energy investments.',
      'For journalists and media partners, we provide direct contacts to our communication team for press comments.'
    ],
    accordions: [
      {
        title: 'Latest Press Releases',
        content: 'Read official statements about cargo terminal contracts, route updates, and executive appointments.'
      },
      {
        title: 'Media Coverage Highlights',
        content: 'Explore articles from shipping and supply chain magazines highlighting our sorting hub technology.'
      },
      {
        title: 'Media Relations Team',
        content: 'Contact our corporate communications office for media interviews, statistics, and image assets.'
      }
    ]
  }
];

// Helper to write Accordion page content
function generateAccordionPage(page) {
  return `import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Plus, Minus } from 'lucide-react';
import './${page.fileName.replace('.jsx', '.css')}';

const ${page.fileName.replace('.jsx', '')} = () => {
    const [openAccordion, setOpenAccordion] = useState(0);

    const toggleAccordion = (index) => {
        if (openAccordion === index) {
            setOpenAccordion(-1);
        } else {
            setOpenAccordion(index);
        }
    };

    const accordionData = [
${page.accordions.map(a => `        {
            title: "${a.title}",
            content: <p>${a.content}</p>
        }`).join(',\n')}
    ];

    return (
        <>
            <Header />
            <main className="${page.className}">
                <div className="${page.prefix}-hero-container">
                    <div className="${page.prefix}-subtitle-top">${page.subtitleTop}</div>
                    <div className="${page.prefix}-hero">
                        <img src="${page.heroImage}" alt="${page.title}" className="${page.prefix}-bg-image" />
                        <div className="${page.prefix}-hero-overlay">
                            <h1>${page.title}</h1>
                            <p>${page.tagline}</p>
                        </div>
                    </div>
                </div>

                <div className="${page.prefix}-content">
                    <p className="intro-text">
                        ${page.intro}
                    </p>

                    <h2 className="${page.prefix}-highlight-text">
                        ${page.highlight}
                    </h2>

${page.paragraphs.map(p => `                    <p>
                        ${p}
                    </p>`).join('\n\n')}
                </div>

                <div className="${page.prefix}-accordion-section">
                    <div className="${page.prefix}-accordion-container">
                        {accordionData.map((item, index) => (
                            <div className="${page.prefix}-accordion-item" key={index}>
                                <button className="${page.prefix}-accordion-header" onClick={() => toggleAccordion(index)}>
                                    <h3 style={{ color: openAccordion === index ? '${page.color}' : '#ffffff' }}>{item.title}</h3>
                                    <div className="${page.prefix}-accordion-icon">
                                        {openAccordion === index ? <Minus size={18} /> : <Plus size={18} />}
                                    </div>
                                </button>
                                <div className={\`${page.prefix}-accordion-content \${openAccordion === index ? 'open' : ''}\`}>
                                    <div className="${page.prefix}-accordion-content-inner">
                                        {item.content}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default ${page.fileName.replace('.jsx', '')};
`;
}

// 1. Rewrite the 27 Accordion pages
pagesData.forEach(page => {
  const targetPath = path.join(__dirname, 'src', 'pages', page.fileName);
  const fileContent = generateAccordionPage(page);
  fs.writeFileSync(targetPath, fileContent, 'utf8');
  console.log(`Updated ${page.fileName}`);
});

// 2. Rewrite Advisory.jsx (List Page)
const advisoryPath = path.join(__dirname, 'src', 'pages', 'Advisory.jsx');
const advisoryContent = `import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Advisory.css';

const Advisory = () => {
    return (
        <>
            <Header />
            <main className="advisory-page">
                <div className="advisory-hero-container">
                    <div className="advisory-subtitle-top">LOGISTICS SERVICES</div>
                    <div className="advisory-hero">
                        <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop" alt="Supply Chain Advisory" className="advisory-bg-image" />
                        <div className="advisory-hero-overlay">
                            <h1>SUPPLY CHAIN ADVISORY</h1>
                            <p>Strategic network engineering and routing design.</p>
                        </div>
                    </div>
                </div>

                <div className="advisory-content">
                    <p className="intro-text">
                        Strategic advice to optimize footprints, build resilience, and control logistics spending.
                    </p>

                    <p>
                        Our logistics consulting team evaluates transportation paths, warehouse layouts, and distribution structures early to make the biggest impact on supply chain efficiency.
                    </p>

                    <p>
                        We use data analysis to help shippers choose cargo routes, balance inventory locations, and set up customs compliance frameworks. This ensures deliveries stay on time and budget limits are met.
                    </p>

                    <div className="advisory-services-list">
                        <p>Our advisory services span six critical supply chain dimensions:</p>
                        <ul>
                            <li>Network strategy and footprint optimization</li>
                            <li>Strategic distribution partnerships</li>
                            <li>Tariff and customs compliance advisory</li>
                            <li>Warehouse layout and productivity auditing</li>
                            <li>Asset utilization and fleet management</li>
                            <li>Logistics digital transformation & WMS integrations</li>
                        </ul>
                    </div>

                    <p>
                        Whether shipping locally or globally, our clients receive cargo tracking advice and carrier options tailored to their budgets. We identify logistics risks early to help businesses make transport choices with confidence.
                    </p>

                    <p className="closing-text">
                        Optimizing trade corridors, building trusted carrier partnerships, and securing sustainable operations. <strong>Strategic logistics insight, delivered.</strong>
                    </p>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Advisory;
`;
fs.writeFileSync(advisoryPath, advisoryContent, 'utf8');
console.log('Updated Advisory.jsx');

// 3. Rewrite ContactUs.jsx (Form Page)
const contactPath = path.join(__dirname, 'src', 'pages', 'ContactUs.jsx');
const contactContent = `import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './ContactUs.css';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        enquiryType: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Logistics enquiry submitted:', formData);
        alert('Thank you for contacting RESIS Logistics. Our shipping team will review your details and respond shortly.');
        setFormData({
            firstName: '',
            lastName: '',
            email: '',
            company: '',
            enquiryType: '',
            message: ''
        });
    };

    return (
        <>
            <Header />
            <main className="contact-page">
                <div className="contact-hero-container">
                    <div className="contact-subtitle-top">CONTACT US</div>
                    <div className="contact-hero">
                        <img src="https://images.unsplash.com/photo-1524522173746-f628baad3644?q=80&w=800&auto=format&fit=crop" alt="Contact RESIS Logistics" className="contact-bg-image" />
                        <div className="contact-hero-overlay">
                            <h1>CONTACT US</h1>
                            <p>Get in touch with our global shipping and logistics teams.</p>
                        </div>
                    </div>
                </div>

                <div className="contact-content">
                    <p className="intro-text">
                        Connect with our shipping planners and freight support.
                    </p>

                    <h2 className="contact-highlight-text">
                        Whether you need a freight quote, WMS integration support, or careers information, our operations teams are here to help.
                    </h2>

                    <p>
                        With hubs located across Europe, the Americas, and Asia Pacific, our cargo network is positioned to coordinate transport requests quickly.
                    </p>
                </div>

                <section className="contact-form-section">
                    <h3>Send our cargo team a message</h3>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="firstName" className="form-label">First name *</label>
                                <input
                                    type="text"
                                    id="firstName"
                                    name="firstName"
                                    className="form-input"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="lastName" className="form-label">Last name *</label>
                                <input
                                    type="text"
                                    id="lastName"
                                    name="lastName"
                                    className="form-input"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="email" className="form-label">Email address *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="form-input"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="company" className="form-label">Company / Shippers name</label>
                                <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    className="form-input"
                                    value={formData.company}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="enquiryType" className="form-label">Nature of logistics enquiry *</label>
                            <select
                                id="enquiryType"
                                name="enquiryType"
                                className="form-select"
                                value={formData.enquiryType}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>Please select...</option>
                                <option value="freight-quote">Request a Freight Quote</option>
                                <option value="warehouse-solutions">Warehouse & Fulfillment Solutions</option>
                                <option value="careers">Careers & Driver Training</option>
                                <option value="general">General Cargo Enquiry</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message" className="form-label">Details of your shipment *</label>
                            <textarea
                                id="message"
                                name="message"
                                className="form-textarea"
                                placeholder="Please include cargo weight, size, origin, and destination if requesting a quote."
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className="form-submit-btn">Submit Cargo Request</button>
                    </form>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default ContactUs;
`;
fs.writeFileSync(contactPath, contactContent, 'utf8');
console.log('Updated ContactUs.jsx');

console.log('All sub-pages successfully converted to logistics theme!');
