import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/Label'
import { Textarea } from '@/components/ui/textarea'
import React, { useContext, useEffect, useState } from 'react'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'
import { useParams } from 'react-router'
import { toast } from 'sonner'
import { LoaderCircle } from 'lucide-react'
import RichTextEditor from '../RichTextEditor'

const formField={
    title:'',
    companyName:'',
    city:'',
    state:'',
    startDate:'',
    endDate:'',
    workSummary:'',

}
function Experience() {
    const [experinceList,setExperinceList]=useState([]);
    const {resumeInfo,setResumeInfo}=useContext(ResumeInfoContext);
    const params=useParams();
    const [loading,setLoading]=useState(false);
    const monthMap = { '01':'Jan', '02':'Feb', '03':'Mar', '04':'Apr', '05':'May', '06':'Jun', '07':'Jul', '08':'Aug', '09':'Sep', '10':'Oct', '11':'Nov', '12':'Dec' };
  
    useEffect(()=>{
        console.log(resumeInfo)
        resumeInfo?.experience.length>0&&setExperinceList(resumeInfo?.experience)
        
    },[])

    const handleChange=(index,event)=>{
        const newEntries=experinceList.slice();
        const {name,value}=event.target;
        console.log(name,value);
        if(name==='startDate' || name==='endDate'){
            newEntries[index][name]=alterDate(value);
        }else{
            newEntries[index][name]=value;
        }        
        setExperinceList(newEntries);
    }

    const AddNewExperience=()=>{
    
        setExperinceList([...experinceList,{
            title:'',
            companyName:'',
            city:'',
            state:'',
            startDate:'',
            endDate:'',
            workSummary:'',
        }])
    }

    const RemoveExperience=()=>{
        setExperinceList(experinceList=>experinceList.slice(0,-1))
    }
    const decorateSummaryContent=(html)=>{
        // Replace block-level tags with newlines before extracting text
        let processedHtml = html
            .replace(/<li>/gi, '<li> • ') 
        
        // Return the processed text, with multiple newlines collapsed to one
        return processedHtml;
    }
/*
Expected output:
Title

First paragraph.

Second paragraph.
*/

    const handleRichTextEditor=(e,name,index)=>{
        const newEntries=experinceList.slice();
        newEntries[index][name] = decorateSummaryContent(e.target.value);
        console.log(e.target.value);
        setExperinceList(newEntries);
    }

    useEffect(()=>{
        setResumeInfo({
            ...resumeInfo,
            experience:experinceList
        });
     
    },[experinceList]);


    const onSave=()=>{
        setLoading(true)
        const data={
            data:{
                experience:experinceList.map(({ id, ...rest }) => rest)
            }
        }
         console.log("experienceList"+experinceList);
         setLoading(false);
    }
    const alterDate = (dateStr) => {
        if (!dateStr) return '';
        
        // Check if the date is in "Month, Year" format
        if (dateStr.includes(',')) {
            const [month, year] = dateStr.split(',').map(s => s.trim());
            const monthIndex = new Date(Date.parse(month + " 1, " + year)).getMonth() + 1;
            return `${year}-${monthIndex.toString().padStart(2, '0')}`;
        } 
        // Handle "YYYY-MM" format
        else {
            const [year, month] = dateStr.split('-');
            const date = new Date(year, parseInt(month) - 1);
            return date.toLocaleString('en-US', { month: 'long' }) + ', ' + year;
        }
    }
  return (
    <div className='pr-5'>
        <div className='p-5 shadow-lg shadow-amber-100 border-t border-t-amber-100 rounded-lg mt-10'>
        <h2 className='font-bold text-lg'>Professional Experience</h2>
        <p>Add Your previous Job experience</p>
        <div>
            {experinceList.map((item,index)=>(
                <div key={index}>
                    <div className='grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg shadow-md shadow-amber-100'>
                        <div>
                            <Label className='text-xs pb-1'>Position Title</Label>
                            <Input name="title" className='text-sm focus:ring-amber-100 focus:border-amber-100'
                            onChange={(event)=>handleChange(index,event)}
                            defaultValue={item?.title}
                            />
                        </div>
                        <div>
                            <Label className='text-xs pb-1'>Company Name</Label>
                            <Input name="companyName" className='text-sm focus:ring-amber-100 focus:border-amber-100'
                            onChange={(event)=>handleChange(index,event)}
                            defaultValue={item?.companyName} />
                        </div>
                        <div>
                            <Label className='text-xs pb-1'>City</Label>
                            <Input name="city" className='text-sm focus:ring-amber-100 focus:border-amber-100'
                            onChange={(event)=>handleChange(index,event)} 
                            defaultValue={item?.city}/>
                        </div>
                        <div>
                            <Label className='text-xs pb-1'>State</Label>
                            <Input name="state" className='text-sm focus:ring-amber-100 focus:border-amber-100'
                            onChange={(event)=>handleChange(index,event)}
                            defaultValue={item?.state}
                             />
                        </div>
                        <div>
                            <Label className='text-xs pb-1'>Start Date</Label>
                            <Input type="month"  
                            name="startDate" className='text-sm focus:ring-amber-100 focus:border-amber-100'
                            placeholder='Select Month & Year'
                            onChange={(event)=>handleChange(index,event)} 
                            defaultValue={`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`}/>
                        </div>
                        <div>
                            <Label className='text-xs pb-1'>End Date</Label>
                            <Input type="month" name="endDate" className='text-sm focus:ring-amber-100 focus:border-amber-100'
                            onChange={(event)=>handleChange(index,event)} 
                            defaultValue={`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`}
                            />
                        </div>
                        <div className='col-span-2'>
                           {/* Work Summary  */}
                           <RichTextEditor
                           index={index}
                           defaultValue={item?.workSummary}
                           onRichTextEditorChange={(event)=>handleRichTextEditor(event,'workSummary',index)}  />
                        </div>                        
                    </div>
                </div>
                
            ))}
                    
            
        </div>
        <div className='flex justify-between'>
            <div className='flex gap-2'>
            <Button variant="outline" onClick={AddNewExperience} className="text-primary"> + Add More Experience</Button>
            <Button variant="outline" onClick={RemoveExperience} className="text-primary"> - Remove</Button>

            </div>
            <Button disabled={loading} onClick={()=>onSave()}>
            {loading?<LoaderCircle className='animate-spin' />:'Save'}    
            </Button>
        </div>
        </div>
    </div>
  )
}

export default Experience;