// ============================================
// EDUCONNECT - Campus Data
// Shri Vishnu Educational Society
// ============================================

const CAMPUS_DATA = {
  society: {
    name: "Shri Vishnu Educational Society",
    shortName: "SVES",
    founded: 1977,
    location: "Bhimavaram, Andhra Pradesh, India",
    motto: "Knowledge is Power",
    description: "Shri Vishnu Educational Society is a premier educational group in Andhra Pradesh, India, running multiple institutions offering diverse programs in engineering, pharmacy, dentistry, polytechnic studies, and K-12 education. Established with a vision to provide quality education accessible to all, SVES has grown into one of the most respected educational societies in the region.",
    stats: {
      students: "15,000+",
      faculty: "1,200+",
      colleges: 7,
      yearsOfExcellence: 48,
      placementRate: "92%",
      acres: "200+"
    }
  },

  colleges: [
    {
      id: "bvraju",
      name: "B.V. Raju College",
      shortName: "BVRC",
      type: "Degree College",
      icon: "🎓",
      color: "#6c63ff",
      established: 1980,
      description: "B.V. Raju College is a prestigious degree college offering undergraduate and postgraduate programs in arts, sciences, and commerce. Known for its academic rigor and holistic student development.",
      image: "bvraju",
      branches: [
        { name: "Bachelor of Science (B.Sc.)", specializations: ["Mathematics", "Physics", "Chemistry", "Computer Science", "Biotechnology", "Microbiology"] },
        { name: "Bachelor of Commerce (B.Com.)", specializations: ["General", "Computer Applications", "Honors"] },
        { name: "Bachelor of Arts (B.A.)", specializations: ["English", "Economics", "Political Science", "History"] },
        { name: "Master of Science (M.Sc.)", specializations: ["Mathematics", "Organic Chemistry", "Computer Science"] },
        { name: "Master of Commerce (M.Com.)", specializations: ["General", "Finance"] }
      ],
      achievements: [
        { icon: "🏆", title: "NAAC A+ Accredited", desc: "Recognized for excellence in academics and infrastructure" },
        { icon: "📊", title: "University Toppers", desc: "Consistently producing university rank holders across all departments" },
        { icon: "🔬", title: "Research Excellence", desc: "Over 200 research papers published in national and international journals" },
        { icon: "🌍", title: "MoU with International Universities", desc: "Partnerships with 5+ international institutions for student exchange" }
      ],
      highlights: [
        "State-of-the-art laboratories for all science departments",
        "Fully digitized library with 50,000+ books and e-resources",
        "Regular industry guest lectures and career guidance programs",
        "Active NSS and NCC units engaging students in social service",
        "Annual cultural fest 'Yuva Tarang' attracting 3000+ participants"
      ]
    },
    {
      id: "pharmacy",
      name: "Sri Vishnu College of Pharmacy",
      shortName: "SVCP",
      type: "Pharmacy College",
      icon: "💊",
      color: "#00d4aa",
      established: 1998,
      description: "Sri Vishnu College of Pharmacy provides world-class pharmaceutical education with state-of-the-art labs, experienced faculty, and strong industry connections. The college has a track record of producing skilled pharmacists and researchers.",
      image: "pharmacy",
      branches: [
        { name: "Bachelor of Pharmacy (B.Pharm)", specializations: ["Pharmaceutics", "Pharmacology", "Pharmacognosy", "Pharmaceutical Analysis"] },
        { name: "Doctor of Pharmacy (Pharm.D)", specializations: ["Clinical Pharmacy", "Hospital Pharmacy"] },
        { name: "Master of Pharmacy (M.Pharm)", specializations: ["Pharmaceutics", "Pharmacology", "Pharmaceutical Analysis", "Quality Assurance"] }
      ],
      achievements: [
        { icon: "📋", title: "PCI Approved", desc: "Approved by Pharmacy Council of India with top ratings" },
        { icon: "🧪", title: "AICTE Recognized Labs", desc: "Advanced pharmaceutical labs with cutting-edge equipment" },
        { icon: "📰", title: "350+ Research Publications", desc: "Extensive research contributions to pharmaceutical sciences" },
        { icon: "🏅", title: "Best Pharmacy College Award", desc: "Recognized by AP State Government for excellence" }
      ],
      highlights: [
        "Collaboration with 20+ pharmaceutical companies for internships",
        "Advanced drug formulation and analysis laboratories",
        "Herbal garden with 100+ medicinal plant species",
        "Student-run pharma magazine 'RxVision'",
        "Regular pharma industry visits and workshops"
      ]
    },
    {
      id: "polytechnic",
      name: "Smt. B. Seetha Polytechnic",
      shortName: "SBSP",
      type: "Polytechnic",
      icon: "⚙️",
      color: "#f5a623",
      established: 1985,
      description: "Smt. B. Seetha Polytechnic is a diploma-level institution offering technical education with practical hands-on training. Known for producing skilled technicians who are industry-ready from day one.",
      image: "polytechnic",
      branches: [
        { name: "Diploma in Engineering", specializations: ["Mechanical Engineering", "Electrical & Electronics", "Civil Engineering", "Electronics & Communication", "Computer Engineering", "Mining Engineering"] },
        { name: "Diploma in Technology", specializations: ["Chemical Engineering", "Automobile Engineering"] }
      ],
      achievements: [
        { icon: "🔧", title: "AICTE Approved", desc: "All programs recognized by All India Council for Technical Education" },
        { icon: "🏭", title: "Industry Partnerships", desc: "Active MoUs with 30+ local and national industries" },
        { icon: "🎯", title: "95% Employability", desc: "Graduates placed or pursuing higher education within 6 months" },
        { icon: "🏗️", title: "Skill India Partner", desc: "Official partner in Government of India's Skill India initiative" }
      ],
      highlights: [
        "Well-equipped workshops for all engineering disciplines",
        "Dedicated placement cell with 90%+ placement record",
        "AICTE-sponsored modernization of laboratories",
        "Student innovation center for hands-on project work",
        "Bridge courses for lateral entry into engineering programs"
      ]
    },
    {
      id: "svecw",
      name: "Shri Vishnu Engineering College for Women",
      shortName: "SVECW",
      type: "Engineering College",
      icon: "👩‍💻",
      color: "#ff4da6",
      established: 2001,
      description: "Shri Vishnu Engineering College for Women is a pioneering institution dedicated to empowering women through technology education. One of the few exclusive women's engineering colleges in India, it offers cutting-edge programs with outstanding placement records.",
      image: "svecw",
      branches: [
        { name: "B.Tech", specializations: ["Computer Science & Engineering", "Information Technology", "Electronics & Communication", "Electrical & Electronics", "Civil Engineering", "AI & Machine Learning", "Data Science"] },
        { name: "M.Tech", specializations: ["Computer Science", "VLSI Design", "Structural Engineering"] }
      ],
      achievements: [
        { icon: "🏆", title: "NBA Accredited", desc: "Multiple programs accredited by National Board of Accreditation" },
        { icon: "💡", title: "Innovation Hub", desc: "Recognized as an Innovation Hub by AICTE with funded projects" },
        { icon: "🌟", title: "Top Women's Engineering College", desc: "Ranked among top 10 women's engineering colleges in India" },
        { icon: "🚀", title: "200+ Startups Incubated", desc: "Student-led startups through the campus incubation center" }
      ],
      highlights: [
        "Dedicated Women Entrepreneurship Cell and startup incubator",
        "State-of-the-art AI & Robotics Lab",
        "Annual hackathon 'SheCodes' with 2000+ participants nationally",
        "Safe and secure campus with modern hostels",
        "Strong alumni network with professionals at FAANG companies"
      ]
    },
    {
      id: "vit",
      name: "Vishnu Institute of Technology",
      shortName: "VIT",
      type: "Engineering Institute",
      icon: "🏛️",
      color: "#00c9db",
      established: 2008,
      description: "Vishnu Institute of Technology is a premier engineering institution offering cutting-edge undergraduate and postgraduate programs. With a focus on innovation, research, and industry-ready skills, VIT has rapidly emerged as one of the top engineering colleges in Andhra Pradesh.",
      image: "vit",
      branches: [
        { name: "B.Tech", specializations: ["Computer Science & Engineering", "Information Technology", "Electronics & Communication", "Electrical & Electronics", "Mechanical Engineering", "Civil Engineering", "AI & Data Science", "Cyber Security", "IoT"] },
        { name: "M.Tech", specializations: ["Computer Science", "Power Electronics", "Structural Engineering", "Machine Design"] },
        { name: "MBA", specializations: ["Finance", "Marketing", "HR", "Business Analytics"] }
      ],
      achievements: [
        { icon: "🏆", title: "NAAC A+ Grade", desc: "Highest accreditation grade from National Assessment Council" },
        { icon: "🎯", title: "NIRF Ranked", desc: "Consistently ranked in top 200 engineering colleges by NIRF" },
        { icon: "💼", title: "97% Placement Rate", desc: "Outstanding placement record with top MNCs recruiting annually" },
        { icon: "🔬", title: "₹5 Cr+ Research Grants", desc: "Major funded research projects from DST, AICTE, and UGC" }
      ],
      highlights: [
        "Smart classrooms with IoT-enabled learning systems",
        "Dedicated Centers of Excellence in AI, IoT, and Blockchain",
        "Annual tech fest 'Vishnu Tech Summit' with 5000+ footfall",
        "International research collaborations with 10+ universities",
        "Fully equipped sports complex and indoor stadium"
      ]
    },
    {
      id: "school",
      name: "Vishnu School",
      shortName: "VS",
      type: "K-12 School",
      icon: "📚",
      color: "#ff6b6b",
      established: 1990,
      description: "Vishnu School provides comprehensive K-12 education following CBSE curriculum with a strong emphasis on holistic development, extracurricular activities, and value-based education. The school nurtures young minds to become future leaders.",
      image: "school",
      branches: [
        { name: "Pre-Primary", specializations: ["Nursery", "LKG", "UKG"] },
        { name: "Primary School", specializations: ["Classes I to V"] },
        { name: "Middle School", specializations: ["Classes VI to VIII"] },
        { name: "High School", specializations: ["Classes IX to X (SSC)"] },
        { name: "Senior Secondary", specializations: ["MPC (Maths, Physics, Chemistry)", "BiPC (Biology, Physics, Chemistry)", "CEC (Commerce, Economics, Civics)"] }
      ],
      achievements: [
        { icon: "🏅", title: "CBSE Top Performer", desc: "Multiple students scoring 99%+ in board examinations" },
        { icon: "🎨", title: "National Level Winners", desc: "Students winning national competitions in science, arts, and sports" },
        { icon: "🏫", title: "Smart School Certified", desc: "Fully digitized smart classrooms for interactive learning" },
        { icon: "🌱", title: "Green School Award", desc: "Awarded for eco-friendly campus and sustainability initiatives" }
      ],
      highlights: [
        "CBSE affiliated with 100% board exam pass rate",
        "Smart classrooms with digital learning tools in every classroom",
        "Dedicated sports training in cricket, badminton, swimming, and athletics",
        "Annual science fair and innovation expo",
        "School bus facility covering 50+ routes across the region"
      ]
    },
    {
      id: "dental",
      name: "Vishnu Dental College",
      shortName: "VDC",
      type: "Dental College",
      icon: "🦷",
      color: "#b388ff",
      established: 2003,
      description: "Vishnu Dental College is a leading dental institution offering comprehensive dental education with modern clinics, advanced equipment, and experienced faculty. The college provides excellent clinical exposure and research opportunities.",
      image: "dental",
      branches: [
        { name: "Bachelor of Dental Surgery (BDS)", specializations: ["Oral Medicine", "Conservative Dentistry", "Prosthodontics", "Orthodontics", "Oral Surgery", "Periodontics", "Pedodontics", "Community Dentistry"] },
        { name: "Master of Dental Surgery (MDS)", specializations: ["Orthodontics", "Prosthodontics", "Conservative Dentistry & Endodontics", "Oral & Maxillofacial Surgery", "Periodontics"] }
      ],
      achievements: [
        { icon: "🏥", title: "DCI Recognized", desc: "Fully recognized by Dental Council of India" },
        { icon: "🔬", title: "Advanced Clinical Facilities", desc: "200-chair dental clinic with state-of-the-art equipment" },
        { icon: "📚", title: "450+ Research Publications", desc: "Active research culture with international journal publications" },
        { icon: "🤝", title: "Free Dental Camps", desc: "Over 500 free dental camps conducted in rural communities" }
      ],
      highlights: [
        "Attached 200-chair dental hospital for clinical training",
        "Advanced digital radiography and 3D imaging facilities",
        "Regular dental camps serving 10,000+ rural patients annually",
        "Dental implant center and laser dentistry unit",
        "International dental workshops and hands-on training programs"
      ]
    }
  ],

  events: [
    {
      id: "e1",
      title: "Vishnu Tech Summit 2026",
      description: "Annual technology festival featuring hackathons, tech talks by industry leaders, robotics competitions, and startup pitch events. Open to students from all colleges across India.",
      date: "April 15-17, 2026",
      dateObj: "2026-04-15",
      college: "Vishnu Institute of Technology",
      type: "open",
      category: "Technology",
      banner: "🚀",
      highlights: ["Hackathon with ₹5L prize pool", "50+ tech companies participating", "Drone racing competition", "AI workshop by Google engineers"]
    },
    {
      id: "e2",
      title: "Yuva Tarang 2026",
      description: "Grand cultural extravaganza with music performances, dance competitions, fashion shows, literary events, and art exhibitions. A celebration of youth talent.",
      date: "March 28-30, 2026",
      dateObj: "2026-03-28",
      college: "B.V. Raju College",
      type: "open",
      category: "Cultural",
      banner: "🎭",
      highlights: ["Celebrity guest performances", "Inter-college dance competition", "Fashion walk", "Stand-up comedy night"]
    },
    {
      id: "e3",
      title: "PharmExpo 2026",
      description: "Pharmaceutical exhibition and conference showcasing latest innovations in drug development, clinical research, and pharmaceutical technology.",
      date: "May 5-6, 2026",
      dateObj: "2026-05-05",
      college: "Sri Vishnu College of Pharmacy",
      type: "open",
      category: "Academic",
      banner: "💊",
      highlights: ["Pharma industry exhibition", "Research paper presentations", "Drug formulation workshop", "Career guidance seminar"]
    },
    {
      id: "e4",
      title: "SheCodes Hackathon 2026",
      description: "India's largest women-only coding hackathon with mentorship from top tech companies, workshops on emerging technologies, and exciting prizes.",
      date: "April 25-26, 2026",
      dateObj: "2026-04-25",
      college: "Shri Vishnu Engineering College for Women",
      type: "open",
      category: "Technology",
      banner: "👩‍💻",
      highlights: ["₹3L prize pool", "Mentorship by women tech leaders", "Resume building workshop", "Networking dinner"]
    },
    {
      id: "e5",
      title: "Annual Sports Meet 2026",
      description: "Inter-college sports championship with events in cricket, volleyball, badminton, athletics, swimming, chess, and table tennis.",
      date: "February 10-14, 2026",
      dateObj: "2026-02-10",
      college: "SVES Campus-wide",
      type: "internal",
      category: "Sports",
      banner: "🏅",
      highlights: ["15+ sporting events", "Inter-college trophy", "Celebrity chief guest", "Cultural night"]
    },
    {
      id: "e6",
      title: "Dental Health Awareness Camp",
      description: "Free dental screening and awareness program for nearby communities. Expert consultations, free treatments for underprivileged, and oral hygiene workshops.",
      date: "April 7, 2026",
      dateObj: "2026-04-07",
      college: "Vishnu Dental College",
      type: "open",
      category: "Community",
      banner: "🦷",
      highlights: ["Free dental checkups", "Oral hygiene kits distribution", "Expert dentist consultations", "Kids dental education program"]
    },
    {
      id: "e7",
      title: "National Science Day Celebrations",
      description: "A day of science exhibitions, experiments, guest lectures by scientists, and interactive STEM activities for school students.",
      date: "February 28, 2026",
      dateObj: "2026-02-28",
      college: "Vishnu School",
      type: "internal",
      category: "Academic",
      banner: "🔬",
      highlights: ["Science exhibitions by students", "Guest lecture by ISRO scientist", "Robotics demo", "Science quiz competition"]
    },
    {
      id: "e8",
      title: "Industry Connect 2026",
      description: "A mega placement drive and industry interaction event with 100+ companies visiting campus for recruitment, training, and internship opportunities.",
      date: "March 15-18, 2026",
      dateObj: "2026-03-15",
      college: "SVES Campus-wide",
      type: "internal",
      category: "Placement",
      banner: "💼",
      highlights: ["100+ companies participating", "On-spot job offers", "Mock interview sessions", "Resume & LinkedIn workshops"]
    },
    {
      id: "e9",
      title: "Polytechnic Skills Expo",
      description: "Showcase of student projects, technical models, and skill demonstrations from all diploma departments. Features industry judges and career counseling.",
      date: "May 20-21, 2026",
      dateObj: "2026-05-20",
      college: "Smt. B. Seetha Polytechnic",
      type: "open",
      category: "Technology",
      banner: "⚙️",
      highlights: ["100+ student projects on display", "Industry judges and feedback", "Best project awards", "Skill certification workshops"]
    },
    {
      id: "e10",
      title: "Alumni Homecoming 2026",
      description: "Annual reunion event welcoming alumni from all SVES institutions. Features networking sessions, campus tours, and mentorship meetups with current students.",
      date: "December 20, 2026",
      dateObj: "2026-12-20",
      college: "SVES Campus-wide",
      type: "internal",
      category: "Networking",
      banner: "🎉",
      highlights: ["Distinguished alumni awards", "Career mentorship sessions", "Campus heritage walk", "Gala dinner"]
    }
  ],

  placements: [
    {
      college: "Vishnu Institute of Technology",
      collegeId: "vit",
      year: "2025-26",
      studentsPlaced: 1250,
      totalEligible: 1300,
      highestPackage: "₹45 LPA",
      averagePackage: "₹8.5 LPA",
      medianPackage: "₹6.2 LPA",
      topRecruiters: ["TCS", "Infosys", "Wipro", "Cognizant", "Amazon", "Microsoft", "Deloitte", "Accenture", "Capgemini", "HCL", "Google", "Wells Fargo", "JP Morgan"],
      achievements: [
        "97% placement rate — highest among SVES institutions",
        "12 students placed with packages above ₹20 LPA",
        "50+ dream company offers",
        "Amazon selected 15 students for SDE roles"
      ]
    },
    {
      college: "Shri Vishnu Engineering College for Women",
      collegeId: "svecw",
      year: "2025-26",
      studentsPlaced: 820,
      totalEligible: 900,
      highestPackage: "₹38 LPA",
      averagePackage: "₹7.2 LPA",
      medianPackage: "₹5.8 LPA",
      topRecruiters: ["TCS", "Infosys", "Wipro", "Accenture", "IBM", "Mindtree", "Tech Mahindra", "DXC Technology", "Hexaware", "Oracle"],
      achievements: [
        "91% placement rate with growing average packages",
        "8 students placed at product-based companies",
        "Strong representation in analytics and data science roles",
        "30+ students received pre-placement offers from internships"
      ]
    },
    {
      college: "B.V. Raju College",
      collegeId: "bvraju",
      year: "2025-26",
      studentsPlaced: 380,
      totalEligible: 450,
      highestPackage: "₹12 LPA",
      averagePackage: "₹4.5 LPA",
      medianPackage: "₹3.8 LPA",
      topRecruiters: ["TCS", "Infosys BPO", "Genpact", "Concentrix", "HDFC Bank", "ICICI Bank", "Deloitte", "EY"],
      achievements: [
        "85% placement rate across all departments",
        "20+ students placed in banking and finance sector",
        "Growing placements in IT services for B.Sc CS graduates",
        "15 students selected for higher studies abroad"
      ]
    },
    {
      college: "Sri Vishnu College of Pharmacy",
      collegeId: "pharmacy",
      year: "2025-26",
      studentsPlaced: 180,
      totalEligible: 200,
      highestPackage: "₹15 LPA",
      averagePackage: "₹5.5 LPA",
      medianPackage: "₹4.2 LPA",
      topRecruiters: ["Dr. Reddy's", "Aurobindo Pharma", "Hetero", "Divis Labs", "Sun Pharma", "Cipla", "Natco Pharma", "Laurus Labs"],
      achievements: [
        "90% placement rate in pharmaceutical industry",
        "Strong recruitment by top 10 Indian pharma companies",
        "25 students selected for clinical research roles",
        "Industry-sponsored research projects leading to placements"
      ]
    },
    {
      college: "Smt. B. Seetha Polytechnic",
      collegeId: "polytechnic",
      year: "2025-26",
      studentsPlaced: 280,
      totalEligible: 320,
      highestPackage: "₹6 LPA",
      averagePackage: "₹3.2 LPA",
      medianPackage: "₹2.8 LPA",
      topRecruiters: ["L&T", "BHEL", "Tata Steel", "Ashok Leyland", "Mahindra", "Suzlon", "GMR Group", "Ramco Cements"],
      achievements: [
        "88% placement and higher-education rate combined",
        "Strong demand for Mechanical and Civil diploma holders",
        "40+ students opted for lateral entry into B.Tech programs",
        "Industry apprenticeship program with 15 partner companies"
      ]
    },
    {
      college: "Vishnu Dental College",
      collegeId: "dental",
      year: "2025-26",
      studentsPlaced: 85,
      totalEligible: 100,
      highestPackage: "₹18 LPA",
      averagePackage: "₹6.8 LPA",
      medianPackage: "₹5.5 LPA",
      topRecruiters: ["Apollo Hospitals", "Clove Dental", "Manipal Hospitals", "Fortis Healthcare", "MyDentist", "Dental Planet", "Government Hospitals"],
      achievements: [
        "85% placement rate in dental hospitals and clinics",
        "15 students opened their own dental practice",
        "Strong placements in corporate dental chains",
        "5 students pursuing MDS at top universities"
      ]
    }
  ],

  stores: [
    {
      id: "s1",
      name: "Vishnu Canteen",
      type: "Canteen",
      icon: "🍽️",
      color: "#ff6b6b",
      hours: "6:30 AM - 8:30 PM",
      location: "Vishnupur Campus, Near VIT Main Block",
      description: "The main campus canteen serving nutritious and palatable meals including breakfast, lunch, snacks, and dinner. Offers a variety of South Indian, North Indian, and regional Andhra cuisine.",
      features: ["Breakfast", "Lunch", "Dinner", "Snacks", "South Indian", "Andhra Meals"]
    },
    {
      id: "s2",
      name: "Annapurna Canteen",
      type: "Canteen",
      icon: "🥘",
      color: "#f5a623",
      hours: "6:30 AM - 8:30 PM",
      location: "Vishnupur Campus, Near SVECW Block",
      description: "Popular campus canteen known for its affordable and delicious home-style meals. Serves full meals, tiffins, and snacks throughout the day.",
      features: ["Full Meals", "Tiffins", "Snacks", "Fast Food", "Affordable Pricing"]
    },
    {
      id: "s3",
      name: "Nescafe Coffee Shop",
      type: "Café",
      icon: "☕",
      color: "#00d4aa",
      hours: "8:00 AM - 7:00 PM",
      location: "Vishnupur Campus, VIT Academic Block",
      description: "Official Nescafe campus café offering a range of hot and cold coffees, teas, shakes, and quick snacks. A popular student hangout between classes.",
      features: ["Coffee", "Tea", "Cold Coffee", "Shakes", "Snacks"]
    },
    {
      id: "s4",
      name: "Bakers Treat",
      type: "Bakery",
      icon: "🧁",
      color: "#ff4da6",
      hours: "7:30 AM - 7:30 PM",
      location: "Vishnupur Campus, Near SVECW Main Road",
      description: "Campus bakery offering freshly baked cakes, pastries, breads, cookies, and custom celebration cakes. Perfect for birthdays and special occasions.",
      features: ["Cakes", "Pastries", "Breads", "Cookies", "Custom Cakes"]
    },
    {
      id: "s5",
      name: "Tasty Corner",
      type: "Fast Food",
      icon: "🍔",
      color: "#6c63ff",
      hours: "9:00 AM - 7:00 PM",
      location: "Vishnupur Campus, Near Smt. B. Seetha Polytechnic",
      description: "Quick-service food stall serving burgers, sandwiches, fried rice, noodles, dosas, and other fast food items at student-friendly prices.",
      features: ["Burgers", "Sandwiches", "Fried Rice", "Noodles", "Dosas"]
    },
    {
      id: "s6",
      name: "Lake View Court",
      type: "Food Court",
      icon: "🏞️",
      color: "#00c9db",
      hours: "8:00 AM - 8:00 PM",
      location: "Vishnupur Campus, Lake View Area, SVECW Side",
      description: "Scenic food court by the campus lake offering multi-cuisine options including Chinese, South Indian, and continental dishes. A favourite spot for groups and gatherings.",
      features: ["Multi-Cuisine", "Chinese", "South Indian", "Continental", "Lake View"]
    },
    {
      id: "s7",
      name: "Jercy Juice Shop",
      type: "Beverages",
      icon: "🧃",
      color: "#ff6b6b",
      hours: "10:00 AM - 6:00 PM",
      location: "Vishnupur Campus, Near Temple Square",
      description: "Fresh fruit juices, milkshakes, smoothies, and fruit salads made from seasonal fruits. The most refreshing stop on campus during summers.",
      features: ["Fresh Juices", "Milkshakes", "Smoothies", "Fruit Salad", "Lassi"]
    },
    {
      id: "s8",
      name: "Snacks Corner",
      type: "Snacks",
      icon: "🍿",
      color: "#f5a623",
      hours: "9:00 AM - 6:30 PM",
      location: "Vishnupur Campus, Near B.V. Raju College",
      description: "Quick-bite stall serving samosas, puffs, bajjis, chips, biscuits, and other evening snacks popular with students between lectures.",
      features: ["Samosas", "Puffs", "Bajjis", "Chips", "Tea & Snacks"]
    },
    {
      id: "s9",
      name: "Fresh Choice",
      type: "Food Stall",
      icon: "🥗",
      color: "#00d4aa",
      hours: "8:30 AM - 7:00 PM",
      location: "Vishnupur Campus, Temple Square Area",
      description: "Healthy food stall offering fresh salads, sprouts, fruit bowls, and light meals. Also serves traditional South Indian tiffins and combos.",
      features: ["Salads", "Sprouts", "Tiffins", "Combos", "Healthy Options"]
    },
    {
      id: "s10",
      name: "Sita Mess",
      type: "Mess",
      icon: "🍛",
      color: "#b388ff",
      hours: "6:30 AM - 9:00 PM",
      location: "Vishnupur Campus, Girls Hostel Wing",
      description: "Hostel mess facility serving three meals daily plus evening snacks. Menu rotates weekly with a variety of Andhra, Telangana, and North Indian cuisines.",
      features: ["Breakfast", "Lunch", "Dinner", "Snacks", "Mess Plan"]
    },
    {
      id: "s11",
      name: "Annapurna Fast Food",
      type: "Fast Food",
      icon: "🌮",
      color: "#ff6b6b",
      hours: "9:00 AM - 7:30 PM",
      location: "Vishnupur Campus, Near Sri Vishnu College of Pharmacy",
      description: "Popular fast food outlet serving a variety of quick meals including biryani, fried rice, manchuria, spring rolls, and combo meals.",
      features: ["Biryani", "Fried Rice", "Manchuria", "Spring Rolls", "Combo Meals"]
    },
    {
      id: "s12",
      name: "Campus Stationery & Books",
      type: "Stationery",
      icon: "📝",
      color: "#6c63ff",
      hours: "9:00 AM - 6:00 PM",
      location: "Vishnupur Campus, Near Admin Block, Kovvada Road",
      description: "Complete stationery shop offering textbooks, notebooks, lab records, drawing sheets, pens, calculators, and photocopy/printing services.",
      features: ["Textbooks", "Notebooks", "Photocopy", "Printing", "Lab Records"]
    }
  ],

  mapLocations: [
    { name: "Vishnu Institute of Technology", type: "college", lat: 16.5660, lng: 81.5225, icon: "🏛️", color: "#00c9db" },
    { name: "SVECW", type: "college", lat: 16.5685, lng: 81.5220, icon: "👩‍💻", color: "#ff4da6" },
    { name: "B.V. Raju College", type: "college", lat: 16.5694, lng: 81.5255, icon: "🎓", color: "#6c63ff" },
    { name: "Sri Vishnu College of Pharmacy", type: "college", lat: 16.5689, lng: 81.5251, icon: "💊", color: "#00d4aa" },
    { name: "Smt. B. Seetha Polytechnic", type: "college", lat: 16.5682, lng: 81.5251, icon: "⚙️", color: "#f5a623" },
    { name: "Vishnu Dental College", type: "college", lat: 16.5714, lng: 81.5215, icon: "🦷", color: "#b388ff" },
    { name: "Vishnu School", type: "college", lat: 16.5672, lng: 81.5218, icon: "📚", color: "#ff6b6b" },
    { name: "Central Library", type: "landmark", lat: 16.5668, lng: 81.5218, icon: "📖", color: "#6c63ff" },
    { name: "Central Cafeteria", type: "store", lat: 16.5670, lng: 81.5230, icon: "🍽️", color: "#ff6b6b" },
    { name: "Sports Complex", type: "landmark", lat: 16.5660, lng: 81.5200, icon: "🏟️", color: "#00c9db" },
    { name: "Admin Block", type: "landmark", lat: 16.5675, lng: 81.5240, icon: "🏢", color: "#f5a623" },
    { name: "Hostels", type: "landmark", lat: 16.5680, lng: 81.5190, icon: "🏠", color: "#ff4da6" },
    { name: "Main Gate", type: "landmark", lat: 16.5695, lng: 81.5270, icon: "🚪", color: "#00d4aa" },
    { name: "Auditorium", type: "landmark", lat: 16.5678, lng: 81.5235, icon: "🎪", color: "#b388ff" },
    { name: "Health Center", type: "landmark", lat: 16.5665, lng: 81.5212, icon: "🏥", color: "#ff6b6b" }
  ]
};
