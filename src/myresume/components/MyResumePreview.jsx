import React from 'react'
import mydata from '../../data/mydata'
import emailIcon from '../../assets/email.svg'
import linkedinIcon from '../../assets/linkedin.svg'
import { ResumeInfoContext } from '../../context/ResumeInfoContext';

const resumeInfo = mydata;

function MyResumePreview() {
    const {resumeInfo, setResumeInfo} = React.useContext(ResumeInfoContext);
    return (
        <div className='text-center font-semibold' 
            style={{backgroundColor: '#f0f0f0', padding:'20px', color:'#36454F'}} >
            <div>
                <h2 className='text-center text-2xl font-bold'>{resumeInfo?.firstName} {resumeInfo?.lastName}</h2>
                <h2 className='text-center font-medium '>{resumeInfo?.jobTitle}</h2>            
                <div className='flex justify-between my-1.5'>
                    <h2 className='text-center text-xs' >{resumeInfo?.phone}</h2>
                    <h2 className='text-center text-xs cursor-pointer' style={{marginLeft: '57px'}} >
                        <a className="flex justify-center items-center gap-0.5 " href={resumeInfo?.linkedin}>
                            <img src = {linkedinIcon} alt = "emaillogo" className='h-4 w-4'/>navin-devrani</a>
                        </h2>
                    <h2 className='text-center text-xs flex items-center cursor-pointer hover:text-blue-600 gap-0.5'
                                    onClick={() => window.location.href = `mailto:${resumeInfo?.email}`}>
                                    <img src ={emailIcon} alt = "emaillogo" className='h-4 w-4'/>{resumeInfo?.email}
                    </h2>
                </div>
                <hr className='border-[1.5px] my-2' style={{
                    borderColor: '#36454F'
                }}></hr>
                {/* Education */}
                <h2 className='text-center font-semibold text-lg'>Education</h2>
                <hr className='border-[1.5px] my-2' style={{
                    borderColor: '#36454F'
                }}></hr>
                {resumeInfo?.education.map((education,index)=>(
                    <div key={index} className='my-1'>
                        <h2 className='text-left text-sm font-bold'
                            style={{
                                color:'#36454F'
                            }}
                        >{education.universityName}</h2>
                        <h2 className='text-xs flex justify-between'>{education?.degree} in {education?.major}
                        <span className='text-xs italic'>{education?.startDate} - {education?.endDate}</span>
                        </h2>
                    </div>
                ))}
                {/* Experience */}
                <h2 className='text-center font-semibold text-lg'>Experience</h2>
                <hr className='border-[1.5px] my-2' style={{
                    borderColor: '#36454F'
                }}></hr>
                {resumeInfo?.experience?.map((exp, index) => (
                    <div key={index} className="my-2.5">
                        <h2 className='text-left text-sm font-bold'>{exp?.title}</h2>
                        <h2 className='text-xs flex justify-between'> 
                            {exp?.companyName}, 
                            {exp?.city}
                            {exp?.state}                    
                            <span className='text-xs italic'>{exp?.startDate} - {exp?.currentlyWorking?'Present':exp?.endDate}</span>
                        </h2>
                        <p className='text-xs my-2'>{exp?.workSummary}</p>
                        {/* {exp?.workSummary?.map((summary, index) => (
                                <li key={index} className='text-left text-xs mx-4'>{summary}</li>
                            ))} */}
                    </div>
                ))}
                <h2 className='text-center font-semibold text-lg'>Skills</h2>
                <hr className='border-[1.5px] my-2' style={{
                    borderColor: '#36454F'
                }}></hr>
                <div className=''>
                    {resumeInfo?.skills?.map((skill, index) => (
                        <div className='flex justify-between' key={index}>
                            <div key={index} className='text-left text-xs '>
                                {skill?.id}                            
                            </div>
                            <div className='text-right text-xs '>
                                {skill?.name.join(', ')}
                            </div>
                            
                        </div>
                        
                    ))}
                </div>
                
            </div>
        </div>
    )
}

export default MyResumePreview;