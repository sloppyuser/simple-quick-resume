import React from 'react'

function ExperienceReview({resumeInfo}) {
  return (
    <div className='my-4'>
        <h2 className='text-center font-bold text-sm mb-2' style={{
            color: resumeInfo?.themeColor
        }}>Experience</h2>
        <hr style={{
        borderColor:resumeInfo?.themeColor
        }} />
        {resumeInfo?.experience?.map((exp, index) => (
            <div key={index} className="my-5">
                <h2 className='text-sm font-bold'>{exp?.title}</h2>
                <h2 className='text-xs flex justify-between'> 
                    {exp?.companyName}, 
                    {exp?.city},
                    {exp?.state}                    
                    <span className='text-xs italic'>{exp?.startDate} - {exp?.currentlyWorking?'Present':exp?.endDate}</span>
                </h2>
                
                <p dangerouslySetInnerHTML={{ __html: exp?.workSummary }} className='text-xs my-2'></p>
            </div>
        ))}


    </div>
  )

}

export default ExperienceReview;