export default{
    firstName:'Navin',
    lastName:'Devrani',
    jobTitle:'Software Engineer III',
    address:'India',
    phone:'+91 967-504-6721',
    email:'devrani.navin@gmail.com',
    linkedin:'https://linkedin.com/in/navin-devrani/',
    themeColor:"#36454F",
    summary:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    experience:[
        {
            id:1,
            title:'Software Engineer III',
            companyName:'JP Morgan Chase',
            city:' ',
            state:'India',
            startDate:'Jan 2025',
            endDate:'',
            currentlyWorking:true,
            workSummary:[
            '']
        },
        {
            id:2,
            title:'Software Engineer II',
            companyName:'JP Morgan Chase',
            city:' ',
            state:'India',
            startDate:'Oct 2021',
            endDate:'Dec 2024',
            currentlyWorking:false,
            workSummary:
            [
                'Mentoring and Leadership: Mentored junior developers, conducting code reviews and providing technical guidance.'
                ,'Cross-Functional Collaboration: Worked closely with product managers and other teams to deliver high-qualityfeatures on time.'
                ,'Infrastructure Modernization: Led the modernization of the existing infrastructure, migrating legacy systems to amicroservices-based architecture, resulting in efficient infra, improved system health and maintainability.'
                ,'Business Solutions Development : Developed and delivered business solutions that solved critical bottleneck problems for end users, enhancing operational efficiency and user satisfaction.'
                ,'Stakeholder Management: Conduct weekly status conference calls with customers to report the status of openissues and projects, follow up on technical cases, and manage the expectations correctly until the identified features are delivered.'
            ]
        },
        {
            id:3,
            title:'Application Development Analyst',
            companyName:'Accenture Services Pvt Ltd',
            city:' ',
            state:'India',
            startDate:'Jan 2018',
            endDate:'Oct 2021',
            currentlyWorking:false,
            workSummary:
            [
                'Microservices Architecture: Developed and maintained scalable microservices using Spring Boot, ensuringseamless integration and independent deployment.'
			    ,'API Development : Designed and implemented RESTful APIs, facilitating efficient communication between microservices.'
				,'Maintaining Production Health: Led the triage and resolution of critical production issues, reducing average incident response time by 40% through effective problem-solving.'
				,'Delivering Solutions: Provided client with an automated solution to handle bottleneck in application eliminating the dependency on the AD team.'
				,'Dynamic -Decision Making: Demonstrated strong dynamic decision-making skills in high-pressure environments, quickly assessing situations and implementing effective solutions to minimize downtime and maintain service integrity.'
            ]
        },
        {
            id:4,
            title:'Application Software Developer',
            companyName:'Accenture Services Pvt Ltd',
            city:' ',
            state:'India',
            startDate:'March 2016',
            endDate:'Jan 2018',
            currentlyWorking:false,
            
        }
    ],
    education:[
        {
            id:1,
            universityName:'Uttarakhand Technical University',
            startDate:'Aug 2011',
            endDate:'Dec 2015',
            degree:'Bachelor of Technology',
            major:'Computer Science',
            description:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud'
        }
    ],
    skills:[
        /*
        Fill following skills to the skills object
        Programming Languages: Java
        Database: SQL, Apache Cassandra
        Frameworks: Spring Boot, Apache Kafka, IBM MQ
        Tools: IntelliJ, Jules, Maven, Visual Studio Code, Postman, Jenkins
        Languages: Hindi (native), English (proficient)
        */
       {
        id:'Programming Languages',
        name:['Java']
       },
         {
        id:'Database',
        name:['SQL', 'Apache Cassandra']
       },
            {
        id:'Frameworks',
        name:['Spring Boot', 'Apache Kafka', 'IBM MQ']
         },
            {
        id:'Tools',
        name:['IntelliJ', 'Jules', 'Maven', 'Visual Studio Code', 'Postman', 'Jenkins']
         },
            {
        id:'Languages',
        name:['Hindi (native)', 'English (proficient)']
         }


    ]
}