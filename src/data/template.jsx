export default {
  "personalInfo": {
    "firstName": {
      "type": "text",
      "label": "First Name",
      "required": true
    },
    "lastName": {
      "type": "text",
      "label": "Last Name",
      "required": true
    },
    "jobTitle": {
      "type": "text",
      "label": "Job Title",
      "required": true
    },
    "address": {
      "type": "text",
      "label": "Address",
      "required": true
    },
    "phone": {
      "type": "tel",
      "label": "Phone Number",
      "required": true
    },
    "email": {
      "type": "email",
      "label": "Email",
      "required": true
    },
    "linkedin": {
      "type": "url",
      "label": "LinkedIn URL",
      "required": false
    },
    "themeColor": {
      "type": "color",
      "label": "Theme Color",
      "required": false
    },
    "summary": {
      "type": "textarea",
      "label": "Professional Summary",
      "required": true
    }
  },
  "experience": {
     "title": {
        "type": "text",
        "label": "Job Title",
        "required": true
      },
      "companyName": {
        "type": "text",
        "label": "Company Name",
        "required": true
      },
      "city": {
        "type": "text",
        "label": "City",
        "required": false
      },
      "state": {
        "type": "text",
        "label": "State/Country",
        "required": true
      },
      "startDate": {
        "type": "month",
        "label": "Start Date",
        "required": true
      },
      "endDate": {
        "type": "month",
        "label": "End Date",
        "required": false
      },
      "currentlyWorking": {
        "type": "checkbox",
        "label": "I currently work here",
        "required": false
      },
      "workSummary": {
        "type": "array",
        "label": "Work Summary",
        "required": false,
        "items": {
          "type": "textarea",
          "label": "Achievement/Responsibility"
        }
      }
    
  },
  "education": {
      "universityName": {
        "type": "text",
        "label": "University/Institution Name",
        "required": true
      },
      "startDate": {
        "type": "month",
        "label": "Start Date",
        "required": true
      },
      "endDate": {
        "type": "month",
        "label": "End Date",
        "required": true
      },
      "degree": {
        "type": "text",
        "label": "Degree",
        "required": true
      },
      "major": {
        "type": "text",
        "label": "Major/Field of Study",
        "required": true
      },
      "description": {
        "type": "textarea",
        "label": "Description",
        "required": false
      }
    
  },
  "skills": {
      "id": {
        "type": "text",
        "label": "Skill Category",
        "required": true
      },
      "name": {
        "type": "array",
        "label": "Skills",
        "required": true,
        "items": {
          "type": "text",
          "label": "Skill"
        }
      
    }
  }
}