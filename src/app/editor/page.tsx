'use client';

import Header from '@/components/layout/Header';
import { Panel, Group, Separator } from 'react-resizable-panels';
import { ToastProvider } from '@/components/ui/Toast';
import SelfAssessmentForm from '@/components/resume/editor/SelfAssessmentForm';
import HobbiesForm from '@/components/resume/editor/HobbiesForm';
import PersonalInfoForm from '@/components/resume/editor/PersonalInfoForm';
import SummaryForm from '@/components/resume/editor/SummaryForm';
import ExperienceForm from '@/components/resume/editor/ExperienceForm';
import EducationForm from '@/components/resume/editor/EducationForm';
import CertificationsForm from '@/components/resume/editor/CertificationsForm';
import SkillsForm from '@/components/resume/editor/SkillsForm';
import ProjectsForm from '@/components/resume/editor/ProjectsForm';
import ResumePreview from '@/components/resume/preview/ResumePreview';

export default function EditorPage() {
  return (
    <ToastProvider>
      <div className="h-screen flex flex-col bg-gray-100">
        <Header />

        <div className="flex-1 overflow-hidden">
          <Group orientation="horizontal">
            <Panel defaultSize={45} minSize={30}>
              <div className="h-full overflow-y-auto overflow-x-hidden">
                <div className="p-4 space-y-4">
                  <PersonalInfoForm />
                  <SummaryForm />
                  <SelfAssessmentForm />
                  <ExperienceForm />
                  <EducationForm />
                  <CertificationsForm />
                  <SkillsForm />
                  <ProjectsForm />
                  <HobbiesForm />
                </div>
              </div>
            </Panel>

            <Separator className="w-1.5 bg-gray-200 hover:bg-blue-400 active:bg-blue-500 transition-colors cursor-col-resize shrink-0" />

            <Panel defaultSize={55} minSize={40}>
              <div className="h-full overflow-y-auto bg-gray-200 flex items-start justify-center p-4">
                <ResumePreview />
              </div>
            </Panel>
          </Group>
        </div>
      </div>
    </ToastProvider>
  );
}
