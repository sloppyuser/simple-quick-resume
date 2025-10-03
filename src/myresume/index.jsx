import { useRef, useState, useEffect } from 'react'
import mydata from '../data/mydata'
import dummy from '../data/dummy'
import emailIcon from '../assets/email.svg'
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import MyResumePreview from './components/MyResumePreview';
import ResumeInput from './components/ResumeInput';
import { ResumeInfoContext } from '../context/ResumeInfoContext';
import ResumePreview from './components/ResumePreview';



function MyResume() {
    // const pdfRef = useRef(null);
    // const handleDownloadPdf=() => {
    //     console.log("Downloading PDF...");
    //     const input = pdfRef.current;
    //     html2canvas(input, { scale: 2 }).then((canvas) => {
    //     const imgData = canvas.toDataURL('image/png');
    //     const pdf = new jsPDF('p', 'mm', 'a4');
    //     const imgWidth = 210; 
    //     const pageHeight = 295;
    //     const imgHeight = (canvas.height * imgWidth) / canvas.width;
    //     let heightLeft = imgHeight;
    //     let position = 0;

    //     pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    //     heightLeft -= pageHeight;

    //     while (heightLeft >= 0) {
    //         position = heightLeft - imgHeight;
    //         pdf.addPage();
    //         pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    //         heightLeft -= pageHeight;
    //     }
        
    //     pdf.save('component-output.pdf');
    //     });
    // };
    const [resumeInfo, setResumeInfo] = useState();
      useEffect(() => {
        setResumeInfo(dummy);
      }, []);
    
  return (
    <ResumeInfoContext.Provider value={{resumeInfo, setResumeInfo}} >
        <div className='grid grid-cols-2 md:grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 h-screen'>
            <ResumeInput/>
            {/* <MyResumePreview resumeInfo={resumeInfo}/>                                   */}
            <ResumePreview />
        </div>
    </ResumeInfoContext.Provider>
  )
}

export default MyResume;