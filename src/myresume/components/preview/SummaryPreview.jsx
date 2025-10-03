import React from 'react'

function SummaryPreview({resumeInfo}) {
  return (
    <p className='text-sm mt-2 text-gray-600'>
        {resumeInfo?.summary}
    </p>
  )
}

export default SummaryPreview