export async function getChatbotResponse(message: string): Promise<string> {
  // Static responses for common questions about Amith's portfolio
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('skill') || lowerMessage.includes('technology')) {
    return "Amith is proficient in JavaScript, TypeScript, Python, Java, React, Vue.js, Node.js, Express, MongoDB, PostgreSQL, AWS, and Firebase. He specializes in full-stack development with modern web technologies.";
  }
  
  if (lowerMessage.includes('experience') || lowerMessage.includes('work')) {
    return "Amith currently works as Senior Full Stack Developer at TechCorp Solutions (2023-Present), previously at Digital Innovations Inc (2021-2023) and StartUp Hub (2020-2021). He has experience leading development teams and implementing DevOps practices.";
  }
  
  if (lowerMessage.includes('project')) {
    return "Amith has worked on various projects including e-commerce platforms with payment integration, social media dashboards with real-time features, and analytics dashboards with data visualization. You can view all projects in the Projects section above.";
  }
  
  if (lowerMessage.includes('certification') || lowerMessage.includes('certificate')) {
    return "Amith holds AWS Solutions Architect, Google Cloud Professional, and React Developer certifications, demonstrating his expertise in cloud architecture and modern frontend development.";
  }
  
  if (lowerMessage.includes('education') || lowerMessage.includes('publication')) {
    return "Amith has published research papers on 'Machine Learning Applications in Web Development' and 'Optimizing Database Performance for Real-time Applications', showcasing his academic contributions to the field.";
  }
  
  if (lowerMessage.includes('contact') || lowerMessage.includes('hire') || lowerMessage.includes('work together')) {
    return "You can contact Amith through the contact form below, or reach out via email, LinkedIn, or GitHub. He's available for full-time positions, freelance projects, and consultations.";
  }
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! I'm here to help you learn about Amith Kurian Joseph's skills, experience, and projects. What would you like to know?";
  }
  
  return "I'm here to help you learn about Amith's professional background, skills, projects, and experience. Try asking about his skills, work experience, projects, or certifications!";
}

export async function searchPortfolioContent(query: string): Promise<string[]> {
  const portfolioContent = [
    "Amith Kurian Joseph - Full Stack Developer, Software Engineer, UI/UX Enthusiast, Problem Solver",
    "Skills: JavaScript, TypeScript, Python, Java, React, Vue.js, Node.js, Express, MongoDB, PostgreSQL, AWS, Firebase",
    "E-commerce Platform: Full-stack e-commerce solution with payment integration and admin dashboard using React, Node.js",
    "Social Media Dashboard: Real-time social media application with chat, posts, and user interaction features using React, Firebase",
    "Analytics Dashboard: Business intelligence dashboard with real-time data visualization and reporting using Vue.js, Python",
    "Senior Full Stack Developer at TechCorp Solutions (2023-Present): Lead development of enterprise-level applications",
    "Full Stack Developer at Digital Innovations Inc (2021-2023): Developed scalable web applications using React, Node.js",
    "Junior Web Developer at StartUp Hub (2020-2021): Worked on various web development projects",
    "AWS Solutions Architect certification - Expert in cloud architecture and system design",
    "Google Cloud Professional certification - Expert in cloud architecture and DevOps practices",
    "React Developer Certification from Meta (Facebook) - Advanced React development and state management",
    "Machine Learning Applications in Web Development - Research publication, International Conference on Software Engineering, 2024",
    "Optimizing Database Performance for Real-time Applications - Research publication, Journal of Database Systems, 2023"
  ];

  const lowerQuery = query.toLowerCase();
  const results = portfolioContent.filter(content => 
    content.toLowerCase().includes(lowerQuery)
  );

  return results.slice(0, 5); // Return maximum 5 results
}
