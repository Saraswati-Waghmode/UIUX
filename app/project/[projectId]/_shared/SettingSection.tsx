"use client"
import {Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Camera, Share, Sparkles } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import { THEME_NAME_LIST, THEMES } from '@/data/Themes'
import { ProjectType } from '@/type/types'

 type Props = {
  projectDetail: ProjectType | undefined
}

function SettingSection({projectDetail}:Props) {

  const[selectedTheme,setSelectedTheme]=useState('AURORA_INK')
  const [projectName, setProjectName] = useState(projectDetail?.projectName);
  const [userNewScreenInput, setUserNewScreenInput] = useState<string>('');

  useEffect(() => {
    projectDetail&&setProjectName(projectDetail?.projectName);

  }, [projectDetail])
  return (
    <div className='w-[300px] h-[90vh] p-5 border-r'>
        <h2 className='font-medium text-lg'>Settings</h2>
    
        <div className='mt-3'>
            <h2 className='text-sm mb-16'>Project Name</h2>
        <Input placeholder='Project Name'
        value={projectName}
        onChange={(event)=>setProjectName(event.target.value)}
        />
       </div>
        
       <div className='mt-5'>
            <h2 className='text-sm mb-1'>Generate new screen</h2>
        <Textarea placeholder= 'Enter prompt to generate screen using ai'
        onChange={(event)=>setUserNewScreenInput(event.target.value)}
        />
        <Button size={'sm'} className='mt-2 w-full'> <Sparkles /> Generate with ai</Button>
       </div>

       <div className='mt-5'>
            <h2 className='text-sm mb-1'>Themes</h2>
            <div className='h-[200px] overflow-auto'>
              <div>
                {THEME_NAME_LIST.map((theme, index) => (
                <div 
                key={index} 
                className={`p-3 border rounded-xl mb-2 cursor-pointer ${theme==selectedTheme ? 'border-primary bg-primary/20': ''}`}
                  onClick={()=>setSelectedTheme(theme)}>
                  <h2>{theme}</h2>
                    <div className='flex gap-2'>
                      <div className={`h-4 w-4 rounded-full`}
                      style={{background: THEMES[theme].primary}}
                      />

                      <div className={`h-4 w-4 rounded-full`}
                      style={{background: THEMES[theme].secondary}}
                      />

                      <div className={`h-4 w-4 rounded-full`}
                      style={{background: THEMES[theme].accent}}
                      />

                      <div className={`h-4 w-4 rounded-full`}
                      style={{background: THEMES[theme].background}}
                      />

                      <div className="h-4 w-4 rounded-full"
                      style={{
                        background: `linear-gradient(
                        135deg,
                        ${THEMES[theme].background},
                        ${THEMES[theme].primary},
                        ${THEMES[theme].accent})`
                      }} />

                    </div>
                  </div>
                ))}
              </div>
            </div>
        </div>

         <div className='mt-5'>
            <h2 className='text-sm mb-1'>Extras</h2>
      <div className='flex gap-3'></div>
        <Button size={'sm'} variant={'outline'} className='mt-2'> <Camera />Screenshots</Button>
        <Button size={'sm'} variant={'outline'} className='mt-2'> <Share />Share</Button>

       </div>
        
    </div>   
  )
} 

export default SettingSection