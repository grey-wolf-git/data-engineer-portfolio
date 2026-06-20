import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Edit3, Eye, ArrowLeft, Printer, CheckCircle } from 'lucide-react';
import { resumeData as initialData } from '../data/resumeData';

export const ResumePage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [data, setData] = useState(initialData);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showStatus, setShowStatus] = useState(false);

  const toggleEdit = () => setIsEditing(!isEditing);

  const handlePrint = () => {
    window.print();
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/save-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setShowStatus(true);
        setTimeout(() => setShowStatus(false), 3000);
      }
    } catch (error) {
      console.error("Save failed:", error);
    } finally {
      setIsSaving(false);
      setIsEditing(false);
    }
  };

  const updateField = (path: string, value: any) => {
    const newData = { ...data };
    const keys = path.split('.');
    let current: any = newData;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    setData(newData);
  };

  return (
    <div className="min-h-screen bg-slate-100 pt-16 pb-12 px-4 print:p-0 print:bg-white">
      {/* Admin Controls - Hidden during print */}
      <div className="max-w-[21cm] mx-auto mb-6 flex items-center justify-between gap-4 print:hidden">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors font-sans text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Editor</span>
        </button>

        <div className="flex items-center gap-3">
          {showStatus && (
            <div className="flex items-center gap-1.5 text-emerald-600 font-sans text-xs font-bold mr-2">
              <CheckCircle className="w-4 h-4" />
              <span>SAVED_TO_DISK</span>
            </div>
          )}

          <button
            onClick={toggleEdit}
            className={`flex items-center gap-2 px-3 py-1.5 rounded border transition-all text-xs font-bold ${
              isEditing
                ? 'bg-slate-900 border-slate-900 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isEditing ? <Eye className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
            <span>{isEditing ? 'View Mode' : 'Edit Content'}</span>
          </button>

          {isEditing && (
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-3 py-1.5 rounded bg-emerald-600 border border-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 disabled:opacity-50"
            >
              <Save className={`w-3.5 h-3.5 ${isSaving ? 'animate-spin' : ''}`} />
              <span>{isSaving ? 'Saving...' : 'Commit Changes'}</span>
            </button>
          )}

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-3 py-1.5 rounded bg-slate-900 border border-slate-900 text-white font-bold text-xs hover:bg-black"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Generate PDF</span>
          </button>
        </div>
      </div>

      {/* THE RESUME - Pixel Perfect PDF Layout */}
      <div className="max-w-[21cm] mx-auto bg-white text-black shadow-lg print:shadow-none min-h-[29.7cm] py-[1.2cm] px-[1.5cm] font-serif leading-tight">

        {/* Header */}
        <header className="text-center mb-4">
          <h1
            contentEditable={isEditing}
            onBlur={(e) => updateField('personal.name', e.currentTarget.innerText)}
            className="text-2xl font-bold mb-1 outline-none"
          >
            {data.personal.name}
          </h1>
          <div className="flex flex-wrap justify-center gap-x-3 text-[10.5pt] font-normal">
            <span contentEditable={isEditing} onBlur={(e) => updateField('personal.email', e.currentTarget.innerText)} className="underline cursor-pointer">{data.personal.email}</span>
            {data.personal.links.map((link, i) => (
              <React.Fragment key={i}>
                <a href={link.url} className="underline">{link.label}</a>
              </React.Fragment>
            ))}
            <span contentEditable={isEditing} onBlur={(e) => updateField('personal.phone', e.currentTarget.innerText)}>{data.personal.phone}</span>
          </div>
        </header>

        {/* Education Section */}
        <section className="mb-4">
          <h2 className="text-[12pt] font-bold uppercase tracking-tight mb-0.5">Education</h2>
          <hr className="border-black border-[0.5px] mb-2" />
          <div className="space-y-2">
            {data.education.map((edu, i) => (
              <div key={i} className="flex justify-between items-start text-[10.5pt]">
                <div className="flex-1">
                  <p className="font-bold">{edu.degree} | <span className="font-normal">{edu.metrics}</span> | <span className="font-normal">{edu.institution}</span></p>
                </div>
                <div className="text-right ml-4">
                  <p className="font-normal whitespace-nowrap">{edu.period}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mb-4">
          <h2 className="text-[12pt] font-bold uppercase tracking-tight mb-0.5">Technical Skills</h2>
          <hr className="border-black border-[0.5px] mb-2" />
          <div className="space-y-1 text-[10.5pt]">
            {data.skills.map((skill, i) => (
              <p key={i}>
                <span className="font-bold">{skill.label}: </span>
                <span
                  contentEditable={isEditing}
                  onBlur={(e) => {
                    const newSkills = [...data.skills];
                    newSkills[i] = { ...skill, value: e.currentTarget.innerText };
                    updateField('skills', newSkills);
                  }}
                  className="outline-none"
                >
                  {skill.value}
                </span>
              </p>
            ))}
          </div>
        </section>

        {/* Professional Experience */}
        <section className="mb-4">
          <h2 className="text-[12pt] font-bold uppercase tracking-tight mb-0.5">Professional Experience</h2>
          <hr className="border-black border-[0.5px] mb-2" />

          <div className="space-y-4">
            {data.experience.map((exp, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-baseline text-[11pt]">
                  <p className="font-bold">{exp.role} – {exp.company}, {exp.location}</p>
                  <p className="italic font-normal italic whitespace-nowrap">{exp.period}</p>
                </div>

                {/* Sub-projects nested under experience */}
                <div className="space-y-3">
                  {exp.projects.map((proj, pIdx) => (
                    <div key={pIdx} className="space-y-1">
                      <h3 className="text-[10.5pt] font-bold">{proj.title}</h3>
                      <ul className="list-disc ml-5 space-y-0.5">
                        {proj.points.map((point, ptIdx) => (
                          <li
                            key={ptIdx}
                            contentEditable={isEditing}
                            onBlur={(e) => {
                              const newData = {...data};
                              newData.experience[i].projects[pIdx].points[ptIdx] = e.currentTarget.innerText;
                              setData(newData);
                            }}
                            className="text-[10.5pt] leading-[1.3] text-justify outline-none"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+Pro:wght@400;600;700&display=swap');

        @media screen {
          .font-serif { font-family: 'Source Sans Pro', sans-serif; }
        }

        @media print {
          body { background: white !important; -webkit-print-color-adjust: exact; }
          .print\\:hidden { display: none !important; }
          .max-w-\\[21cm\\] {
            max-width: none !important;
            width: 210mm !important;
            margin: 0 !important;
            padding: 15mm 20mm !important;
            box-shadow: none !important;
          }
          @page {
            size: A4;
            margin: 0;
          }
          .font-serif { font-family: 'Times New Roman', serif; }
        }
      `}</style>
    </div>
  );
};
