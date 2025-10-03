import React from 'react';
import { ResumeInfoContext } from '../../context/ResumeInfoContext';
import PersonalDetailPreview from './preview/PersonalDetailPreview';
import SummaryPreview from './preview/SummaryPreview';
import ExperienceReview from './preview/ExperienceReview';
import EducationalPreview from './preview/EducationalPreview';
import SkillsPreview from './preview/SkillsPreview';

function ResumePreview() {
    const {resumeInfo, setResumeInfo} = React.useContext(ResumeInfoContext);
  return (
    <div className='shadow-lg border-t-[20px] rounded-lg p-5 h-full'
        style={{borderColor: resumeInfo?.themeColor}}>
        <PersonalDetailPreview resumeInfo={resumeInfo}/>
        <SummaryPreview resumeInfo={resumeInfo}/>
        <ExperienceReview resumeInfo={resumeInfo}/>
        <EducationalPreview resumeInfo={resumeInfo}/>
        <SkillsPreview resumeInfo={resumeInfo}/>
    </div>
  )
}

export default ResumePreview;