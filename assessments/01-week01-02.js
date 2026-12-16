
function createAerafCVAssessment() {
  const form = FormApp.create(
    "Aeraf CV – Resume Writer Training Assessment (Lessons 1–14)"
  );

  form.setDescription(
    "AERAF CV | RESUME WRITER TRAINING\n\n" +
    "Assessment covering Lessons 1–14.\n\n" +
    "Total Questions: 28\n" +
    "Total Marks: 56\n" +
    "Marks per Question: 2\n\n" +
    "Instructions:\n" +
    "1. Answer all questions.\n" +
    "2. Select only ONE correct answer for each question.\n" +
    "3. Read each question carefully.\n" +
    "4. Submit your responses once completed.\n\n" +
    "All questions carry equal marks."
  );

  form.setIsQuiz(true);
  form.setProgressBar(true);
  form.setShuffleQuestions(false);
  form.setConfirmationMessage(
    "Thank you for completing the Aeraf CV Resume Writer Assessment. " +
    "Your responses have been recorded. All the best!"
  );

  // Candidate details
  form.addTextItem()
    .setTitle("Candidate Name")
    .setRequired(true);

  const lessons = [
    {
      title: "LESSON 1 – RESUME WRITING FUNDAMENTALS",
      questions: [
        {
          q: "What is the primary purpose of a resume?",
          options: [
            "To present the candidate's entire life story",
            "To present relevant qualifications, skills and experience for a target role",
            "To guarantee the candidate an interview",
            "To replace the job application form"
          ],
          answer: 1,
          feedback: "A resume presents relevant evidence to help an employer assess a candidate's suitability."
        },
        {
          q: "Which statement about resume length is most appropriate?",
          options: [
            "Every resume must be exactly one page",
            "Every experienced candidate must have at least five pages",
            "Length should depend on experience, purpose, market and employer instructions",
            "A resume must always be longer than a CV"
          ],
          answer: 2,
          feedback: "Resume length depends on the candidate's background, application purpose and employer expectations."
        }
      ]
    },
    {
      title: "LESSON 2 – STRUCTURE OF A PROFESSIONAL RESUME",
      questions: [
        {
          q: "Which section normally presents a candidate's relevant capabilities and professional value in a few concise lines?",
          options: [
            "Education",
            "Professional Summary",
            "Personal Details",
            "Declaration"
          ],
          answer: 1,
          feedback: "The professional summary briefly highlights relevant experience, strengths and professional direction."
        },
        {
          q: "Where should a candidate normally mention a completed Bachelor of Commerce qualification?",
          options: [
            "Key Skills",
            "Professional Summary only",
            "Education",
            "Work Experience"
          ],
          answer: 2,
          feedback: "Academic qualifications, institutions and completion years belong in the Education section."
        }
      ]
    },
    {
      title: "LESSON 3 – SELECTING THE RIGHT RESUME FORMAT",
      questions: [
        {
          q: "Which resume format lists employment history from the most recent role to the oldest?",
          options: [
            "Functional",
            "Reverse Chronological",
            "Combination",
            "Project-based"
          ],
          answer: 1,
          feedback: "Reverse chronological format presents the latest employment first."
        },
        {
          q: "An experienced professional is changing careers and wants to highlight transferable skills before presenting employment history. Which format may be suitable?",
          options: [
            "Functional only",
            "Reverse chronological only",
            "Combination",
            "Academic CV"
          ],
          answer: 2,
          feedback: "A combination resume highlights relevant skills while retaining chronological employment history."
        }
      ]
    },
    {
      title: "LESSON 4 – TARGET JOB AND CANDIDATE ANALYSIS",
      questions: [
        {
          q: "Before writing a candidate's resume, what should the resume writer establish first?",
          options: [
            "The candidate's preferred font",
            "The target job role and relevant candidate background",
            "The number of pages to use",
            "The colour scheme"
          ],
          answer: 1,
          feedback: "Understanding the target role and candidate profile helps determine what information is relevant."
        },
        {
          q: "A candidate says they handled sales. What should the resume writer do before describing this experience?",
          options: [
            "Assume the candidate managed a sales team",
            "Add business development and negotiation automatically",
            "Ask what sales activities and responsibilities the candidate actually performed",
            "Copy responsibilities from another sales resume"
          ],
          answer: 2,
          feedback: "Vague statements require clarification. Never assume responsibilities that the candidate has not confirmed."
        }
      ]
    },
    {
      title: "LESSON 5 – HEADLINES, SUMMARIES AND OBJECTIVES",
      questions: [
        {
          q: "Which is the strongest professional headline for a candidate applying for an Office Administrator position?",
          options: [
            "Looking for a Good Job",
            "Hardworking and Honest Person",
            "OFFICE ADMINISTRATOR | RECORDS MANAGEMENT | ADMINISTRATIVE SUPPORT",
            "Seeking a Challenging Opportunity"
          ],
          answer: 2,
          feedback: "A professional headline should clearly communicate the candidate's target role and relevant expertise."
        },
        {
          q: "What is the main difference between a professional summary and a career objective?",
          options: [
            "A summary highlights existing experience and strengths, while an objective focuses on the opportunity sought",
            "A summary lists personal family details, while an objective lists education",
            "Both must contain exactly the same information",
            "An objective always replaces work experience"
          ],
          answer: 0,
          feedback: "A summary presents the candidate's existing value; an objective communicates career direction."
        }
      ]
    },
    {
      title: "LESSON 6 – RECRUITERS, HIRING MANAGERS AND ATS",
      questions: [
        {
          q: "What is an important responsibility of a hiring manager when reviewing a resume?",
          options: [
            "Checking only the candidate's photograph",
            "Evaluating evidence of role-specific capability",
            "Checking only the file name",
            "Verifying the candidate's social media followers"
          ],
          answer: 1,
          feedback: "Hiring managers look for evidence that the candidate can perform the role's responsibilities."
        },
        {
          q: "Which statement best describes an Applicant Tracking System (ATS)?",
          options: [
            "It guarantees that every application is shortlisted",
            "It automatically writes resumes for candidates",
            "It can store, parse, search and organise recruitment information",
            "It replaces every recruiter and hiring manager"
          ],
          answer: 2,
          feedback: "ATS tools support recruitment workflows and may store, parse, search or organise candidate information."
        }
      ]
    },
    {
      title: "LESSON 7 – WEEK 1 REVIEW",
      questions: [
        {
          q: "Aisha Rahman is a BCA graduate applying for a Junior Web Developer role. She has a React project but no formal employment experience. Which approach is most suitable?",
          options: [
            "Invent a previous software developer job",
            "Highlight her education, relevant skills and project experience",
            "Remove her project because she has no employment",
            "Describe her as a Senior Software Engineer"
          ],
          answer: 1,
          feedback: "A fresher can demonstrate relevant capabilities through education, skills, training and projects."
        },
        {
          q: "Which is the best approach when reviewing a sample resume?",
          options: [
            "Focus only on its colours",
            "Check its target role, structure, section headings, readability and possible improvements",
            "Copy its content for another candidate",
            "Assume every sample resume is correct"
          ],
          answer: 1,
          feedback: "A useful resume review evaluates relevance, structure, clarity and opportunities for improvement."
        }
      ]
    },
    {
      title: "LESSON 8 – HEADER AND CONTACT INFORMATION",
      questions: [
        {
          q: "Which set of details is normally appropriate for a resume header?",
          options: [
            "Name, phone number, professional email and location",
            "Father's name, religion and marital status",
            "Passport number, bank account and salary",
            "Full family details and permanent address"
          ],
          answer: 0,
          feedback: "A professional header normally contains accurate contact details and relevant professional links."
        },
        {
          q: "When should a LinkedIn profile URL be included in a resume?",
          options: [
            "Always, even if the profile is incomplete",
            "Only when it is relevant and the profile is sufficiently complete and professional",
            "Only when the candidate has more than 10 years of experience",
            "Never"
          ],
          answer: 1,
          feedback: "Include a relevant LinkedIn URL when the profile supports the candidate's professional presentation."
        }
      ]
    },
    {
      title: "LESSON 9 – PROFESSIONAL SUMMARIES",
      questions: [
        {
          q: "Which combination is most useful when writing a professional summary?",
          options: [
            "Personal hobbies, family details and salary expectations",
            "Professional identity, relevant experience, strengths and target direction",
            "Only the candidate's name and phone number",
            "A long list of unrelated adjectives"
          ],
          answer: 1,
          feedback: "A strong summary connects the candidate's professional identity, relevant capabilities and career direction."
        },
        {
          q: "Which summary is most suitable for Aisha, a BCA graduate with a React-based academic project?",
          options: [
            "Senior developer with 10 years of experience",
            "Hardworking person seeking any available job",
            "BCA graduate with foundational web development skills and hands-on React project experience",
            "Expert in every programming language"
          ],
          answer: 2,
          feedback: "The summary accurately presents Aisha's education, foundational skills and project experience without exaggeration."
        }
      ]
    },
    {
      title: "LESSON 10 – WORK EXPERIENCE AND RESUME BULLETS",
      questions: [
        {
          q: "Which statement best describes the difference between a responsibility and an achievement?",
          options: [
            "A responsibility describes regular duties; an achievement describes an outcome or contribution",
            "A responsibility is always more important than an achievement",
            "An achievement must always contain a percentage",
            "Both terms mean exactly the same thing"
          ],
          answer: 0,
          feedback: "Responsibilities describe what a person does; achievements describe results or contributions."
        },
        {
          q: "Which is the strongest resume bullet based on the note 'Maintained files'?",
          options: [
            "Worked very hard every day",
            "Maintained and organised office records and digital files to support accurate document retrieval",
            "Was responsible for everything in the office",
            "Excellent and hardworking employee"
          ],
          answer: 1,
          feedback: "The improved bullet uses clear wording and explains the work's purpose without inventing an achievement."
        }
      ]
    },
    {
      title: "LESSON 11 – EDUCATION SECTION",
      questions: [
        {
          q: "Which information is normally included in an Education section?",
          options: [
            "Qualification, institution and completion year where relevant",
            "Only the candidate's favourite subject",
            "Family members' qualifications",
            "Unrelated hobbies"
          ],
          answer: 0,
          feedback: "The Education section should clearly identify the qualification, institution and relevant completion details."
        },
        {
          q: "A candidate has completed two years of a degree but has not graduated. How should the resume writer present this?",
          options: [
            "Show the degree as completed",
            "Change the completion year to the current year",
            "Describe the actual study status accurately",
            "Remove all education details"
          ],
          answer: 2,
          feedback: "Never imply that a qualification has been completed when it has not. State the actual status."
        }
      ]
    },
    {
      title: "LESSON 12 – KEY SKILLS SECTION",
      questions: [
        {
          q: "Which skills should normally be included in a candidate's resume?",
          options: [
            "Every skill mentioned in the job advertisement",
            "Skills that are relevant and supported by the candidate's actual abilities or experience",
            "Skills copied from another candidate",
            "Only soft skills"
          ],
          answer: 1,
          feedback: "Skills must be relevant to the target role and supported by evidence from the candidate."
        },
        {
          q: "A candidate lists Advanced Excel but has only used basic spreadsheets. What should the writer do?",
          options: [
            "Keep Advanced Excel because it looks impressive",
            "Change it to Excel Expert",
            "Clarify the candidate's actual Excel capabilities and describe them accurately",
            "Add Excel VBA and Power BI"
          ],
          answer: 2,
          feedback: "Clarify the actual proficiency level and avoid unsupported skill claims."
        }
      ]
    },
    {
      title: "LESSON 13 – PROJECTS, CERTIFICATIONS AND TRAINING",
      questions: [
        {
          q: "Aisha has built a Campus Events Portal using React as an academic project. Where should this information be presented?",
          options: [
            "Projects",
            "Personal Details",
            "References",
            "Declaration"
          ],
          answer: 0,
          feedback: "Relevant academic or practical projects can demonstrate skills, especially for candidates with limited work experience."
        },
        {
          q: "What is the correct way to present a short introductory workshop completed by a candidate?",
          options: [
            "Automatically call it a professional certification",
            "Present it accurately as training or a workshop",
            "Describe it as a university degree",
            "Omit its actual name and invent a credential"
          ],
          answer: 1,
          feedback: "Training, workshops and formal certifications should be clearly distinguished and accurately named."
        }
      ]
    },
    {
      title: "LESSON 14 – WEEK 2 INTEGRATED REVIEW",
      questions: [
        {
          q: "Rahul Shetty is an experienced Office Administrator. Which combination would make his resume most relevant?",
          options: [
            "A generic objective and a list of hobbies",
            "A suitable headline, relevant summary, administrative skills and factual work experience",
            "Only his education details",
            "Unverified leadership achievements"
          ],
          answer: 1,
          feedback: "An integrated resume should present the candidate's target role, relevant strengths, skills and verified experience."
        },
        {
          q: "Before sending a completed resume to a candidate, which action is most important?",
          options: [
            "Assume all information is correct",
            "Add impressive but unverified achievements",
            "Check names, dates, qualifications, skills and factual accuracy with the candidate",
            "Publish the resume publicly"
          ],
          answer: 2,
          feedback: "The candidate must review and confirm the accuracy of all important information before final delivery."
        }
      ]
    }
  ];

  // Helper function to add an automatically graded MCQ
  function addMCQ(question, number) {
    const item = form.addMultipleChoiceItem();

    const choices = question.options.map((option, index) =>
      item.createChoice(option, index === question.answer)
    );

    item.setTitle(number + ". " + question.q)
      .setChoices(choices)
      .setRequired(true)
      .setPoints(2)
      .setFeedbackForCorrect(
        FormApp.createFeedback()
          .setText("Correct! " + question.feedback)
          .build()
      )
      .setFeedbackForIncorrect(
        FormApp.createFeedback()
          .setText(question.feedback)
          .build()
      );
  }

  let questionNumber = 1;

  lessons.forEach((lesson, index) => {
    form.addSectionHeaderItem()
      .setTitle(lesson.title)
      .setHelpText("Answer the following questions based on this lesson.");

    lesson.questions.forEach(question => {
      addMCQ(question, questionNumber);
      questionNumber++;
    });
  });

  Logger.log("Assessment created successfully!");
  Logger.log("Total Questions: " + (questionNumber - 1));
  Logger.log("Total Marks: " + ((questionNumber - 1) * 2));
  Logger.log("Edit Form: " + form.getEditUrl());
  Logger.log("Student Form: " + form.getPublishedUrl());
}
