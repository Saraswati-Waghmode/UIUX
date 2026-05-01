"use client"
import React, { useEffect, useState } from 'react'
import ProjectHeader from './_shared/ProjectHeader'
import SettingSection from './_shared/SettingSection'
import axios from 'axios'
import { useParams } from 'next/navigation'
import { ProjectType, ScreenConfig } from '@/type/types'
import { Loader2Icon } from 'lucide-react'

function ProjectCanvasPlayground() {
  const { projectId } = useParams();
  const [projectDetail, setProjectDetail] = useState<ProjectType>();
  const [screenConfig, setScreenConfig] = useState<ScreenConfig[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('Loading');

  useEffect(() => {
    projectId && GetProjectDetail();
  }, [projectId]);

  useEffect(() => {
    if (projectDetail && (!screenConfig || screenConfig.length === 0)) {
      generateScreenConfig();
    } else if (projectDetail && screenConfig && screenConfig.length > 0) {
      GenerateScreenUIUX();
    }
  }, [projectDetail, screenConfig]);

  const GetProjectDetail = async () => {
    setLoading(true);
    setLoadingMsg('Loading...');
    try {
      const result = await axios.get('/api/user/project?projectId=' + projectId);
      console.log(result.data);
      setProjectDetail(result?.data?.projectDetail);
      setScreenConfig(result?.data?.screenConfig);
      setLoading(false);
    } 
    catch (error) {
      console.error("Error fetching project:", error);
      setLoading(false);
    }
  };

  const generateScreenConfig = async () => {

    setLoading(true);
    setLoadingMsg('Generating Screens Config');
    
    try {
      const result = await axios.post('/api/generate-config', {
        projectId: projectId,
        deviceType: projectDetail?.device,
        userInput: projectDetail?.userInput
      });

      console.log(result.data);
      await GetProjectDetail();
    } catch (error) {
      console.error('Error generating screen config:', error);
    } finally {
      setLoading(false);
    }
  };

  const GenerateScreenUIUX = async () => {
    setLoading(true);

    for (let index = 0; index < screenConfig?.length; index++) {
      const screen = screenConfig[index];
      if (screen?.code) continue;
      
      setLoadingMsg('Generating UI for screen ' + (index + 1));
      try {
        const result = await axios.post('/api/generate-screen-ui', {
          projectId,
          screenId: screen?.screenId,
          screenName: screen?.screenName,
          purpose: screen?.purpose,
          screenDescription: screen?.screenDescription,
          //projectVisualDescription:projectDetail?.visualDescription
        });
        console.log(result.data);
        setScreenConfig(prev => prev.map((item, i) =>
          (i === index ? result.data : item)
        ));
      } catch (error) {
        console.error('Error generating UI for screen:', error);
      }
    }
    setLoading(false);
  };

  return (
    <div>
      <ProjectHeader />
      <div>
        {loading && (
          <div className='p-3 absolute bg-blue-300/20 border-blue-400 rounded-xl left-1/2 top-20'>
            <h2 className='flex gap-2 items-center'>
              <Loader2Icon className='animate-spin' /> {loadingMsg}
            </h2>
          </div>
        )}

        <SettingSection projectDetail={projectDetail} />
      </div>
    </div>
  );
}

export default ProjectCanvasPlayground;