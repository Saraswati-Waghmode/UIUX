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
    if (projectId) {
      GetProjectDetail();
    }
  }, [projectId]);

  const generateScreenConfig = async () => {
    if (!projectId) return;

    setLoading(true);
    setLoadingMsg('Generating Screens Config');

    try {
      const result = await axios.post('/api/generate-config', {
        projectId,
        deviceType: projectDetail?.device,
        userInput: projectDetail?.userInput,
      });
      console.log(result.data);
      await GetProjectDetail();
    } catch (error) {
      console.error('Error generating screen config:', error);
    } finally {
      setLoading(false);
    }
  };

  const GetProjectDetail = async () => {
    if (!projectId) return;

    setLoading(true);
    setLoadingMsg('Loading...');

    try {
      const result = await axios.get('/api/user/project?projectId=' + projectId);
      console.log(result.data);
      setProjectDetail(result?.data?.projectDetail);
      setScreenConfig(result?.data?.screenConfig);
      const hasProjectDetail = result?.data?.projectDetail;
      const hasScreenConfig = result?.data?.screenConfig;

      if (hasProjectDetail && (!hasScreenConfig || hasScreenConfig.length === 0)) {
        await generateScreenConfig();
      }
    } catch (error) {
      console.error('Error fetching project:', error);
    } finally {
      setLoading(false);
    }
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

export default ProjectCanvasPlayground