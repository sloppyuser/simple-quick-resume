import template from '../../data/template';
import ResumeInfoContext from '../../context/ResumeInfoContext';
import React from "react";
import FormSection from './FormSection';


function ResumeInput() {
  const {resumeInfo, setResumeInfo} = React.useContext(ResumeInfoContext);
  const [expanded, setExpanded] = React.useState("");

    {/* import template.json and use it to create in an related input fields,
         values of which we would bind to the ResumePreview Component */}
        const [formData, setFormData] = React.useState({});
        const onChange = (event) => {
    const value = event.currentTarget.value;
    setExpanded((old) => (old === value ? "" : value));
  };
        
return (
    <div className="h-full p-10 border-t-primary border-t-4 overflow-y-scroll">
      <FormSection/>
    </div>
)
}

export default ResumeInput;