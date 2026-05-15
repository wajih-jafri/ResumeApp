Project Overview
A resume (or CV) is a personal marketing document that presents an individual’s skills, work history, and accomplishments to a prospective employer Resume builder apps simplify creating this document by prompting the user to enter relevant information (such as name, contact details, objectives, education, and work experience) and then generating a clean, styled resume. In this project, we develop a React Native mobile application that guides the user through multiple screens of input fields and then displays a formatted resume (PreviewScreen) using the collected data. The user starts at a splash screen and navigates through screens for entering personal information, objectives, professional experience, and education, with the final screen rendering all the input as a complete resume.

Objectives

User-Friendly Interface: Provide an intuitive multi-screen interface for users to enter their resume data step-by-step.

Structured Data Collection: Collect and manage user information (personal details, objectives, experiences, education) in an organized manner.

Global State Management: Use React’s Context API to maintain resume data across screens without prop drilling.

Real-Time Preview: Allow users to preview the compiled resume on a dedicated screen.
Edit Functionality: Enable editing of added experiences and education entries through dedicated edit screens.

Reusable Architecture: Demonstrate a modular architecture with reusable components and clear state flows.


Features:

Multi-Page Input Form: The app is divided into multiple screens (Splash, Main, Resume Options, Personal Info, Objective, Experience, Education, Edit screens) to logically group input fields.

Context-Based State: Centralized state management using React Context (ResumeContext) so all screens read from and update the shared resume data.

Input Validation: Basic form validation is applied to ensure required fields are filled before proceeding.


Resume Preview: A Preview Screen displays the final resume layout using the collected data in a readable format.

Navigation: React Navigation (stack navigator) handles screen transitions (e.g., from SplashScreen to MainScreen, then through the form screens to PreviewScreen).

Responsive UI: The layout adapts to different device sizes; input forms are scrollable as needed.


•Add/Edit Entries:
•: Users can add multiple work experiences and education entries, and use edit screens (EditExperience, EditEducation) to modify existing items.
•Navigation: React Navigation (stack navigator) handles screen transitions (e.g., from SplashScreen to MainScreen, then through the form screens to PreviewScreen).
