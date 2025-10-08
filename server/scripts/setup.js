// Script to initialize the database with sample data
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Idea = require('../models/Idea');
const Report = require('../models/Report');
const connectDB = require('../config/db');

// Load environment variables
require('dotenv').config();

// Connect to database
connectDB();

// Sample data
const sampleUsers = [
  {
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    password: 'password123',
    role: 'innovator',
    college: 'Pragati Institute of Technology',
    credits: 10
  },
  {
    name: 'John Smith',
    email: 'john.smith@example.com',
    password: 'password123',
    role: 'mentor',
    college: 'Pragati Institute of Technology'
  },
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
    college: 'Pragati Institute of Technology'
  }
];

const sampleIdeas = [
  {
    title: 'AI-Powered Smart Farming',
    description: 'An intelligent system using AI to optimize crop yield and detect diseases early.',
    domain: 'Agriculture',
    status: 'validated',
    overallScore: 76,
    validationOutcome: 'Mid'
  }
];

// Mock report data (simplified version)
const mockReport = {
  ideaName: 'AI-Powered Smart Farming',
  ideaConcept: 'An intelligent system using AI to optimize crop yield and detect diseases early.',
  overallScore: 76,
  validationOutcome: 'Mid',
  recommendationText: 'Diamond in the Rough! There\'s solid potential here. Polish it up with the feedback and resubmit.',
  submissionDate: new Date().toISOString().split('T')[0],
  sections: {
    executiveSummary: {
      ideaName: 'AI-Powered Smart Farming',
      concept: 'An intelligent system using AI to optimize crop yield and detect diseases early.',
      overallScore: 76,
      validationOutcome: 'Mid',
      recommendation: 'Diamond in the Rough! There\'s solid potential here. Polish it up with the feedback and resubmit.',
      reportGeneratedOn: new Date().toISOString().split('T')[0],
    },
    pragatiAIServiceProcess: {
      title: "Pragati AI Service Process",
      description: "This report was generated using Pragati AI's automated validation engine.",
      sections: [{ heading: "AI Evaluation", content: "The AI analyzed the idea based on a predefined framework." }],
    },
    competitiveLandscape: {
      title: "Competitive Landscape",
      description: "A brief overview of the competitive environment.",
      sections: [{ heading: "Key Competitors", content: "To be filled based on market research." }],
    },
    projectEvaluationFramework: {
      title: "Project Evaluation Framework",
      description: "The framework used for this evaluation.",
      sections: [{ heading: "Scoring Model", content: "A weighted scoring model across multiple clusters was used." }],
    },
    detailedEvaluation: {
      title: "Detailed Viability Assessment",
      description: "A granular breakdown of scores for each sub-parameter.",
      clusters: {
        "Core Idea & Innovation": {
          "Novelty & Uniqueness": {
            "Originality": { 
              assignedScore: 80, 
              whatWentWell: "The use of AI for early disease detection is not entirely new, but the proposed model for Indian crop types shows significant improvement over existing generic solutions.", 
              whatCanBeImproved: "Further clarify the unique aspects of the AI model compared to competitors.", 
              assumptions: ["The AI model can be trained effectively on diverse Indian agricultural data."] 
            },
            "Differentiation": { 
              assignedScore: 60, 
              whatWentWell: "The scalability of the solution is a good differentiator.", 
              whatCanBeImproved: "The key differentiator will be the accuracy and accessibility of the AI, which needs more emphasis.", 
              assumptions: ["The service can be delivered at a cost-effective price point for Indian farmers."] 
            }
          }
        }
      }
    },
    conclusion: {
      title: "Conclusion",
      content: "AI-Powered Smart Farming presents a compelling vision for leveraging AI to serve the critical needs of India's agricultural sector."
    },
    recommendations: {
      title: "Recommendations",
      description: "To elevate the project's viability, the following strategic recommendations are crucial:",
      items: [
        'Initiate a pilot program in partnership with a local agricultural university to gather high-quality, localized training data and validate the AI model\'s efficacy in a controlled environment.',
        'Develop a tiered business model (e.g., freemium) to build a large user base while offering premium, value-added services to larger farms or FPOs to ensure financial sustainability.'
      ]
    },
    appendix: {
      title: "Appendix",
      items: ["TAM: Total Addressable Market", "SDG: Sustainable Development Goals"]
    }
  }
};

const initializeDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Idea.deleteMany({});
    await Report.deleteMany({});
    
    console.log('Existing data cleared');
    
    // Create users with hashed passwords
    const createdUsers = [];
    for (const user of sampleUsers) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(user.password, salt);
      
      const newUser = await User.create({
        ...user,
        password: hashedPassword
      });
      
      createdUsers.push(newUser);
      console.log(`Created user: ${newUser.name} (${newUser.email})`);
    }
    
    // Create ideas
    const createdIdeas = [];
    for (const idea of sampleIdeas) {
      const newIdea = await Idea.create({
        ...idea,
        innovator: createdUsers[0]._id,
        college: createdUsers[0].college
      });
      
      createdIdeas.push(newIdea);
      console.log(`Created idea: ${newIdea.title}`);
    }
    
    // Create report for the first idea
    if (createdIdeas.length > 0) {
      const report = await Report.create({
        ...mockReport,
        idea: createdIdeas[0]._id,
        innovator: createdUsers[0]._id
      });
      
      // Update idea with report reference
      createdIdeas[0].report = report._id;
      await createdIdeas[0].save();
      
      console.log(`Created report for idea: ${createdIdeas[0].title}`);
    }
    
    console.log('Database initialization completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
};

// Run the initialization
initializeDatabase();