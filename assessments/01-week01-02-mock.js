function createAerafCVMockAssessment() {
  const form = FormApp.create("Aeraf CV – Mock Assessment (Lessons 1–14)");

  form.setTitle("Aeraf CV – Mock Assessment (Lessons 1–14)");
  form.setDescription(
    "Welcome to the Aeraf CV Resume Writer Training Mock Assessment.\n\n" +
      "Topics: Lessons 1–14\n" +
      "Total Questions: 28\n" +
      "Total Marks: 56\n" +
      "Marks per Question: 2\n" +
      "Suggested Duration: 30–35 minutes\n\n" +
      "Choose the single best answer for each question. " +
      "This is a practice assessment to help you prepare for the actual assessment.",
  );

  form.setIsQuiz(true);
  form.setProgressBar(true);
  form.setShuffleQuestions(false);
  form.setConfirmationMessage(
    "Your mock assessment has been submitted successfully. " +
      "Review your score and feedback to identify areas for improvement. " +
      "All the best for the actual assessment!",
  );

  // Candidate information
  form.addTextItem().setTitle("Candidate Name").setRequired(true);

  const lessons = [
    // LESSON 1
    {
      title: "Lesson 1 – Resume Writing Fundamentals",
      questions: [
        {
          q: "A candidate is applying for a Customer Service Executive position. What should the resume primarily help the employer understand?",
          options: [
            "The candidate's complete personal and family background",
            "The candidate's relevant experience, skills and suitability for the role",
            "The candidate's preferred working hours only",
            "The candidate's entire educational history from school onwards",
          ],
          answer: 1,
          feedback:
            "A resume should present relevant professional evidence that helps an employer assess suitability for the target role.",
        },
        {
          q: "A candidate has 12 years of experience but is applying for a role requiring specific customer relationship skills. Which approach is most appropriate?",
          options: [
            "Include every activity from all 12 years equally",
            "Focus only on the candidate's latest salary",
            "Prioritise experience and achievements relevant to customer relationships",
            "Remove all previous employment details",
          ],
          answer: 2,
          feedback:
            "A resume is a targeted professional document. Relevant experience should receive priority rather than treating every detail equally.",
        },
      ],
    },

    // LESSON 2
    {
      title: "Lesson 2 – Understanding Resume Sections",
      questions: [
        {
          q: "A candidate has completed a B.Com degree and has three years of accounting experience. Where should the degree details normally appear?",
          options: [
            "Professional Summary",
            "Education",
            "Key Skills",
            "Work Experience",
          ],
          answer: 1,
          feedback:
            "Degree, institution and completion details belong in the Education section.",
        },
        {
          q: "A candidate has used Excel to prepare monthly reports. Which section should list Excel as a capability?",
          options: [
            "Key Skills",
            "Contact Information",
            "Education",
            "Personal Details",
          ],
          answer: 0,
          feedback:
            "Excel is a tool-based capability and belongs in the Key Skills section when the candidate can substantiate it.",
        },
      ],
    },

    // LESSON 3
    {
      title: "Lesson 3 – Selecting the Right Resume Format",
      questions: [
        {
          q: "A candidate has worked continuously for eight years, moving from Junior Accountant to Senior Accountant. Which resume format is generally the most suitable?",
          options: [
            "Functional format",
            "Reverse chronological format",
            "Portfolio-only format",
            "Infographic format",
          ],
          answer: 1,
          feedback:
            "Reverse chronological format presents the most recent role first and works well for candidates with a clear employment history.",
        },
        {
          q: "A professional is changing careers and wants to highlight transferable skills while also showing a clear employment timeline. Which format may be suitable?",
          options: [
            "Combination format",
            "A resume without work history",
            "A purely alphabetical format",
            "A format containing only qualifications",
          ],
          answer: 0,
          feedback:
            "A combination format highlights relevant skills while retaining chronological employment history.",
        },
      ],
    },

    // LESSON 4
    {
      title: "Lesson 4 – Understanding the Target Job and Candidate",
      questions: [
        {
          q: "A candidate requests a resume for an IT Support Engineer position but provides an old resume with very little technical detail. What should the writer do first?",
          options: [
            "Add commonly used IT skills from the internet",
            "Use the job title and create a generic resume",
            "Ask targeted questions about actual support duties, tools and experience",
            "Copy another IT Support Engineer's resume",
          ],
          answer: 2,
          feedback:
            "The writer must understand the candidate's actual background and collect evidence before drafting.",
        },
        {
          q: "A candidate says, 'I handled customer complaints.' Which follow-up question would provide the most useful information?",
          options: [
            "Did you enjoy your previous workplace?",
            "What types of complaints did you handle, and how did you resolve them?",
            "Would you like a colourful resume?",
            "What is your expected retirement age?",
          ],
          answer: 1,
          feedback:
            "Asking about complaint types and resolution methods clarifies the candidate's actual responsibilities and contribution.",
        },
      ],
    },

    // LESSON 5
    {
      title: "Lesson 5 – Headlines, Professional Summaries and Objectives",
      questions: [
        {
          q: "Which is the strongest headline for a candidate with five years of retail sales experience?",
          options: [
            "Looking for a Good Job",
            "Hardworking and Honest Person",
            "Retail Sales Professional | Customer Service | Sales Operations",
            "Experienced Person Seeking Opportunities",
          ],
          answer: 2,
          feedback:
            "A professional headline should clearly communicate the candidate's role identity and relevant areas of expertise.",
        },
        {
          q: "Which statement best describes the difference between a professional summary and a career objective?",
          options: [
            "A summary presents existing experience and value; an objective describes the opportunity sought",
            "A summary lists contact details; an objective lists education",
            "Both must contain the candidate's salary expectations",
            "A summary is only for freshers; an objective is only for experienced candidates",
          ],
          answer: 0,
          feedback:
            "A professional summary focuses on the candidate's existing experience, expertise and value, while an objective focuses on the type of opportunity sought.",
        },
      ],
    },

    // LESSON 6
    {
      title: "Lesson 6 – Recruiters, Hiring Managers and ATS",
      questions: [
        {
          q: "A recruiter spends only a short time reviewing an application. Which resume feature helps the recruiter quickly understand the candidate's suitability?",
          options: [
            "A long personal introduction",
            "A clear headline, summary and relevant skills",
            "Decorative graphics on every page",
            "A detailed list of unrelated hobbies",
          ],
          answer: 1,
          feedback:
            "Clear, relevant information near the beginning helps recruiters quickly identify the candidate's profile.",
        },
        {
          q: "What is the primary role of an Applicant Tracking System (ATS) in recruitment?",
          options: [
            "Guarantee that every applicant gets an interview",
            "Automatically write resumes for candidates",
            "Store, parse, search and organise application information",
            "Replace every hiring manager's decision",
          ],
          answer: 2,
          feedback:
            "An ATS can support application collection, resume parsing, recruiter searches and candidate-stage management. Its features vary by product and configuration.",
        },
      ],
    },

    // LESSON 7
    {
      title: "Lesson 7 – Resume Fundamentals Review",
      questions: [
        {
          q: "You are reviewing three resumes for different candidates. What is the most useful first step in evaluating each resume?",
          options: [
            "Check whether all three use the same colour",
            "Identify the target role and assess the relevance of the content",
            "Count the number of decorative icons",
            "Check whether each resume uses exactly two pages",
          ],
          answer: 1,
          feedback:
            "Resume quality must be considered in relation to the target role, the candidate's evidence and the document's clarity.",
        },
        {
          q: "A resume contains a long list of unrelated personal interests but very little role-specific information. What is the best improvement?",
          options: [
            "Increase the font size of the interests",
            "Add more personal information",
            "Replace low-value content with relevant skills and experience",
            "Remove the candidate's employment history",
          ],
          answer: 2,
          feedback:
            "A resume should prioritise information relevant to the target opportunity and avoid unnecessary content.",
        },
      ],
    },

    // LESSON 8
    {
      title: "Lesson 8 – Resume Header and Contact Information",
      questions: [
        {
          q: "Which set of details is most appropriate for a standard resume header?",
          options: [
            "Full name, professional email, phone number and location",
            "Full name, passport number, bank account and family details",
            "Date of birth, religion, marital status and salary",
            "Only the candidate's first name and photograph",
          ],
          answer: 0,
          feedback:
            "A standard header normally contains the candidate's name, phone, professional email and location. A relevant LinkedIn URL may also be included.",
        },
        {
          q: "A candidate provides a LinkedIn URL that leads to an outdated or incorrect profile. What should the resume writer do?",
          options: [
            "Include it without checking",
            "Replace it with a random LinkedIn URL",
            "Ask the candidate to provide or confirm the correct profile URL",
            "Create a profile using invented details",
          ],
          answer: 2,
          feedback:
            "Contact links should be accurate and verified with the candidate before publication.",
        },
      ],
    },

    // LESSON 9
    {
      title: "Lesson 9 – Writing Professional Summaries",
      questions: [
        {
          q: "Which information should normally appear in a professional summary for an experienced candidate?",
          options: [
            "Family background and personal interests",
            "Relevant experience, specialisation, strengths and professional value",
            "A complete list of school subjects",
            "Unverified achievements and exaggerated adjectives",
          ],
          answer: 1,
          feedback:
            "A professional summary briefly communicates the candidate's experience, expertise, strengths and relevant value.",
        },
        {
          q: "Aisha is a BCA graduate with foundational HTML, CSS and JavaScript knowledge and a React-based college project. Which summary is most appropriate?",
          options: [
            "Senior Software Architect with extensive enterprise experience",
            "BCA graduate with foundational web development knowledge and practical exposure through a React-based project",
            "Expert in all programming languages and cloud platforms",
            "Experienced IT Manager seeking a leadership position",
          ],
          answer: 1,
          feedback:
            "The summary accurately reflects Aisha's education, skill level and project exposure without exaggerating her experience.",
        },
      ],
    },

    // LESSON 10
    {
      title: "Lesson 10 – Work Experience and Resume Bullet Points",
      questions: [
        {
          q: "Which statement is the strongest resume bullet for an Office Administrator?",
          options: [
            "Responsible for many office activities",
            "Worked very hard in the office",
            "Prepared reports, maintained records and coordinated meeting schedules",
            "Did everything required by management",
          ],
          answer: 2,
          feedback:
            "A strong bullet uses clear action verbs and describes specific responsibilities rather than vague statements.",
        },
        {
          q: "A candidate says they helped new employees understand routine tasks but did not officially manage them. Which wording is more accurate?",
          options: [
            "Managed a team of 15 employees",
            "Directed the department's recruitment strategy",
            "Supported new colleagues by explaining routine tasks and workplace procedures",
            "Served as the official Training Manager",
          ],
          answer: 2,
          feedback:
            "The wording accurately describes informal support without falsely implying formal management or training authority.",
        },
      ],
    },

    // LESSON 11
    {
      title: "Lesson 11 – Education Section",
      questions: [
        {
          q: "A candidate completed a Bachelor of Commerce in 2022. Which entry is most appropriate?",
          options: [
            "B.Com – [Institution Name] – 2022",
            "B.Com – [Institution Name] – 2025",
            "Senior Accountant – 2022",
            "Bachelor of Commerce – Expert Level",
          ],
          answer: 0,
          feedback:
            "The education entry should use the correct qualification, institution and actual completion year.",
        },
        {
          q: "A candidate has completed two years of a three-year degree but has not graduated. How should the writer handle this?",
          options: [
            "Show the degree as completed",
            "Remove all education details",
            "Accurately state the course and its incomplete or ongoing status",
            "Change the completion year to the current year",
          ],
          answer: 2,
          feedback:
            "The resume must not imply that an incomplete qualification has been completed. Its status should be represented accurately.",
        },
      ],
    },

    // LESSON 12
    {
      title: "Lesson 12 – Skills Section",
      questions: [
        {
          q: "A candidate lists 'Advanced Excel' but can only perform basic data entry and simple formatting. What should the writer do?",
          options: [
            "Keep Advanced Excel because it looks impressive",
            "Describe the actual level accurately or ask the candidate to clarify their capabilities",
            "Add Excel VBA and macros",
            "Remove every technical skill",
          ],
          answer: 1,
          feedback:
            "Skill levels must be supported by what the candidate can actually demonstrate. Clarify the level rather than exaggerating it.",
        },
        {
          q: "Which is the best approach when selecting skills for a resume?",
          options: [
            "Include every skill mentioned in the job advertisement",
            "Include only skills that are relevant and supported by candidate evidence",
            "Include skills commonly used by senior professionals",
            "List skills without checking whether the candidate has used them",
          ],
          answer: 1,
          feedback:
            "Skills should be relevant to the target role and supported by the candidate's actual knowledge or experience.",
        },
      ],
    },

    // LESSON 13
    {
      title: "Lesson 13 – Projects, Certifications and Training",
      questions: [
        {
          q: "A fresher has developed a React-based college project but has no formal employment experience. How should the writer use this information?",
          options: [
            "Present the project as employment at a software company",
            "Include it in a Projects section with an accurate description",
            "Remove it because the candidate has no job experience",
            "Describe the candidate as a Senior React Developer",
          ],
          answer: 1,
          feedback:
            "Relevant academic or personal projects can demonstrate practical exposure and should be described accurately in a Projects section.",
        },
        {
          q: "A candidate attended a two-day introductory Excel workshop but did not receive a professional certification. How should it be represented?",
          options: [
            "As a globally recognised Excel certification",
            "As an MBA qualification",
            "As training or workshop participation, using its correct name",
            "As five years of professional Excel experience",
          ],
          answer: 2,
          feedback:
            "Training and workshop participation should not be misrepresented as a formal certification or qualification.",
        },
      ],
    },

    // LESSON 14
    {
      title: "Lesson 14 – Resume Review and Quality Check",
      questions: [
        {
          q: "A resume draft is ready, but the writer has not confirmed the candidate's employment dates and job titles. What should happen before final delivery?",
          options: [
            "Deliver the resume immediately",
            "Guess the missing dates based on the candidate's age",
            "Ask the candidate to verify and confirm the factual details",
            "Remove all employment information",
          ],
          answer: 2,
          feedback:
            "Employment dates and titles must be checked with the candidate. The candidate should review and approve factual content before final delivery.",
        },
        {
          q: "During final quality checking, which combination represents good practice?",
          options: [
            "Check spelling only and ignore dates",
            "Check names, dates, qualifications, skills, achievements, formatting and file readability",
            "Add impressive metrics even when unconfirmed",
            "Publish the resume publicly for feedback",
          ],
          answer: 1,
          feedback:
            "A proper quality check covers factual accuracy, language, formatting, readability and candidate approval.",
        },
      ],
    },
  ];

  // Create lesson-wise sections and questions
  lessons.forEach(function (lesson, lessonIndex) {
    form
      .addPageBreakItem()
      .setTitle(lesson.title)
      .setHelpText(
        "Answer both questions in this section. Each question carries 2 marks.",
      );

    lesson.questions.forEach(function (question, questionIndex) {
      const item = form.addMultipleChoiceItem();

      const choices = question.options.map(function (option, index) {
        return item.createChoice(option, index === question.answer);
      });

      item.setTitle(
        "Q" + (lessonIndex * 2 + questionIndex + 1) + ". " + question.q,
      );

      item.setChoices(choices);
      item.setRequired(true);
      item.setPoints(2);

      item.setFeedbackForCorrect(
        FormApp.createFeedback()
          .setText("Correct! " + question.feedback)
          .build(),
      );

      item.setFeedbackForIncorrect(
        FormApp.createFeedback()
          .setText("Review this concept. " + question.feedback)
          .build(),
      );

      item.setShuffleOptions(true);
    });
  });

  Logger.log("MOCK ASSESSMENT CREATED SUCCESSFULLY");
  Logger.log("Edit Form URL: " + form.getEditUrl());
  Logger.log("Student Form URL: " + form.getPublishedUrl());
  Logger.log("Total Questions: 28");
  Logger.log("Total Marks: 56");
}
